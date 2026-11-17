import { cp, lstat, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'lib')
if (path.dirname(out) !== root || path.basename(out) !== 'lib') throw new Error('Unexpected output directory')
try { if ((await lstat(out)).isSymbolicLink()) throw new Error('Output directory must not be a symlink') }
catch (error) { if (error.code !== 'ENOENT') throw error }
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })
await cp(path.join(root, 'src'), out, { recursive: true })
console.log('Built Paper theme: backend entry and browser module; no runtime dependencies')
