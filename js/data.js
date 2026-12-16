/**
 * ==========================================================================
 * CHAVEZ CONSTRUCTION INC — Verified Business Info, Real Photos & Reviews
 * ==========================================================================
 */

window.CHAVEZ_DATA = {
  business: {
    name: 'Chavez Construction INC',
    shortName: 'Chavez Construction',
    tagline: 'General Contractor Commercial & Residential',
    ownerLead: 'Gerardo & Crew',
    phoneDisplay: '630.946.9022',
    phoneParens: '(630) 946-9022',
    phoneHref: 'tel:+16309469022',
    address: 'Located in Aurora, IL',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aurora+IL',
    hours: 'Mon–Sat: Open 24 hours',
    established: 'Established 2002 (BBB Listed)',
    googleRating: '5.0',
    googleReviewCount: 13,
    bbbUrl: 'https://www.bbb.org/us/il/lombard/profile/construction-services/chavez-construction-inc-0654-88277417',
    buildZoomUrl: 'https://www.buildzoom.com/contractor/chavez-construction-inc-aurora',
    regionLabel: 'Aurora, Northern Illinois & the Illinois Quad Cities',
    copyrightYear: new Date().getFullYear(),
    // Optional form endpoint (e.g., Formspree URL) — leave empty for client-side confirmation
    formEndpoint: ''
  },

  navLinks: [
    { label: 'Home', page: 'index.html', id: 'home' },
    {
      label: 'Services',
      page: 'services.html',
      id: 'services',
      dropdown: [
        { label: 'All Services', page: 'services.html' },
        { label: 'Commercial Build-Outs', page: 'services/service.html?slug=commercial-build-outs' },
        { label: 'Kitchen Remodeling', page: 'services/service.html?slug=kitchen-remodeling' },
        { label: 'Bathroom Remodeling', page: 'services/service.html?slug=bathroom-remodeling' },
        { label: 'Roofing, Siding & Gutters', page: 'services/service.html?slug=roofing-siding-gutters' },
        { label: 'Storm & Fire Restoration', page: 'services/service.html?slug=storm-fire-restoration' },
        { label: 'Flooring, Lighting & Electrical', page: 'services/service.html?slug=flooring-electrical' },
        { label: 'Decks & Exterior Carpentry', page: 'services/service.html?slug=decks-exterior' },
        { label: 'New Garages & Concrete', page: 'services/service.html?slug=framing-additions-concrete' },
        { label: 'Structural Beams & Lifting', page: 'services/service.html?slug=structural-support-lifting' }
      ]
    },
    { label: 'Service Area', page: 'service-area.html', id: 'service-area' },
    { label: 'Why Us', page: 'why-us.html', id: 'why-us' },
    { label: 'Portfolio', page: 'portfolio.html', id: 'portfolio' }
  ],

  services: [
    {
      slug: 'commercial-build-outs',
      title: 'Commercial Contracting & Build-Outs',
      category: 'Commercial',
      shortDesc: 'Commercial exterior build-outs, heavy interior framing, storefronts, flat roofing, and turnkey renovations across Northern Illinois.',
      heroImage: 'images/afc12141-7c64-4c0f-ba88-9c9a381093c0.jpg',
      introHeading: 'Residential & Commercial General Contracting',
      introBody: 'Located in Aurora, IL, Chavez Construction INC executes full commercial tenant build-outs, structural wood/steel framing, metal cladding, siding, flat membrane roofs, and complete interior renovations.',
      highlights: [
        'Complete commercial storefront remodeling & covered entryways',
        'Interior commercial structural framing, MEP coordination & drywall',
        'Commercial flat membrane roofing (TPO / EPDM) & repair',
        'Clean daily jobsite management & clear communication'
      ],
      photos: [
        { src: 'images/afc12141-7c64-4c0f-ba88-9c9a381093c0.jpg', caption: 'Completed commercial storefront & lap siding exterior' },
        { src: 'images/93f38ece-0081-4fff-8564-06a7003232bf.jpg', caption: 'Commercial exterior metal & charcoal siding installation' },
        { src: 'images/e7993cd1-da33-4ba6-99c8-41b1f3d0d67b.jpg', caption: 'Commercial building facade & parking lot finish' },
        { src: 'images/367f453b-f9ac-49c1-9494-8b68e9d32ac5.jpg', caption: 'Interior commercial timber framing & blueprints' },
        { src: 'images/701c50cc-372b-41d6-a6e7-10561d531087.jpg', caption: 'Open-span commercial framing & ductwork rough-in' },
        { src: 'images/0fefb821-5a14-4cf4-9736-e7bf9580b73f.jpg', caption: 'Commercial building weather-barrier wrap & framing' },
        { src: 'images/3c2b43f0-8b1c-4aec-acb4-ed647233b573.jpg', caption: 'Finished white commercial flat membrane roof system' }
      ]
    },
    {
      slug: 'kitchen-remodeling',
      title: 'Kitchen Remodeling',
      category: 'Residential',
      shortDesc: 'Custom cabinetry, stone and quartz islands, load-bearing wall removals, backsplash tile, flooring, and recessed lighting.',
      heroImage: 'images/ffa2c98a-1f66-4dad-8335-c9178a8b1d92.jpg',
      introHeading: 'Thoughtful Kitchen Transformations',
      introBody: 'Gerardo and our crew listen carefully to your ideas and offer practical layout and finish suggestions, turning closed-off rooms into bright modern kitchens with custom islands, tile backsplashes, and recessed lighting.',
      highlights: [
        'Load-bearing wall removals to open kitchen & living sightlines',
        'Custom islands, cabinetry installation, countertops & mosaic backsplashes',
        'Modern recessed LED lighting, pendant fixtures & appliance electrical',
        'Hardwood, luxury vinyl & tile flooring installation'
      ],
      photos: [
        { src: 'images/ffa2c98a-1f66-4dad-8335-c9178a8b1d92.jpg', caption: 'White shaker kitchen remodel with custom gray island & pendants' },
        { src: 'images/17abe117-b31b-4f44-b86d-f207d6cfaa08.jpg', caption: 'Waterfall quartz island, stainless range hood & recessed lighting' },
        { src: 'images/bd7a72ff-54d7-4717-ba35-40c8cfd22de1.jpg', caption: 'Remodeled kitchen island sink & geometric marble backsplash' },
        { src: 'images/bdacbc04-e809-41d7-a919-896414ba3c9e.jpg', caption: 'Custom stone island countertop & crisp cabinetry finish' }
      ]
    },
    {
      slug: 'bathroom-remodeling',
      title: 'Bathroom Remodeling',
      category: 'Residential',
      shortDesc: 'Custom porcelain and marble tile walk-in showers, waterproof membrane prep, frameless glass doors, soaking tubs, and vanities.',
      heroImage: 'images/5c00e78f-d1f5-4faa-81bf-d846c0ea1989.jpg',
      introHeading: 'Waterproof Tile & Bath Craftsmanship',
      introBody: 'Every lasting bathroom starts behind the tile with proper waterproofing membranes, level niches, and sloped shower pans, finished cleanly with marble or porcelain tile, frameless glass, and modern fixtures.',
      highlights: [
        'Full Schluter-style waterproofing & shower pan preparation',
        'Large-format marble, porcelain & subway tile shower enclosures',
        'Freestanding soaking tubs, corner jetted tubs & frameless glass',
        'Custom vanities, recessed niches, hex floor tile & exhaust ventilation'
      ],
      photos: [
        { src: 'images/5c00e78f-d1f5-4faa-81bf-d846c0ea1989.jpg', caption: 'Porcelain tile walk-in shower with mosaic inlay & frameless glass' },
        { src: 'images/29e2b799-7a84-4cb4-acb9-24783f98155b.jpg', caption: 'Marble-veined shower enclosure, hex floor & freestanding tub' },
        { src: 'images/19e773e7-b4c2-4222-957b-d5d42e4aaca1.jpg', caption: 'Calacatta tile glass shower & custom corner niches' },
        { src: 'images/f792b8dd-f2f6-431e-b364-f3941934a8bc.jpg', caption: 'Tiled corner soaking tub surround & vanity' },
        { src: 'images/170f5fe4-8c9f-494b-ab13-d47c9077542f.jpg', caption: 'White subway tile & pebble-floor walk-in shower' },
        { src: 'images/d6cd096a-e4f2-4015-9726-fec4fbac8591.jpg', caption: 'Stone tile shower with patterned mosaic floor' },
        { src: 'images/e0888c44-47ce-45cf-8d4b-e16abc8470fc.jpg', caption: 'Full tile tub/shower & dark modern vanity' },
        { src: 'images/8758ba77-5de9-4274-8aca-70be37971ece.jpg', caption: 'Waterproof membrane prep prior to tile setting' }
      ]
    },
    {
      slug: 'roofing-siding-gutters',
      title: 'Roofing, Siding & Gutters',
      category: 'Commercial & Residential',
      shortDesc: 'Commercial flat roofs, residential shingle roofing, exterior lap & vertical siding, fascia, soffits, and seamless gutters.',
      heroImage: 'images/3c2b43f0-8b1c-4aec-acb4-ed647233b573.jpg',
      introHeading: 'Complete Exterior Protection',
      introBody: 'Clients rely on Chavez Construction INC for roofing, siding, and gutters across both residential homes and commercial flat-roof buildings, delivering weather-tight membrane installations, roof repairs, and clean siding upgrades.',
      highlights: [
        'Commercial flat membrane roofing repairs & full replacements',
        'Residential roof tear-offs, decking repair & truss replacement',
        'Horizontal lap siding, vertical metal accents & Tyvek weather barriers',
        'Soffit, fascia & seamless gutter installations'
      ],
      photos: [
        { src: 'images/3c2b43f0-8b1c-4aec-acb4-ed647233b573.jpg', caption: 'Completed commercial flat white roof membrane installation' },
        { src: 'images/9ecdfa9b-fcf7-4f5e-9f5e-f5e0573ce954.jpg', caption: 'Clean commercial white membrane & rooftop curb flashings' },
        { src: 'images/93f38ece-0081-4fff-8564-06a7003232bf.jpg', caption: 'Metal roofing accent & charcoal exterior lap siding' },
        { src: 'images/8f8127a5-376c-4754-a979-138b9ceb733b.jpg', caption: 'Green residential siding & exterior trim upgrade' },
        { src: 'images/68637705-bf0d-482c-a7b8-7111ee363585.jpg', caption: 'House weather-barrier Tyvek wrap prior to siding' },
        { src: 'images/9b2d8b0d-db0b-49d9-9bd3-7852e7783b55.jpg', caption: 'Commercial flat roof tear-off & substrate prep' }
      ]
    },
    {
      slug: 'storm-fire-restoration',
      title: 'Storm & Fire Restoration',
      category: 'Commercial & Residential',
      shortDesc: 'Emergency tear-out, structural roof and framing rebuilds, insurance claim coordination, and complete property restoration.',
      heroImage: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg',
      introHeading: 'Structural Restoration & Insurance Repair Support',
      introBody: 'When storm, tornado, or fire damage strikes, quick stabilization and clear insurance communication matter most. Gerardo works directly with homeowners and adjusters to document damage, clear debris safely, and rebuild structures cleanly.',
      highlights: [
        'Storm, tornado & fire damage structural assessment and tear-out',
        'Direct communication & documentation support with insurance adjusters',
        'New roof truss framing, decking, drywall, electrical & full interior rebuilds',
        'Available Mon–Sat (Open 24 hours) for urgent restoration needs'
      ],
      photos: [
        { src: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg', caption: 'New precision wood roof truss framing rebuild' },
        { src: 'images/5bcb99c7-c429-4a6d-83f8-ba4254faa2c0.jpg', caption: 'Fire/storm structural damage assessment & cleanout' },
        { src: 'images/c1796ff7-3330-4a02-9442-2afc24f6ed8f.jpg', caption: 'Structural framing evaluation following fire/storm loss' },
        { src: 'images/d3703b9d-7199-47c1-a146-34b4bca2db78.jpg', caption: 'Fresh drywall, recessed lights & restored interior finish' }
      ]
    },
    {
      slug: 'flooring-electrical',
      title: 'Flooring, Lighting & Electrical',
      category: 'Commercial & Residential',
      shortDesc: 'Interior structural wall removals, drywall & paint, hardwood/LVP/tile flooring, recessed LED lighting, and electrical upgrades.',
      heroImage: 'images/17abe117-b31b-4f44-b86d-f207d6cfaa08.jpg',
      introHeading: 'Open Spaces, Flooring & Electrical Upgrades',
      introBody: 'Whether removing interior walls to brighten a living space, laying new flooring across an entire floor, or installing modern recessed lighting and electrical circuits, our crew keeps jobsites clean and finishes sharp.',
      highlights: [
        'Interior wall removals & open-concept room transformations',
        'Recessed LED lighting layouts, pendants & electrical tasks',
        'Hardwood, luxury vinyl plank (LVP) & porcelain tile flooring',
        'Drywall hanging, taping, smooth finishing & interior painting'
      ],
      photos: [
        { src: 'images/17abe117-b31b-4f44-b86d-f207d6cfaa08.jpg', caption: 'Open-concept kitchen, new flooring & recessed lighting' },
        { src: 'images/d3703b9d-7199-47c1-a146-34b4bca2db78.jpg', caption: 'Fresh interior drywall, recessed lighting & trim finish' },
        { src: 'images/ffa2c98a-1f66-4dad-8335-c9178a8b1d92.jpg', caption: 'New wide-plank flooring & pendant lighting installation' }
      ]
    },
    {
      slug: 'decks-exterior',
      title: 'Decks & Exterior Carpentry',
      category: 'Residential',
      shortDesc: 'Custom wood and composite decks, second-story stairs, exterior porches, structural footings, and railings.',
      heroImage: 'images/8f8127a5-376c-4754-a979-138b9ceb733b.jpg',
      introHeading: 'Built-to-Code Decks, Stairs & Porches',
      introBody: 'Expand outdoor living with structurally sound decks, multi-level staircases, and covered entry porches framed with pressure-treated lumber, composite decking, and clean architectural railings.',
      highlights: [
        'Ground-level & raised composite or treated-lumber decks',
        'Exterior multi-story wooden staircases & stringer framing',
        'Front porch rebuilds, columns & roof overhangs',
        'Concrete deck piers & frost-depth footings'
      ],
      photos: [
        { src: 'images/8f8127a5-376c-4754-a979-138b9ceb733b.jpg', caption: 'New composite rear deck & updated exterior siding' },
        { src: 'images/7ee55cb2-d304-44de-b406-bd34806c0a96.jpg', caption: 'Elevated backyard wood deck & stairs' },
        { src: 'images/7d1541b7-cf9b-4d93-94dc-d94b857b92ad.jpg', caption: 'Custom multi-story exterior staircase carpentry' },
        { src: 'images/5834f989-cfe0-4933-86bc-bc940e1fd4a3.jpg', caption: 'Completed raised wood deck & railing' }
      ]
    },
    {
      slug: 'framing-additions-concrete',
      title: 'New Garages, Additions & Concrete',
      category: 'Commercial & Residential',
      shortDesc: 'Ground-up new garages, site excavation, concrete slab formwork, room additions, roof trusses, and rough carpentry.',
      heroImage: 'images/fe9c06d1-1c90-4e76-987e-90eab5810e9e.jpg',
      introHeading: 'New Garages & Structural Additions',
      introBody: 'Chavez Construction INC builds new garages and structural additions from start to finish: site clearing, concrete forms and slab pours, wall framing, roof truss sets, siding, and roofing.',
      highlights: [
        'Ground-up detached & attached new garage construction',
        'Site excavation, grading, concrete forms & garage slab pours',
        'Engineered roof trusses & structural rough carpentry',
        'Residential additions & commercial shell framing'
      ],
      photos: [
        { src: 'images/fe9c06d1-1c90-4e76-987e-90eab5810e9e.jpg', caption: 'New garage and residential exterior framing shell' },
        { src: 'images/68637705-bf0d-482c-a7b8-7111ee363585.jpg', caption: 'New garage framing, overhead door opening & Tyvek wrap' },
        { src: 'images/7015b95e-08f0-4d17-b048-85a623ee06df.jpg', caption: 'Custom residential addition framing & roof structure' },
        { src: 'images/918d9ecb-a3f8-426f-a472-8c883efcead5.jpg', caption: 'Reinforced concrete slab formwork & vapor barrier' },
        { src: 'images/f40539eb-bbd5-467a-895b-fa9642014aef.jpg', caption: 'Freshly poured & screeded garage concrete slab' },
        { src: 'images/4eaef521-df25-4544-932c-6cb7d4e286e3.jpg', caption: 'Commercial/residential lot excavation & site prep' },
        { src: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg', caption: 'Precision roof truss framing installation' }
      ]
    },
    {
      slug: 'structural-support-lifting',
      title: 'Structural Beams & Lifting',
      category: 'Commercial & Residential',
      shortDesc: 'Structural reinforcement from adding load-bearing beam support to lifting and straightening slanted wood and metal structures.',
      heroImage: 'images/367f453b-f9ac-49c1-9494-8b68e9d32ac5.jpg',
      introHeading: 'Beam Support & Structural Lifting (Wood & Metal)',
      introBody: 'Whether removing a load-bearing wall, adding new beam support, or lifting and leveling a slanted or sagging wood or metal structure, Chavez Construction INC handles complex structural corrections safely and squarely.',
      highlights: [
        'Adding structural LVL, timber & steel support beams',
        'Lifting & leveling slanted or settling wood and metal structures',
        'Load-bearing wall removals & footing/post reinforcement',
        'Structural stabilization for garages, homes & commercial buildings'
      ],
      photos: [
        { src: 'images/367f453b-f9ac-49c1-9494-8b68e9d32ac5.jpg', caption: 'Heavy structural framing & beam layout' },
        { src: 'images/701c50cc-372b-41d6-a6e7-10561d531087.jpg', caption: 'Open-span structural framing & ceiling support' },
        { src: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg', caption: 'Structural roof truss & bearing reinforcement' }
      ]
    }
  ],

  serviceAreas: [
    { slug: 'aurora-il', city: 'Aurora', state: 'IL', region: 'Located in Aurora, IL', desc: 'Full residential and commercial general contracting, remodeling, roofing, electrical, and storm or fire restoration based in Aurora, IL.' },
    { slug: 'moline-il', city: 'Moline', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'Residential and commercial general contracting, remodeling, roofing, siding, flooring, and restoration across Moline and the Illinois Quad Cities.' },
    { slug: 'rock-island-il', city: 'Rock Island', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'Kitchen and bathroom remodeling, interior renovations, roofing, electrical, and commercial work in Rock Island, IL.' },
    { slug: 'east-moline-il', city: 'East Moline', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'Residential remodeling, exterior siding, decks, roofing, and storm restoration throughout East Moline, IL.' },
    { slug: 'silvis-il', city: 'Silvis', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'General contracting, kitchen and bath upgrades, concrete framing, and roofing services in Silvis, IL.' },
    { slug: 'milan-il', city: 'Milan', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'Commercial and residential contracting, remodeling, electrical, and storm damage repairs in Milan, IL.' },
    { slug: 'coal-valley-il', city: 'Coal Valley', state: 'IL', region: 'Quad Cities (Illinois Side)', desc: 'Custom remodeling, exterior carpentry, decks, roofing, and property restoration in Coal Valley, IL.' },
    { slug: 'naperville-il', city: 'Naperville', state: 'IL', region: 'DuPage & Will County', desc: 'Kitchen and bathroom remodeling, interior renovations, decks, roofing, and commercial contracting in Naperville.' },
    { slug: 'oswego-il', city: 'Oswego', state: 'IL', region: 'Kendall County', desc: 'Residential remodeling, flooring, recessed lighting, exterior siding, and storm restoration in Oswego.' },
    { slug: 'batavia-il', city: 'Batavia', state: 'IL', region: 'Fox Valley', desc: 'Kitchen and bath renovations, exterior siding, roofing, and electrical upgrades in Batavia.' },
    { slug: 'geneva-il', city: 'Geneva', state: 'IL', region: 'Fox Valley', desc: 'Custom residential remodeling, interior structural changes, and roofing in Geneva.' },
    { slug: 'plainfield-il', city: 'Plainfield', state: 'IL', region: 'Will & Kendall County', desc: 'Residential remodeling, storm damage repair, concrete, and framing in Plainfield.' }
  ],

  /**
   * Real Gallery Photos for Portfolio Lightbox Gallery
   */
  galleryPhotos: [
    { src: 'images/ffa2c98a-1f66-4dad-8335-c9178a8b1d92.jpg', category: 'Kitchens', caption: 'Custom White Kitchen & Gray Island Remodel' },
    { src: 'images/17abe117-b31b-4f44-b86d-f207d6cfaa08.jpg', category: 'Kitchens', caption: 'Waterfall Quartz Island, Range Hood & Recessed Lighting' },
    { src: 'images/bd7a72ff-54d7-4717-ba35-40c8cfd22de1.jpg', category: 'Kitchens', caption: 'Marble Island Sink & Mosaic Tile Backsplash' },
    { src: 'images/bdacbc04-e809-41d7-a919-896414ba3c9e.jpg', category: 'Kitchens', caption: 'Custom Stone Island Countertop & Cabinetry' },

    { src: 'images/5c00e78f-d1f5-4faa-81bf-d846c0ea1989.jpg', category: 'Bathrooms', caption: 'Porcelain Tile Walk-In Shower & Frameless Glass' },
    { src: 'images/29e2b799-7a84-4cb4-acb9-24783f98155b.jpg', category: 'Bathrooms', caption: 'Marble Tile Shower, Hex Floor & Freestanding Soaking Tub' },
    { src: 'images/19e773e7-b4c2-4222-957b-d5d42e4aaca1.jpg', category: 'Bathrooms', caption: 'Calacatta Tile Shower with Corner Niches & Glass Door' },
    { src: 'images/f792b8dd-f2f6-431e-b364-f3941934a8bc.jpg', category: 'Bathrooms', caption: 'Corner Soaking Tub Surround & Vanity Finish' },
    { src: 'images/170f5fe4-8c9f-494b-ab13-d47c9077542f.jpg', category: 'Bathrooms', caption: 'White Subway Tile Shower & Pebble Floor' },
    { src: 'images/d6cd096a-e4f2-4015-9726-fec4fbac8591.jpg', category: 'Bathrooms', caption: 'Patterned Tile Shower Pan & Stone Wall Surround' },
    { src: 'images/e0888c44-47ce-45cf-8d4b-e16abc8470fc.jpg', category: 'Bathrooms', caption: 'Clean White Tile Tub/Shower & Floating Vanity' },

    { src: 'images/afc12141-7c64-4c0f-ba88-9c9a381093c0.jpg', category: 'Commercial Build-Outs', caption: 'Completed Commercial Storefront, Metal Fascia & Lap Siding' },
    { src: 'images/93f38ece-0081-4fff-8564-06a7003232bf.jpg', category: 'Commercial Build-Outs', caption: 'Commercial Exterior Cladding & Covered Entry Porch' },
    { src: 'images/e7993cd1-da33-4ba6-99c8-41b1f3d0d67b.jpg', category: 'Commercial Build-Outs', caption: 'Finished Commercial Building Facade & Lot' },
    { src: 'images/367f453b-f9ac-49c1-9494-8b68e9d32ac5.jpg', category: 'Commercial Build-Outs', caption: 'Commercial Interior Structural Framing & Blueprints' },
    { src: 'images/701c50cc-372b-41d6-a6e7-10561d531087.jpg', category: 'Commercial Build-Outs', caption: 'Interior Commercial Stud Framing & Mechanical Rough-In' },
    { src: 'images/0fefb821-5a14-4cf4-9736-e7bf9580b73f.jpg', category: 'Commercial Build-Outs', caption: 'Commercial Shell Framing & Weather-Barrier Wrap' },

    { src: 'images/8f8127a5-376c-4754-a979-138b9ceb733b.jpg', category: 'Roofing & Exterior', caption: 'Exterior Siding Upgrade & Custom Rear Deck' },
    { src: 'images/3c2b43f0-8b1c-4aec-acb4-ed647233b573.jpg', category: 'Roofing & Exterior', caption: 'Commercial Flat Roof Membrane Installation' },
    { src: 'images/9ecdfa9b-fcf7-4f5e-9f5e-f5e0573ce954.jpg', category: 'Roofing & Exterior', caption: 'Clean Commercial TPO/EPDM Rooftop Finish' },
    { src: 'images/7ee55cb2-d304-44de-b406-bd34806c0a96.jpg', category: 'Roofing & Exterior', caption: 'Raised Two-Story Backyard Wood Deck' },
    { src: 'images/7d1541b7-cf9b-4d93-94dc-d94b857b92ad.jpg', category: 'Roofing & Exterior', caption: 'Multi-Level Exterior Wooden Staircase Carpentry' },
    { src: 'images/68637705-bf0d-482c-a7b8-7111ee363585.jpg', category: 'Roofing & Exterior', caption: 'Residential Exterior Tyvek Wrap & Garage Addition' },

    { src: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg', category: 'Framing & Restoration', caption: 'New Wood Roof Trusses & Structural Rebuild' },
    { src: 'images/fe9c06d1-1c90-4e76-987e-90eab5810e9e.jpg', category: 'Framing & Restoration', caption: 'Full Residential Frame & Garage Shell Construction' },
    { src: 'images/7015b95e-08f0-4d17-b048-85a623ee06df.jpg', category: 'Framing & Restoration', caption: 'Residential Addition Framing & Roof Structure' },
    { src: 'images/918d9ecb-a3f8-426f-a472-8c883efcead5.jpg', category: 'Framing & Restoration', caption: 'Reinforced Concrete Slab Formwork & Vapor Barrier' },
    { src: 'images/f40539eb-bbd5-467a-895b-fa9642014aef.jpg', category: 'Framing & Restoration', caption: 'Freshly Poured & Screeded Concrete Slab' },
    { src: 'images/d3703b9d-7199-47c1-a146-34b4bca2db78.jpg', category: 'Framing & Restoration', caption: 'Interior Drywall, Paint & Recessed Lighting Finish' }
  ],

  /**
   * Verified 5.0-Star Google Reviews (Chavez Construction INC, Aurora, IL)
   */
  testimonials: [
    {
      quote: '“Outstanding Job! to gerardo and his crew. Quality job well done and as promised. I highly recommend this company for your home construction needs dont hesitate to call them for an estimate very professional, friendly and courteous service.”',
      author: 'Jorge Jimenez',
      role: '5.0 ★ Google Review · Local Guide',
      image: 'images/ffa2c98a-1f66-4dad-8335-c9178a8b1d92.jpg'
    },
    {
      quote: '“I had an amazing experience working with Chavez Construction INC. They completely transformed my space by removing a wall, installing new flooring, and adding modern recessed lighting—and the results speak for themselves.”',
      author: 'Destiny Gonzalez',
      role: '5.0 ★ Google Review · Interior Remodel',
      image: 'images/17abe117-b31b-4f44-b86d-f207d6cfaa08.jpg'
    },
    {
      quote: '“One of the best and easiest to work with. They redid my kitchen and not only did they listen to my ideas but gave me suggestions to make it all come together perfectly. Definitely recommend.”',
      author: 'Delma Gonzalez',
      role: '5.0 ★ Google Review · Kitchen Remodel',
      image: 'images/bd7a72ff-54d7-4717-ba35-40c8cfd22de1.jpg'
    },
    {
      quote: '“Gerardo is great to work with. Helped with all of our insurance and did a great job with numerous repairs for tornado damage. Helped communicate with insurance and made the process much easier for us. Job site was always neat and cleaned up at end of day. Will definitely be my first call for any type of work!!!”',
      author: 'Tracey Hess',
      role: '5.0 ★ Google Review · Storm Damage Restoration',
      image: 'images/20f72003-e1e1-4e8a-bad4-c94b51e98f40.jpg'
    },
    {
      quote: '“I highly Recommended Chávez construcción, for any construction task you have from small to big they can do it all. From interior to exterior, Roofing to electrical jobs. I have hire them plenty of times very happy costumer as they are very professional on their work.”',
      author: 'Noel Ayala',
      role: '5.0 ★ Google Review · Roofing, Electrical & Remodeling',
      image: 'images/93f38ece-0081-4fff-8564-06a7003232bf.jpg'
    },
    {
      quote: '“I highly recommend Chavez Construction for any Construction task no matter how big or small. For all roofing siding and gutters needs all interior as well as electrical they have done plenty of work for me. Fives stars across the board can\'t go wrong with them.”',
      author: 'Herber Chavez',
      role: '5.0 ★ Google Review · Roofing, Siding & Electrical',
      image: 'images/8f8127a5-376c-4754-a979-138b9ceb733b.jpg'
    },
    {
      quote: '“Gerardo was recommended to us by our realtor and he has been great! His work is stellar and his communication is timely. We will continue to rely on him for all projects at our home.”',
      author: 'Jose Sanchez',
      role: '5.0 ★ Google Review · Home Construction',
      image: 'images/5c00e78f-d1f5-4faa-81bf-d846c0ea1989.jpg'
    },
    {
      quote: '“The work was excellent from start to finish, everything was great, thank you. Now it\'s time for the kitchen.”',
      author: 'Josefa Garcia',
      role: '5.0 ★ Google Review · Translated by Google',
      image: 'images/29e2b799-7a84-4cb4-acb9-24783f98155b.jpg'
    }
  ],

  faqs: [
    {
      q: 'What residential and commercial services does Chavez Construction INC offer?',
      a: 'We handle residential and commercial general contracting, kitchen and bathroom remodeling, new garages, structural beam support and lifting slanted wood or metal structures, flooring, electrical, roofing, siding, gutters, decks, and storm or fire restoration.'
    },
    {
      q: 'Where is Chavez Construction INC located and what areas do you serve?',
      a: 'We are located in Aurora, IL and work extensively across Northern Illinois and the Quad Cities area (primarily on the Illinois side, including Moline, Rock Island, East Moline, Silvis, Milan, and surrounding communities). Call Gerardo and the team at (630) 946-9022.'
    },
    {
      q: 'Do you assist with storm, tornado, or fire insurance repairs?',
      a: 'Yes. We provide storm and fire restoration repairs and work alongside homeowners to help communicate repair scopes clearly with insurance adjusters while keeping the jobsite neat and cleaned up at the end of every day.'
    },
    {
      q: 'Do you take on both small repairs and full-scale renovations?',
      a: 'Yes. Whether you need electrical or flat-roof repair, a single bathroom tile remodel, a kitchen overhaul, or a full commercial exterior and interior build-out, we handle projects both big and small.'
    },
    {
      q: 'How do I request an estimate?',
      a: 'Call us at (630) 946-9022 or submit your project details through our Contact Us form. We’ll schedule a walkthrough to review your goals and provide a clear estimate.'
    },
    {
      q: 'How long has Chavez Construction INC been operating?',
      a: 'Chavez Construction, Inc. was established in 2002 and holds a 5.0-star rating across 13 Google reviews.'
    }
  ]
};
