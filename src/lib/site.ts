/* ------------------------------------------------------------------
   Everything you are likely to edit lives in this file.
------------------------------------------------------------------- */
export const SITE = {
  name: 'Chemmal Cubes',
  email: 'chemmalcubes@gmail.com',
  instagram: 'chemmal_cubes',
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
  ['Interiors', 'interiors'], ['Renovation', 'renovation'], ['Construction', 'construction'], ['Contact', 'contact'],
] as const

/* Five services, in page order. Each one lifts its own cube out of the 3D model. */
export const SERVICES = [
  { id: 'real-estate', name: 'Real Estate', text: 'Buying or selling villas, apartments and commercial property, with every option checked before you visit.' },
  { id: 'rentals', name: 'Property Rentals', text: 'Homes to rent, and tenants for the homes you own.' },
  { id: 'interiors', name: 'Interior Design', text: 'Layouts, materials, lighting and furniture, drawn as one scheme.' },
  { id: 'renovation', name: 'Renovation', text: 'Homes, kitchens, bathrooms and shops, taken back to the shell and rebuilt.' },
  { id: 'construction', name: 'Construction', text: 'New homes and commercial buildings, from the foundations to the final coat.' },
]

export const ESTATE = [
  { img: 'poolside', name: 'Residential villas', text: 'Independent homes with space around them: a garden, a pool, a room that belongs to nobody but you.', topic: 'Residential villa' },
  { img: 'apartments', name: 'Apartments', text: 'City living with a balcony of its own. We shortlist on light, layout and the commute, then on price.', topic: 'Apartment' },
  { img: 'office', name: 'Commercial buildings', text: 'Offices, showrooms and whole buildings, for owners who will occupy them and for owners who will let them.', topic: 'Commercial property' },
]

/* Anything the full-screen viewer can open: projects, interiors, construction. */
export type Item = {
  slug: string; img: string; more?: string[]; title: string; category: string; place?: string
  short: string; long: string; facts: [string, string][]; need: string; kind?: string
}

/* SAMPLE CONTENT: concept visuals, not completed Chemmal Cubes work.
   Every image is used once on the site. Replace the image and text together
   when real photographs are ready. */
export const INTERIORS: Item[] = [
  { slug: 'living', img: 'int_living', title: 'The Reading Lounge', category: 'Living Room Interiors', short: 'Low leather seating, a lit walnut library and one soft pool of light in the middle.', long: 'The sofa sits against the long wall so the window keeps its view. Books and collected pieces move onto lit walnut shelves, and three brass discs mark the centre of the room after dark.', facts: [['Focus', 'Seating, display, layered light'], ['Materials', 'Leather, walnut, travertine'], ['Good for', 'Family rooms and open plans']], need: 'Interior design', kind: 'One room' },
  { slug: 'bedroom', img: 'int_bedroom', title: 'The Evening Suite', category: 'Bedroom Interiors', short: 'Upholstered walls, black marble and bedside light you can read by.', long: 'Padded panels quiet the room and frame a single slab of marble behind the bed. The wardrobe is lit from inside, so the ceiling lights can stay off at night.', facts: [['Focus', 'Quiet, storage, bedside light'], ['Materials', 'Fabric panels, marble, walnut'], ['Good for', 'Main bedrooms and guest suites']], need: 'Interior design', kind: 'One room' },
  { slug: 'kitchen', img: 'int_kitchen', title: 'The Handleless Kitchen', category: 'Modular Kitchen', short: 'Modular units with no handles, a marble splashback and an island for four.', long: 'Every unit is a standard module, so drawers, ovens and tall storage can be planned to the centimetre and replaced one at a time later. The island takes the cooking mess on one side and the company on the other.', facts: [['Focus', 'Storage, worktop, easy cleaning'], ['Materials', 'Lacquer, walnut, marble'], ['Good for', 'New homes and full refits']], need: 'Interior design', kind: 'One room' },
  { slug: 'workplace', img: 'int_office', title: 'The Daylight Office', category: 'Office & Commercial Interiors', short: 'Desks by the window, a glass meeting room and a corner to think in.', long: 'Desks take the daylight, meetings sit behind glass, and planting divides the two without a wall. A slatted timber ceiling softens the sound and hides the services.', facts: [['Focus', 'Daylight, acoustics, meeting space'], ['Materials', 'Oak, glass, bronze'], ['Good for', 'Offices, clinics, studios']], need: 'Interior design', kind: 'Office or shop' },
]

