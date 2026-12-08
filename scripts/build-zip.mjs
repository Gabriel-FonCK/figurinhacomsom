// Gera o .zip da extensão a partir de extension/, sem dependências.
// Uso: node scripts/build-zip.mjs [--out caminho.zip]
// Padrão: site/public/download/figurinha-com-som.zip (o arquivo que o site serve em /download/).
// Os arquivos ficam na raiz do zip, então a pasta que o Windows cria ao extrair já tem o manifest.json dentro.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateRawSync, crc32 } from 'node:zlib'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'extension')
const outArg = process.argv.indexOf('--out')
const out = resolve(root, outArg > -1 ? process.argv[outArg + 1] : 'site/public/download/figurinha-com-som.zip')
const folder = '' // arquivos na raiz do zip: ao extrair, a pasta criada já é a que tem o manifest.json

const manifest = JSON.parse(readFileSync(join(src, 'manifest.json'), 'utf8'))

const walk = (dir) =>
  readdirSync(dir)
    .filter((n) => !n.startsWith('.'))
    .sort()
    .flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]))

// Data fixa: o mesmo código gera sempre o mesmo zip.
const DOS_TIME = 0
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1

const locals = []
const centrals = []
let offset = 0
for (const file of walk(src)) {
  const name = Buffer.from(folder + relative(src, file).split(sep).join('/'), 'utf8')
  const data = readFileSync(file)
  const packed = deflateRawSync(data, { level: 9 })
  const crc = crc32(data)
  const head = Buffer.alloc(30)
  head.writeUInt32LE(0x04034b50, 0)
  head.writeUInt16LE(20, 4)
  head.writeUInt16LE(0x0800, 6) // nomes em UTF-8
  head.writeUInt16LE(8, 8) // deflate
  head.writeUInt16LE(DOS_TIME, 10)
  head.writeUInt16LE(DOS_DATE, 12)
  head.writeUInt32LE(crc, 14)
  head.writeUInt32LE(packed.length, 18)
  head.writeUInt32LE(data.length, 22)
  head.writeUInt16LE(name.length, 26)
  locals.push(head, name, packed)

  const cen = Buffer.alloc(46)
  cen.writeUInt32LE(0x02014b50, 0)
  cen.writeUInt16LE(20, 4)
  cen.writeUInt16LE(20, 6)
  cen.writeUInt16LE(0x0800, 8)
  cen.writeUInt16LE(8, 10)
  cen.writeUInt16LE(DOS_TIME, 12)
  cen.writeUInt16LE(DOS_DATE, 14)
  cen.writeUInt32LE(crc, 16)
  cen.writeUInt32LE(packed.length, 20)
  cen.writeUInt32LE(data.length, 24)
  cen.writeUInt16LE(name.length, 28)
  cen.writeUInt32LE(offset, 42)
  centrals.push(cen, name)
  offset += head.length + name.length + packed.length
}

const cdir = Buffer.concat(centrals)
const end = Buffer.alloc(22)
end.writeUInt32LE(0x06054b50, 0)
end.writeUInt16LE(centrals.length / 2, 8)
end.writeUInt16LE(centrals.length / 2, 10)
end.writeUInt32LE(cdir.length, 12)
end.writeUInt32LE(offset, 16)

mkdirSync(dirname(out), { recursive: true })
const zip = Buffer.concat([...locals, cdir, end])
writeFileSync(out, zip)
console.log(`v${manifest.version}: ${centrals.length / 2} arquivos, ${(zip.length / 1024).toFixed(0)} KB -> ${relative(root, out)}`)
