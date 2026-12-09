import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { assetsRoot, root, sdkRoot } from '../source.mjs'
execFileSync(process.execPath, ['scripts/version.mjs', '--check'], { cwd: root })
const assetsVersion = JSON.parse(
  readFileSync(join(assetsRoot, 'package.json'), 'utf8')
).version
const sdkNotices = JSON.parse(
  readFileSync(join(sdkRoot, 'licenses/dependencies.json'), 'utf8')
).flatMap((dependency) => dependency.notices)
const release = join(root, 'release')
const { artifacts } = JSON.parse(readFileSync(join(release, 'manifest.json'), 'utf8'))
assert.equal(artifacts.length, 2)
for (const artifact of artifacts) {
  const archive = join(release, artifact.file)
  const bytes = readFileSync(archive)
  assert.equal(bytes.length, artifact.bytes)
  assert.equal(createHash('sha256').update(bytes).digest('hex'), artifact.sha256)
  const names = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trim().split('\n')
  const manifest = JSON.parse(execFileSync('tar', ['-xOzf', archive, 'package/package.json'], { encoding: 'utf8' }))
  const mode = manifest.name === 'dsh-tylina-native' ? 'native' : 'wasm'
  const expected = JSON.parse(readFileSync(join(root, `bundle-${mode}/package.json`), 'utf8'))
  assert.equal(manifest.name, expected.name)
  assert.equal(manifest.version, expected.version)
  assert.equal(manifest.private, undefined)
  assert.equal(manifest.license, "MIT")
  assert.ok(names.includes("package/LICENSE"))
  for (const dependency of Object.values({ ...manifest.dependencies, ...manifest.peerDependencies, ...manifest.optionalDependencies })) {
    assert.ok(!URL.canParse(dependency) || dependency.startsWith('npm:'), 'Published dependencies must resolve through npm, including optional runtimes')
    assert.ok(!dependency.startsWith('workspace:') && !dependency.startsWith('file:') && !dependency.startsWith('link:'))
  }
  for (const path of ['dist/index.js', 'dist/client.js', 'dist/web/project-window.html', 'cordis.patch.yml']) assert.ok(names.includes(`package/${path}`), path)
  assert.ok(names.includes('package/dist/licenses/sdk/dependencies.json'))
  for (const notice of sdkNotices) {
    assert.ok(names.includes(`package/dist/licenses/sdk/${notice}`), notice)
  }
  assert.ok(!names.some((path) => path.includes('/node_modules/') || path.startsWith('package/plugin/src/') || path.startsWith('package/.tylina/')))
  assert.equal(manifest.dependencies['tylina-web-assets'], assetsVersion)
  assert.ok(artifact.bytes < 20 * 1024 * 1024, 'Integration must reuse shared npm resources')
  assert.equal(manifest.os, undefined)
  assert.equal(manifest.cpu, undefined)
  if (manifest.name === 'dsh-tylina-native') {
    assert.equal(Object.keys(manifest.optionalDependencies).length, 6)
    assert.ok(!names.some((name) => name.startsWith('package/runtime/')))
  }
  console.log(`Verified ${artifact.file} (${bytes.length} bytes)`)
}