/* Before and after pairs: both images are taken from the same camera position. */
export const RENOVATIONS = [
  { name: 'Home Renovation', a: 'before2', b: 'after2', text: 'Walls, floors, lighting and joinery, one room at a time or the whole house at once.', need: 'Renovate a home', kind: 'Whole home' },
  { name: 'Kitchen Renovation', a: 'rk_old', b: 'rk_new', text: 'New units, worktops, plumbing and power, planned so you are without a kitchen for as short a time as possible.', need: 'Renovate a home', kind: 'One room' },
  { name: 'Bathroom Renovation', a: 'rb_old', b: 'rb_new', text: 'Waterproofing and pipework first, then stone, fittings and light that flatters.', need: 'Renovate a home', kind: 'One room' },
  { name: 'Commercial Renovation', a: 'rc_old', b: 'rc_new', text: 'Empty units and tired offices turned into places customers want to stay.', need: 'Renovate a commercial space', kind: 'Office or shop' },
]

export const BUILD_STAGES = [
  { img: 'con1', name: 'Structure', text: 'Foundations, columns and slabs. The part nobody sees later, and the part we check most.' },
  { img: 'con2', name: 'Envelope', text: 'Walls, openings and services go in while the scaffolding is up.' },
  { img: 'con3', name: 'Finish', text: 'Glass, timber, stone and planting. Then we walk through it with you.' },
]
export const CONSTRUCTION: Item[] = [
  { slug: 'residential', img: 'con_res', title: 'Residential Construction', category: 'Construction', short: 'Independent villas and family homes, built from the ground up.', long: 'We take a home from drawings to handover: ground works, frame, walls, services and finishes, with one team responsible for the whole sequence.', facts: [['Covers', 'Villas, duplexes, family homes'], ['Stage shown', 'Walls up, scaffolding in place'], ['You get', 'One contract, one point of contact']], need: 'Build a home', kind: 'Residential villa' },
  { slug: 'commercial', img: 'con_com', title: 'Commercial Construction', category: 'Construction', short: 'Offices, showrooms and mixed-use buildings.', long: 'Larger frames need tighter planning. Floors, façade and services overlap, so the lower levels can be enclosed while the upper ones are still being cast.', facts: [['Covers', 'Offices, retail, mixed use'], ['Stage shown', 'Frame rising, façade following'], ['You get', 'A programme you can plan around']], need: 'Build a commercial building', kind: 'Commercial property' },
  { slug: 'structural', img: 'con_str', title: 'Structural Works', category: 'Construction', short: 'Foundations, reinforcement, columns and slabs.', long: 'Steel is placed, tied and inspected before any concrete arrives. We also take on structural work alone: added floors, new openings and strengthening.', facts: [['Covers', 'Foundations, frames, added floors'], ['Stage shown', 'Slab reinforcement before the pour'], ['You get', 'Checks recorded at each stage']], need: 'Structural works', kind: 'Plot of land' },
  { slug: 'building-renovation', img: 'con_ren', title: 'Building Renovation', category: 'Construction', short: 'Whole buildings repaired, refaced and brought up to date.', long: 'Cracked plaster, failing windows and old pipework are dealt with one bay at a time, so parts of the building can often stay in use while the rest is finished.', facts: [['Covers', 'Façades, roofs, shared areas'], ['Stage shown', 'Half finished, half in progress'], ['You get', 'Work phased around the people inside']], need: 'Renovate a commercial space', kind: 'Commercial property' },
]

