// Convierte las fotos de ../assets-src/img a public/img en JPG optimizado + WebP.
// Uso: npm run images  (o: node scripts/optimize-images.mjs <origen> <destino>)
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = path.resolve(process.argv[2] ?? '../assets-src/img')
const out = path.resolve(process.argv[3] ?? 'public/img')
await mkdir(out, { recursive: true })

const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
for (const f of files) {
  const id = f.replace(/\.[^.]+$/, '')
  // platos: 900px (se muestran recortados en círculo); resto: 1100px de ancho máx.
  // plate-*: platos sin fondo → se conserva la transparencia (WebP con alfa + PNG)
  if (id.startsWith('plate-')) {
    const img = sharp(path.join(src, f)).resize({ width: 800, withoutEnlargement: true })
    await img.clone().webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(out, `${id}.webp`))
    await img.clone().png({ compressionLevel: 9, palette: true, quality: 85 }).toFile(path.join(out, `${id}.png`))
    console.log('ok', id, '(transparente)')
    continue
  }
  const width = id.startsWith('dish-') ? 900 : 1100
  const img = sharp(path.join(src, f)).rotate().resize({ width, withoutEnlargement: true })
  await img.clone().webp({ quality: 72 }).toFile(path.join(out, `${id}.webp`))
  await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, `${id}.jpg`))
  console.log('ok', id)
}
