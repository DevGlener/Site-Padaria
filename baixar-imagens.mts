// PowerShell:
//   $env:UNSPLASH_KEY="SUA_CHAVE"; npx tsx baixar-imagens.mts
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'

const KEY = process.env.UNSPLASH_KEY
if (!KEY) {
  console.log('Defina a chave antes: $env:UNSPLASH_KEY="SUA_CHAVE"')
  process.exit(1)
}

const MENU = 'src/data/menu.ts'
const OUT = 'public/menu'

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

let src = await readFile(MENU, 'utf8')
const re =
  /name: '([^']+)',[\s\S]*?image: 'https:\/\/unsplash\.com\/photos\/([\w-]+)\/download[^']*'/g
const items = [...src.matchAll(re)].map((m) => ({
  name: m[1],
  id: m[2],
  file: `${slug(m[1])}.jpg`
}))
console.log(`${items.length} imagens encontradas`)

await mkdir(OUT, { recursive: true })
let falhas = 0

for (const it of items) {
  const dest = `${OUT}/${it.file}`
  if (!existsSync(dest)) {
    try {
      // 1) pede à API o link real da imagem (também registra o download, como o Unsplash pede)
      const api = await fetch(`https://api.unsplash.com/photos/${it.id}/download`, {
        headers: { Authorization: `Client-ID ${KEY}` }
      })
      if (!api.ok) throw new Error(`API HTTP ${api.status}`)
      const { url } = (await api.json()) as { url: string }

      // 2) baixa a imagem em 800px de largura
      const u = new URL(url)
      u.searchParams.set('w', '800')
      u.searchParams.set('q', '80')
      const img = await fetch(u)
      const type = img.headers.get('content-type') || ''
      if (!img.ok || !type.startsWith('image/')) throw new Error(`IMG HTTP ${img.status} (${type})`)

      await writeFile(dest, Buffer.from(await img.arrayBuffer()))
      console.log('OK   ', it.file)
    } catch (e) {
      falhas++
      console.log('FALHA', it.file, '-', (e as Error).message)
      continue // mantém a URL antiga no menu.ts
    }
  } else console.log('JÁ TEM', it.file)

  src = src.replace(
    new RegExp(`https://unsplash\\.com/photos/${it.id}/download[^']*`),
    `/menu/${it.file}`
  )
}

await writeFile(MENU, src)
console.log(
  falhas
    ? `Concluído com ${falhas} falha(s). Rode de novo para tentar as que faltam.`
    : 'Tudo certo!'
)
