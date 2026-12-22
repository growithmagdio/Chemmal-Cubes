/* ------------------------------------------------------------------
   Everything you are likely to edit lives in this file.
------------------------------------------------------------------- */
export const SITE = {
  name: 'Chemmaal Cubes',
  email: 'chemmalcubes@gmail.com',
  instagram: 'chemmaal_cubes',            // printed on the business card as "Chemmal_cubes": confirm the live handle
  website: 'www.chemmalcubes.com',
  address: 'Old Pallavaram, Chennai 600117',
  /** WhatsApp number, country code first, digits only, e.g. '919876543210'.
   *  While this is empty the WhatsApp buttons open WhatsApp with the message
   *  ready, and the visitor has to pick the chat themselves. */
  whatsapp: '',
}
export const wa = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
export const mail = (subject: string, body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Old Pallavaram, Chennai 600117')}`

export const NAV = [
  ['Home', 'home'], ['About', 'about'], ['Real Estate', 'real-estate'], ['Rentals', 'rentals'],
  ['Interiors', 'interiors'], ['Renovation', 'renovation'], ['Contact', 'contact'],
] as const

/* Six services. `cube` is the volume of the 3D model that lifts out for it. */
export const SERVICES = [
  { id: 'real-estate', name: 'Real estate', text: 'Villas, apartments and commercial property, chosen with you and checked before you visit.', cube: 0 },
  { id: 'real-estate', name: 'Property sales', text: 'Selling yours: priced, presented and shown to the right buyers.', cube: 1 },
  { id: 'rentals', name: 'Property rentals', text: 'Homes to rent, and tenants for the homes you own.', cube: 2 },
  { id: 'interiors', name: 'Interior design', text: 'Layouts, materials, lighting and furniture, drawn as one scheme.', cube: 3 },
  { id: 'renovation', name: 'Home renovation', text: 'Tired rooms taken back to the shell and rebuilt.', cube: 4 },
  { id: 'renovation', name: 'Commercial renovation', text: 'Shops and offices refitted around the way you trade.', cube: 5 },
]

export const ESTATE = [
  { img: 'poolside', name: 'Residential villas', text: 'Independent homes with space around them: a garden, a pool, a room that belongs to nobody but you.', topic: 'Residential villa' },
  { img: 'apartments', name: 'Apartments', text: 'City living with a balcony of its own. We shortlist on light, layout and the commute, then on price.', topic: 'Apartment' },
  { img: 'office', name: 'Commercial buildings', text: 'Offices, showrooms and whole buildings, for owners who will occupy them and for owners who will let them.', topic: 'Commercial property' },
]

/* SAMPLE CONTENT: concept visuals, not completed Chemmaal Cubes projects.
   Replace each entry and its image when real photographs are ready. */
export type Project = { slug: string; img: string; more: string[]; title: string; category: string; place: string; short: string; long: string; facts: [string, string][] }
export const PROJECTS: Project[] = [
  { slug: 'four-cube-villa', img: 'villaday', more: ['poolside'], title: 'Four Cube Villa', category: 'Residential villa', place: 'East Coast Road, Chennai', short: 'Four stacked volumes, each turned to its own view.', long: 'Every room group gets its own cube: living at garden level, bedrooms in timber, a study in white plaster, and a bronze retreat on top. The offsets make shade for the terraces below.', facts: [['Type', 'New build concept'], ['Rooms', '4 bedrooms, pool, terrace'], ['Materials', 'Concrete, cedar, bronze']] },
  { slug: 'lattice-residences', img: 'apartments2', more: ['apartments'], title: 'Lattice Residences', category: 'Apartments', place: 'Pallavaram, Chennai', short: 'Balconies that step in and out like a stack of blocks.', long: 'Projecting and recessed balconies alternate up the façade, so each home has deep shade and no balcony looks straight into another.', facts: [['Type', 'Apartment concept'], ['Homes', '2 and 3 bedroom'], ['Materials', 'Plaster, bronze, glass']] },
  { slug: 'bronze-exchange', img: 'office2', more: ['office'], title: 'Bronze Exchange', category: 'Commercial', place: 'OMR, Chennai', short: 'Seven office floors behind fins that filter the sun.', long: 'Vertical bronze fins cut the low sun while the floors stay open to the view. The building lifts off the ground to leave a shaded public plaza.', facts: [['Type', 'Office concept'], ['Floors', '7 over a raised lobby'], ['Materials', 'Bronze, curtain wall, stone']] },
  { slug: 'skyline-living', img: 'penthouse2', more: ['penthouse'], title: 'Skyline Living', category: 'Interior design', place: 'Alwarpet, Chennai', short: 'A double-height room arranged around one marble wall.', long: 'Black marble and walnut slats anchor the tall wall, so the seating can stay low and quiet and the evening skyline does the rest.', facts: [['Type', 'Interior concept'], ['Room', 'Double-height living'], ['Materials', 'Marble, walnut, brass']] },
  { slug: 'walnut-kitchen', img: 'dining2', more: ['dining'], title: 'Walnut Kitchen', category: 'Interior design', place: 'Adyar, Chennai', short: 'Closed storage, one lit shelf, one long island.', long: 'Full-height walnut hides everything that does not need to be seen. The island is a single block of pale marble, sized for cooking on one side and company on the other.', facts: [['Type', 'Kitchen and dining concept'], ['Focus', 'Storage and task light'], ['Materials', 'Walnut, marble, brass']] },
  { slug: 'the-old-front-room', img: 'after2', more: ['before', 'after'], title: 'The Old Front Room', category: 'Home renovation', place: 'Tambaram, Chennai', short: 'The same four walls, rebuilt from the plaster out.', long: 'The window drops to the floor, the chimney breast becomes a marble hearth, and warm light comes from a recessed ceiling. The footprint never changes.', facts: [['Type', 'Renovation concept'], ['Scope', 'Shell, joinery, lighting'], ['Materials', 'Marble, walnut, oak']] },
]

/* VIDEO SLOTS: put an .mp4 in public/video and write its file name here.
   See VIDEO-PROMPTS.md for a ready prompt for each one. */
export const VIDEO: Record<string, string> = {
  intro: 'intro.mp4',
  introMobile: 'intro-m.mp4',
  rental: 'rental.mp4',
  penthouse: 'penthouse.mp4',
}
