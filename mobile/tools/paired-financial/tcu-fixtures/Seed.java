package au.test.financial;

import android.app.Activity;
import android.app.Instrumentation;
import android.os.Bundle;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.file.Files;
import java.security.MessageDigest;

/** Loads only the packaged, read-only financial test assets into a clean emulator app. */
public final class Seed extends Instrumentation {
    @Override public void onCreate(Bundle args) {
        super.onCreate(args);
        Bundle result = new Bundle();
        try {
            String variant = args.getString("variant");
            if (!"legacy".equals(variant) && !"corrected".equals(variant)) throw new IllegalArgumentException("variant");
            File directory = new File(getTargetContext().getFilesDir(), "payload");
            if (!directory.mkdir()) throw new IllegalStateException("Expected a fresh target cache");
            for (String name : new String[]{"details.json", "details.json.verified", "core-meta.json", "core-bundle.json"}) {
                File target = new File(directory, name);
                try (InputStream in = getContext().getAssets().open(variant + "/" + name);
                     FileOutputStream out = new FileOutputStream(target)) {
                    byte[] buffer = new byte[8192];
                    int count;
                    while ((count = in.read(buffer)) != -1) out.write(buffer, 0, count);
                    out.getFD().sync();
                }
                byte[] hash = MessageDigest.getInstance("SHA-256").digest(Files.readAllBytes(target.toPath()));
                StringBuilder text = new StringBuilder();
                for (byte b : hash) text.append(String.format("%02x", b & 255));
                result.putString(name, text.toString());
            }
            finish(Activity.RESULT_OK, result);
        } catch (Exception error) {
            result.putString("failure", error.toString());
            finish(Activity.RESULT_CANCELED, result);
        }
    }
}
