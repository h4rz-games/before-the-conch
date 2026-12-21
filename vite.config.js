import { readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

// Static hosts need no content-encoding rules. Vite also copies the originals
// for browsers without gzip streams and for model inspection.
export default {
  plugins: [{
    name: 'compress-models',
    apply: 'build',
    generateBundle() {
      // .bin keeps hosts from treating the gzip payload as HTTP encoding.
      for (const name of readdirSync('public').filter(name => name.endsWith('.glb'))) {
        const source = gzipSync(readFileSync('public/' + name), { memLevel: 5 })
        this.emitFile({ type: 'asset', fileName: name + '.bin', source })
      }
    }
  }]
}
