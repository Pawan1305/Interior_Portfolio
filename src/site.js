// Everything you need to personalise lives in this file.
// Photos live in public/images. Each photo has two sizes: name.jpg (about
// 1800px wide) and name-small.jpg (about 900px wide).

export const site = {
  brand: 'Your Brand',

  // Country code + number, digits only. No "+", spaces or dashes.
  whatsapp: '000000000000',

  location: 'Your City',
  hours: 'Monday to Saturday, 10am to 7pm',

  socials: [
    { name: 'Instagram', handle: '@yourhandle', url: 'https://www.instagram.com/yourhandle' },
    { name: 'Pinterest', handle: '@yourhandle', url: 'https://www.pinterest.com/yourhandle' },
    { name: 'Facebook', handle: '/yourpage', url: 'https://www.facebook.com/yourpage' },
  ],
}

// wall: the colour the page turns while this project is on screen.
// text: 'dark' on pale walls, 'light' on deep ones.
export const projects = [
  {
    id: 'living',
    title: 'Sunlit living room',
    meta: 'Location, year',
    wall: '#ddd0bd',
    text: 'dark',
    summary:
      'Tan leather, pale oak and a gallery wall, arranged to follow the afternoon sun across the room.',
    images: [
      { name: 'living-1', alt: 'Living room with a tan leather sofa and a grid of framed photographs' },
      { name: 'living-2', alt: 'Cream sectional sofa beside a wall of collected frames' },
    ],
  },
  {
    id: 'dining',
    title: 'Emerald dining room',
    meta: 'Location, year',
    wall: '#1f4a3c',
    text: 'light',
    summary:
      'Green velvet chairs set the tone. The rest of the room stays pale so the table is what you notice.',
    images: [
      { name: 'dining-1', alt: 'Dining table with emerald velvet chairs and a round mirror' },
      { name: 'dining-2', alt: 'Round dining table with ochre chairs against blue patterned wallpaper' },
    ],
  },
  {
    id: 'kitchen',
    title: 'Oak island kitchen',
    meta: 'Location, year',
    wall: '#dcc3a3',
    text: 'dark',
    summary:
      'One long stone island for cooking, homework and late dinners, with oak storage running behind it.',
    images: [
      { name: 'kitchen-1', alt: 'Kitchen with a stone island, oak stools and black pendant lights' },
      { name: 'kitchen-2', alt: 'Open living space leading through to the kitchen' },
    ],
  },
  {
    id: 'bedroom',
    title: 'Charcoal bedroom',
    meta: 'Location, year',
    wall: '#37373b',
    text: 'light',
    summary:
      'A dark wall behind the bed, soft upholstery in front of it, and brass where the light lands.',
    images: [
      { name: 'bedroom-1', alt: 'Bedroom with a charcoal wall, channelled bed and brass ceiling light' },
      { name: 'bedroom-2', alt: 'Quiet grey bedroom opening on to trees' },
    ],
  },
  {
    id: 'lounge',
    title: 'Sage garden lounge',
    meta: 'Location, year',
    wall: '#b3b79f',
    text: 'dark',
    summary:
      'Sage walls and cane furniture that make the planting feel like part of the room.',
    images: [
      { name: 'lounge-1', alt: 'Sage green wall with a round mirror, cane sideboard and tall plants' },
      { name: 'lounge-2', alt: 'Lounge with woven pendant lights and a patterned rug' },
      { name: 'lounge-3', alt: 'Bedroom with hanging plants and botanical prints' },
    ],
  },
  {
    id: 'office',
    title: 'Birch studio office',
    meta: 'Location, year',
    wall: '#ebc9b4',
    text: 'dark',
    summary:
      'Birch-framed meeting rooms and soft seating for a team that prefers sofas to boardrooms.',
    images: [
      { name: 'office-1', alt: 'Bright office lounge with birch partitions and an oversized lamp' },
      { name: 'office-2', alt: 'Dark blue office corridor with open shelving' },
    ],
  },
]

export const services = [
  {
    title: 'Full home interiors',
    text: 'Layout, materials, lighting and furniture for the whole house, taken from first sketch to handover.',
  },
  {
    title: 'Single rooms',
    text: 'A kitchen, bedroom or living room redesigned on its own, planned to sit well with the rooms around it.',
  },
  {
    title: 'Workplaces and shops',
    text: 'Offices, studios, cafes and stores designed around how people move through them.',
  },
  {
    title: 'Styling and furnishing',
    text: 'Furniture, fabric, art and lighting chosen for a space that is already built.',
  },
]

// Options in the WhatsApp message builder.
export const spaces = ['Full home', 'Living room', 'Kitchen', 'Bedroom', 'Office or shop', 'Something else']
export const stages = ['Just exploring', 'Ready to start', 'Already building']

export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
