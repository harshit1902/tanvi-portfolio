// ─────────────────────────────────────────────────────────────
//  All editable content for the portfolio lives here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Tanvi',
  fullName: 'Tanvi Parnami',
  role: 'Graphic Designer',
  location: 'India',
  status: 'Available full-time',
  tagline: 'Graphic designer crafting bold brands, ads & visuals that stop the scroll',
  // TODO: replace with Tanvi's real email address
  email: 'parnamitanvi@gmail.com',
  behance: 'https://www.behance.net/tanviparnami',
  // Optional — add a URL to show it in the footer
  instagram: '',
  linkedin: '',
}

export const about = {
  text:
    `Graphic design wasn't the plan. It was an accident, a happy one. Seven years later, I'm Tanvi, a senior creative designer from Jaipur who has built brands, campaigns and pitch decks for clients across India, the US and the UAE. Turns out the best career moves are the ones you didn't see coming.`,
  stats: [
    { value: '7+', label: 'Years since the happy accident' },
    { value: '10-15', label: 'Clients juggled at once' },
    { value: '0', label: 'Comic Sans fonts used. Ever.' },
    { value: '∞', label: 'Rounds of "can you make the logo bigger?"' },
  ],
}

const B = 'https://www.behance.net/gallery/'
// Cover images live in /public/work (run `npm run fetch-images` to re-download from Behance)
const W = 'work/'

// Featured projects appear as the stacking cards
export const featured = [
  {
    title: 'Social Media Creatives',
    tag: 'Photoshop · Social',
    year: '2024',
    desc: 'Campaign visuals built for the feed, like a 3D Dubai letterform composited into the city skyline.',
    image: W + 'social-media-creatives.webp',
    url: B + '188288597/Social-Media-Creatives',
    color: '#3b82f6',
  },
  {
    title: 'Shaandar Restaurant',
    tag: 'Food · Social',
    year: '2022',
    desc: 'Bright, appetite-first creatives for a restaurant & sweets brand, starring its signature Raj Kachori.',
    image: W + 'shaandar-restaurant.webp',
    url: B + '147896697/Shaandar-Restaurant',
    color: '#f5c518',
  },
  {
    title: 'Tubewash',
    tag: 'Advertising',
    year: '2022',
    desc: '"We wash, you shine": ad creatives for an on-demand car-wash app with a clear before/after story.',
    image: W + 'tubewash.webp',
    url: B + '147896889/Tubewash',
    color: '#38bdf8',
  },
  {
    title: 'Logo Designing',
    tag: 'Illustrator · Branding',
    year: '2023',
    desc: 'Logo and identity work, including the playful chameleon mark for Chameleo Design.',
    image: W + 'logo-designing.webp',
    url: B + '170111655/Logo-Designing',
    color: '#4c9a7a',
  },
  {
    title: 'Fashion',
    tag: 'Fashion · Ads',
    year: '2023',
    desc: 'Editorial-style fashion and swimwear creatives with clean, premium typography.',
    image: W + 'fashion.webp',
    url: B + '166218905/Fashion',
    color: '#d6cfc4',
  },
  {
    title: 'Image Retouching',
    tag: 'Photoshop · Retouch',
    year: '2023',
    desc: 'High-end retouching and light shaping that keeps photos polished but still believable.',
    image: W + 'image-retouching.webp',
    url: B + '170112295/Image-Retouching',
    color: '#9ca3af',
  },
]

// The rest appear in the "More work" grid
export const more = [
  {
    title: 'Portfolio 2025–26',
    tag: 'Layout',
    image: W + 'portfolio-2025-26.webp',
    url: B + '255441373/MIDCAI-Portfolio',
  },
  {
    title: 'Facebook Ads',
    tag: 'Advertising',
    image: W + 'facebook-ads.webp',
    url: B + '141507447/Facebook-Ads',
  },
  {
    title: 'Brochure Design',
    tag: 'Print',
    image: W + 'brochure-design.webp',
    url: B + '140753547/brochure-design',
  },
  {
    title: 'E-Invites',
    tag: 'Invitations',
    image: W + 'e-invites.webp',
    url: B + '170113041/E-Invites',
  },
  {
    title: 'Xclusive Beauty',
    tag: 'Beauty · Social',
    image: W + 'xclusive-beauty.webp',
    url: B + '147897745/Xclusive-Beauty',
  },
  {
    title: 'Portfolio',
    tag: 'Layout',
    image: W + 'portfolio.webp',
    url: B + '247195753/Portfolio',
  },
]

export const skills = [
  { name: 'Photoshop', note: 'Compositing, retouching & scroll-stopping ad creatives' },
  { name: 'Illustrator', note: 'Logos, vector marks & brand identity systems' },
  { name: 'Premiere Pro', note: 'Short-form edits & motion for social' },
  { name: 'Figma', note: 'Layouts, mockups & presentation decks' },
  { name: 'Canva', note: 'Fast, on-brand templates teams can reuse' },
]

export const services = [
  'Brand Visuals',
  'Social Content',
  'Ad Creatives',
  'Pitch Decks',
  'Emailers',
]