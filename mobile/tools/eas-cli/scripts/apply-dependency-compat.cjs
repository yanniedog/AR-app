const path = require('node:path');
const fs = require('node:fs');
const { patchExport } = require('../../../scripts/apply-dependency-compat.cjs');
const { createRequire } = require('node:module');
const resolveFrom = createRequire(path.resolve(__dirname, '../package.json'));
require('../../../scripts/patch-legacy-yaml-cli.cjs').patchLegacyYamlCli(path.resolve(__dirname, '..'));
const pinned = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8')).dependencies['eas-cli'];
const installed = resolveFrom('eas-cli/package.json').version;
if (installed !== pinned) throw new Error(`Expected EAS ${pinned}, found ${installed}`);
if (!['23.2.0', '24.7.0', '24.12.0', '24.14.0', '27.9.0', '27.11.0', '28.5.0'].includes(installed)) throw new Error(`Unsupported EAS compatibility target ${installed}`);
const dependency = JSON.parse(fs.readFileSync(path.join(path.dirname(resolveFrom.resolve('ts-deepmerge')), '../package.json'), 'utf8'));
if (dependency.version !== '8.0.0') throw new Error(`Unsupported ts-deepmerge version ${dependency.version}`);
patchExport({
  file: resolveFrom.resolve('eas-cli/build/commandUtils/new/projectFiles'),
  original: 'const ts_deepmerge_1 = tslib_1.__importDefault(require("ts-deepmerge"));',
  replacement: 'const ts_deepmerge_1 = { default: require("ts-deepmerge").merge };',
  label: 'EAS project generator merge export',
});

patchExport({
  file: resolveFrom.resolve('eas-cli/build/commandUtils/new/commands'),
  label: 'EAS template stream',
  original: "await (0, promises_1.pipeline)(tarballResponse.body, (0, tar_1.extract)({ cwd: targetProjectDir, strip: 1 }));",
  replacement: "await (0, tar_1.extract)({ input: tarballResponse.body, cwd: targetProjectDir, strip: 1 });",
});

patchExport({
  file: resolveFrom.resolve('eas-cli/build/build/utils/repository'),
  label: 'EAS archive directory permissions',
  original: `if (entry.type === 'Directory' && entry.stat) {
                    entry.stat.mode |= 0o200;`,
  replacement: `if (entry.type === 'Directory' && entry.mode != null) {
                    entry.mode |= 0o200;`,
});

patchExport({
  file: resolveFrom.resolve('eas-cli/build/commands/upload'),
  label: 'EAS archive fingerprintHashPromise',
  original: `fingerprintHashPromise = new Promise(async (resolve, reject) => {
                            try {
                                let content = '';
                                for await (const chunk of entry) {
                                    content += chunk.toString('utf8');
                                }
                                resolve(content);
                            }
                            catch (error) {
                                reject(error);
                            }
                        });`,
  replacement: `fingerprintHashPromise = entry.text();
                        return fingerprintHashPromise;`,
});

patchExport({
  file: resolveFrom.resolve('eas-cli/build/commands/upload'),
  label: 'EAS archive infoPlistPromise',
  original: `infoPlistPromise = new Promise(async (resolve, reject) => {
                            try {
                                const chunks = [];
                                for await (const chunk of entry) {
                                    chunks.push(chunk);
                                }
                                const content = Buffer.concat(chunks);
                                resolve(content);
                            }
                            catch (error) {
                                reject(error);
                            }
                        });`,
  replacement: `infoPlistPromise = entry.bytes().then(bytes => Buffer.from(bytes));
                        return infoPlistPromise;`,
});