export const PROJECTS: Item[] = [
  { slug: 'four-cube-villa', img: 'villaday', more: ['villa_air'], title: 'Four Cube Villa', category: 'Residential villa', place: 'East Coast Road, Chennai', short: 'Four stacked volumes, each turned to its own view.', long: 'Every room group gets its own cube: living at garden level, bedrooms in timber, a study in white plaster, and a bronze retreat on top. The offsets make shade for the terraces below.', facts: [['Type', 'New build concept'], ['Rooms', '4 bedrooms, pool, terrace'], ['Materials', 'Concrete, cedar, bronze']], need: 'Build a home', kind: 'Residential villa' },
  { slug: 'lattice-residences', img: 'apartments2', more: ['apartments3'], title: 'Lattice Residences', category: 'Apartments', place: 'Pallavaram, Chennai', short: 'Balconies that step in and out like a stack of blocks.', long: 'Projecting and recessed balconies alternate up the façade, so each home has deep shade and no balcony looks straight into another.', facts: [['Type', 'Apartment concept'], ['Homes', '2 and 3 bedroom'], ['Materials', 'Plaster, bronze, glass']], need: 'Buy a property', kind: 'Apartment' },
  { slug: 'bronze-exchange', img: 'office2', more: ['office3'], title: 'Bronze Exchange', category: 'Commercial', place: 'OMR, Chennai', short: 'Seven office floors behind fins that filter the sun.', long: 'Vertical bronze fins cut the low sun while the floors stay open to the view. The building lifts off the ground to leave a shaded public plaza.', facts: [['Type', 'Office concept'], ['Floors', '7 over a raised lobby'], ['Materials', 'Bronze, curtain wall, stone']], need: 'Build a commercial building', kind: 'Commercial property' },
  { slug: 'skyline-living', img: 'penthouse2', more: ['penthouse3'], title: 'Skyline Living', category: 'Interior design', place: 'Alwarpet, Chennai', short: 'A double-height room arranged around one marble wall.', long: 'Black marble and walnut slats anchor the tall wall, so the seating can stay low and quiet and the evening skyline does the rest.', facts: [['Type', 'Interior concept'], ['Room', 'Double-height living'], ['Materials', 'Marble, walnut, brass']], need: 'Interior design', kind: 'Whole home' },
  { slug: 'walnut-kitchen', img: 'dining2', more: ['dining'], title: 'Walnut Kitchen', category: 'Interior design', place: 'Adyar, Chennai', short: 'Closed storage, one lit shelf, one long island.', long: 'Full-height walnut hides everything that does not need to be seen. The island is a single block of pale marble, sized for cooking on one side and company on the other.', facts: [['Type', 'Kitchen and dining concept'], ['Focus', 'Storage and task light'], ['Materials', 'Walnut, marble, brass']], need: 'Interior design', kind: 'One room' },
  { slug: 'garden-pavilion', img: 'villa_lounge', more: ['pool_deck'], title: 'Garden Pavilion', category: 'New build and interiors', place: 'Neelankarai, Chennai', short: 'One long room that opens fully to the water.', long: 'Lounge, stair and dining share a single timber ceiling, and the glass wall slides away so the terrace becomes part of the room.', facts: [['Type', 'Pavilion concept'], ['Room', 'Lounge, dining, open stair'], ['Materials', 'Cedar, oak, black marble']], need: 'Build a home', kind: 'Residential villa' },
]

/* VIDEO SLOTS: put an .mp4 in public/video and write its file name here.
   See VIDEO-PROMPTS.md for a ready prompt for each one. */
export const VIDEO: Record<string, string> = {
  intro: 'intro.mp4',
  introMobile: 'intro-m.mp4',
  rental: 'rental.mp4',
  penthouse: 'penthouse.mp4',
}
