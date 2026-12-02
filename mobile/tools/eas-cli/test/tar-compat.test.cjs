const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { createReadStream } = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { downloadTemplateAsync } = require('eas-cli/build/commandUtils/new/commands');
const { makeProjectMetadataFileAsync, makeProjectTarballAsync } = require('eas-cli/build/build/utils/repository');

test('EAS creates and lists the release archive and extracts a streamed project template', async t => {
  const archive = await makeProjectTarballAsync({
    async makeShallowCopyAsync(dir) {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, 'gitignore'), 'build/\n');
    },
  });
  t.after(() => fs.rm(archive.path, { force: true }));
  const metadata = await makeProjectMetadataFileAsync(archive.path);
  t.after(() => fs.rm(metadata.path, { force: true }));
  assert.deepEqual(JSON.parse(await fs.readFile(metadata.path, 'utf8')).archiveContent, ['project/gitignore']);

  const server = http.createServer((_request, response) => createReadStream(archive.path).pipe(response));
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const destination = await fs.mkdtemp(path.join(os.tmpdir(), 'ar-eas-template-'));
  t.after(() => fs.rm(destination, { recursive: true, force: true }));
  await downloadTemplateAsync(destination, {
    tarballUrl: `http://127.0.0.1:${server.address().port}/template.tgz`,
    version: 'test',
  });
  assert.equal(await fs.readFile(path.join(destination, '.gitignore'), 'utf8'), 'build/\n');
});
