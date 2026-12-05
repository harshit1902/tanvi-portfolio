// Downloads Tanvi's Behance cover images into public/work so the site self-hosts them.
// Usage: npm run fetch-images
import { mkdir, writeFile } from 'node:fs/promises'

const CDN = 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/'
const images = {
  'social-media-creatives': 'd84c63188288597.Y3JvcCwxNDAwLDEwOTUsMCwzNjM.jpg',
  'shaandar-restaurant': '976326147896697.Y3JvcCwxMjAwLDkzOCwwLDEwNg.jpg',
  'tubewash': '579df3147896889.Y3JvcCwxMjAwLDkzOCwwLDEzMA.jpg',
  'logo-designing': '6b2850170111655.Y3JvcCwxMjAwLDkzOCwwLDEzMA.jpg',
  'fashion': 'caa669166218905.Y3JvcCwxMDgwLDg0NCwwLDU.jpg',
  'image-retouching': '9466c3170112295.Y3JvcCw1MDg3LDM5NzgsMCwxNTg2.jpg',
  'portfolio-2025-26': '290578255441373.Y3JvcCw4MDgsNjMyLDAsMA.jpg',
  'facebook-ads': '2844a4141507447.Y3JvcCw5MjAsNzE5LDAsMzcz.jpg',
  'brochure-design': '945835140753547.Y3JvcCw5MzAsNzI3LDEzLDEz.jpg',
  'e-invites': '6a5437170113041.Y3JvcCwxMzgwLDEwODAsMjcwLDA.jpg',
  'xclusive-beauty': '208c7f147897745.Y3JvcCwxOTk5LDE1NjQsMCwyMTc.jpg',
  'portfolio': '1b1e1e247195753.Y3JvcCwxNTI1LDExOTIsNDAzLDA.jpg',
}

await mkdir('public/work', { recursive: true })
for (const [slug, file] of Object.entries(images)) {
  const res = await fetch(CDN + file, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!res.ok) { console.error('✗', slug, res.status); continue }
  await writeFile(`public/work/${slug}.webp`, Buffer.from(await res.arrayBuffer()))
  console.log('✓', slug)
}
