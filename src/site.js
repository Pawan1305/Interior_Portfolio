// Everything you need to personalise lives in this file.
// Photos live in public/images. Each photo has two sizes: name.jpg (the
// original) and name-small.jpg (900px wide).

export const site = {
  brand: 'Mr Guru Interior & Design',

  // Used by every WhatsApp button.
  // Country code + number, digits only. No "+", spaces or dashes.
  // UK example: 07123 456789 becomes 447123456789.
  whatsapp: '447563894184',

  // Optional. Shown in the footer as a tap-to-call link.
  phone: '+44 7563 894184',

  location: 'West Bromwich, Birmingham',
  area: 'Covering all of the UK',

  // Optional. Shown in the footer once filled in, e.g. 'Monday to Saturday, 9am to 6pm'.
  hours: '',

  // Optional. Shown in the footer once filled in.
  email: 'mrguruinteriors07@gmail.com',

  // Optional. Shown in the footer.
  socials: [
    { name: 'Instagram', handle: '@abhideep07', url: 'https://www.instagram.com/abhideep07' },
    { name: 'TikTok', handle: '@abhideep007', url: 'https://www.tiktok.com/@abhideep007' },
  ],
}

// wall: the colour the page turns while this project is on screen.
// text: 'dark' on pale walls, 'light' on deep ones.
// images: the first one is the cover. wide: true for landscape photos.
// position: which part of the cover to keep when it is cropped (optional).
export const projects = [
  {
    id: 'marble',
    title: 'Marble and slat media wall',
    meta: 'Living room',
    wall: '#2b2e3d',
    text: 'light',
    summary:
      'Marble-effect panels frame the TV and fire, with lit shelving on both sides and colour-changing light behind the slats.',
    images: [
      { name: 'marble-2', alt: 'Media wall seen from the side, with pink backlighting, a flame-effect fire and lit shelves of plants', wide: true },
      { name: 'marble-1', alt: 'Media wall with blue backlighting, a marble-effect TV surround and lit shelving either side', wide: true },
      { name: 'marble-3', alt: 'Alcove with marble-effect shelves and drawers in front of lit dark slats' },
    ],
  },
  {
    id: 'slate',
    title: 'Slate lounge with half-moon mirror',
    meta: 'Open-plan living room',
    wall: '#c9c8c4',
    text: 'dark',
    summary:
      'Grey slats run around the room, linking a floating fire unit to a backlit half-moon mirror between two shelving towers.',
    images: [
      { name: 'slate-1', alt: 'Open-plan room with lit shelving towers, a half-moon mirror and a slatted media wall', wide: true },
      { name: 'slate-2', alt: 'Slatted media wall with vertical light strips above a floating marble-effect fire unit', wide: true },
      { name: 'slate-3', alt: 'Backlit half-moon mirror on grey slats between two lit shelving towers' },
    ],
  },
  {
    id: 'media',
    title: 'Media walls',
    meta: 'Living rooms',
    wall: '#d8cbb8',
    text: 'dark',
    summary:
      'Different rooms, different finishes: timber slats, concrete-effect doors, marble-effect panels and plain white.',
    images: [
      { name: 'media-1', alt: 'Timber slat media wall with dark shelving towers and a built-in fire', wide: true },
      { name: 'media-2', alt: 'Grey slatted wall with purple backlighting above a floating concrete-effect cabinet', wide: true },
      { name: 'media-3', alt: 'Grey slatted media wall with marble-effect cabinets and a corner shelving tower', wide: true },
      { name: 'media-4', alt: 'White media wall with rainbow backlighting and lit display shelves', wide: true },
      { name: 'media-5', alt: 'Media wall with blue ceiling light, a red fire and a matching marble-effect coffee table' },
      { name: 'media-6', alt: 'White marble-effect media wall with a long fire and a grey shelving tower' },
    ],
  },
  {
    id: 'stairs',
    title: 'Bar under the stairs',
    meta: 'Hallway',
    wall: '#4a3228',
    text: 'light',
    summary:
      'The space under the staircase, fitted with a drinks fridge, lit glass shelves and a wine rack that follows the slope. A tall cabinet with a lit feather panel stands nearby.',
    images: [
      { name: 'stairs-1', alt: 'Wood-effect bar under a staircase with a drinks fridge, lit shelves and wine rack', position: '50% 68%' },
      { name: 'stairs-2', alt: 'Front view of the under-stairs bar with hanging glasses and a wine rack' },
      { name: 'stairs-3', alt: 'Under-stairs bar in the hallway before it was stocked' },
      { name: 'stairs-4', alt: 'Tall cabinet with smoked glass doors and a glowing feather design inside' },
      { name: 'stairs-5', alt: 'The same cabinet with its doors open, showing the lit feather panel' },
    ],
  },
  {
    id: 'walnut',
    title: 'Wood-tone bedrooms',
    meta: 'Bedroom furniture',
    wall: '#d9bfae',
    text: 'dark',
    summary:
      'Mirrored sliding wardrobes, desks, dressing tables and drawers, all in one warm wood-effect finish with dark frames.',
    images: [
      { name: 'walnut-1', alt: 'Bedroom with a fitted desk, overhead cupboards and a lit sliding wardrobe', wide: true },
      { name: 'walnut-2', alt: 'Three-door mirrored sliding wardrobe beside a fitted desk', wide: true },
      { name: 'walnut-3', alt: 'Three-door sliding wardrobe with mirrored centre panels', wide: true },
      { name: 'walnut-4', alt: 'Dressing table with a backlit half-moon mirror and tall cupboard' },
      { name: 'walnut-5', alt: 'Dressing table with slatted panelling and a half-moon mirror in daylight' },
      { name: 'walnut-6', alt: 'Two-door sliding wardrobe with a light strip along the top' },
      { name: 'walnut-7', alt: 'Two-door mirrored sliding wardrobe in daylight' },
      { name: 'walnut-8', alt: 'Pair of matching three-drawer chests' },
    ],
  },
  {
    id: 'bed',
    title: 'Beds with built-in storage',
    meta: 'Bedroom',
    wall: '#4b4c50',
    text: 'light',
    summary:
      'Wardrobes and cupboards built around the bed, with a lift-up base that opens to storage underneath.',
    images: [
      { name: 'bed-1', alt: 'Lift-up bed base open to show storage, surrounded by fitted wardrobes', position: '50% 72%' },
      { name: 'bed-2', alt: 'Fitted wardrobes and overhead cupboards around a bed base with bedside drawers' },
      { name: 'bed-3', alt: 'Brown upholstered headboard with gold trims, set into wood-effect units', wide: true },
    ],
  },
  {
    id: 'wardrobe',
    title: 'Fitted wardrobes',
    meta: 'Bedroom',
    wall: '#b9bcba',
    text: 'dark',
    summary:
      'Sliding or hinged, mirrored or gloss, fitted to the wall they stand on.',
    images: [
      { name: 'wardrobe-1', alt: 'Wall-to-wall charcoal sliding wardrobe with two mirrored doors', wide: true },
      { name: 'wardrobe-2', alt: 'Oak-effect and mirror sliding wardrobe with open shelves at the end' },
      { name: 'wardrobe-4', alt: 'Grey gloss hinged wardrobe with a white surround' },
      { name: 'wardrobe-3', alt: 'Oak-effect two-drawer bedside unit with black handles' },
    ],
  },
  {
    id: 'vanity',
    title: 'Vanities and hallways',
    meta: 'Small spaces',
    wall: '#dfe0dc',
    text: 'dark',
    summary:
      'Dressing tables, lit mirrors and shoe storage for corners and hallways that usually go to waste.',
    images: [
      { name: 'vanity-1', alt: 'White and grey corner dressing table with a curved backlit mirror', position: '50% 45%' },
      { name: 'vanity-2', alt: 'Floating grey gloss dressing table in an alcove with a round backlit mirror' },
      { name: 'vanity-3', alt: 'Hallway half-moon mirror with slats and two vertical light strips' },
      { name: 'vanity-4', alt: 'Porch bench with a padded seat and shoe storage inside' },
    ],
  },
]

export const services = [
  {
    title: 'Media walls',
    text: 'TV walls with built-in fires, slatted panels, shelving and lighting, planned around your room.',
  },
  {
    title: 'Fitted wardrobes',
    text: 'Sliding or hinged doors, with mirrors, gloss or wood-effect finishes.',
  },
  {
    title: 'Bedroom furniture',
    text: 'Storage beds, overhead cupboards, dressing tables, desks and drawers that match.',
  },
  {
    title: 'Stairs, hallways and alcoves',
    text: 'Under-stairs bars, shoe storage, lit mirrors and shelving for awkward spaces.',
  },
]

// Options in the WhatsApp message builder.
export const spaces = ['Media wall', 'Fitted wardrobe', 'Bedroom furniture', 'Under the stairs', 'Dressing table', 'Something else']
export const stages = ['Just exploring', 'Ready to start', 'Already building']

export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
