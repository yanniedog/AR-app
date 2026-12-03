import com.android.apksig.ApkVerifier;
import java.io.File;
import java.security.MessageDigest;
import java.security.cert.X509Certificate;
import java.util.List;

/** Read the verified signing certificate from the Android SDK verifier's structured result. */
final class VerifySigner {
    public static void main(String[] args) throws Exception {
        ApkVerifier.Result result = new ApkVerifier.Builder(new File(args[0])).build().verify();
        List<X509Certificate> signers = result.getSignerCertificates();
        if (!result.isVerified() || signers.size() != 1) {
            throw new IllegalStateException("Expected one verified APK signer: " + result.getErrors());
        }
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(signers.get(0).getEncoded());
        StringBuilder hex = new StringBuilder();
        for (byte b : digest) hex.append(String.format("%02x", b & 255));
        System.out.println(hex);
    }
}
