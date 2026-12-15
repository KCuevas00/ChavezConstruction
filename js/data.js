/**
 * ==========================================================================
 * CHAVEZ CONSTRUCTION INC — Central Site Data & Placeholder Configuration
 * ==========================================================================
 * Update business contact details, services, projects, team members, and
 * image paths here to reflect changes across all pages automatically.
 */

window.CHAVEZ_DATA = {
  business: {
    name: 'Chavez Construction Inc',
    shortName: 'Chavez Construction',
    tagline: 'General Contractor Commercial & Residential',
    phoneDisplay: '630.946.9022',
    phoneParens: '(630) 946-9022',
    phoneHref: 'tel:+16309469022',
    // Placeholder details — update with your final business email & street address
    email: 'info@chavezconstructioninc.com',
    emailHref: 'mailto:info@chavezconstructioninc.com',
    address: 'West Chicagoland & Aurora, IL (Placeholder Office Address)',
    regionLabel: 'West Chicagoland, IL',
    hours: 'Mon – Fri: 7:00 AM – 6:00 PM · Sat by Appointment',
    copyrightYear: new Date().getFullYear(),
    // Optional form endpoint (e.g., Formspree URL) — leave empty for client-side confirmation demo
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
        { label: 'Custom Home Construction', page: 'services/service.html?slug=custom-home-construction' },
        { label: 'Whole-Home Remodeling', page: 'services/service.html?slug=whole-home-remodeling' },
        { label: 'Kitchen Remodeling', page: 'services/service.html?slug=kitchen-remodeling' },
        { label: 'Bathroom Remodeling', page: 'services/service.html?slug=bathroom-remodeling' },
        { label: 'Home & Room Additions', page: 'services/service.html?slug=home-additions' },
        { label: 'Basement Finishing', page: 'services/service.html?slug=basement-remodeling' }
      ]
    },
    { label: 'Service Area', page: 'service-area.html', id: 'service-area' },
    { label: 'Why Us', page: 'why-us.html', id: 'why-us' },
    { label: 'Our Team', page: 'our-team.html', id: 'our-team' },
    { label: 'Portfolio', page: 'portfolio.html', id: 'portfolio' },
    { label: 'Careers', page: 'careers.html', id: 'careers' }
  ],

  services: [
    {
      slug: 'commercial-build-outs',
      title: 'Commercial Build-Outs',
      category: 'Commercial',
      shortDesc: 'Turnkey tenant improvements, offices, retail storefronts, and medical or hospitality spaces built to code and schedule.',
      heroImage: 'images/portfolio-commercial.jpg',
      introHeading: 'Precision Commercial General Contracting',
      introBody: 'Chavez Construction Inc delivers commercial interior build-outs, structural framing, MEP coordination, and custom architectural millwork across West Chicagoland. We partner with business owners, landlords, and architects to open spaces cleanly and on schedule.',
      highlights: [
        'Retail storefronts, corporate suites & restaurant interiors',
        'ADA compliance, commercial MEP & life-safety permitting',
        'Minimal disruption phasing for occupied commercial buildings',
        'Transparent cost control from pre-construction through certificate of occupancy'
      ]
    },
    {
      slug: 'whole-home-remodeling',
      title: 'Whole-Home Remodeling',
      category: 'Residential',
      shortDesc: 'Comprehensive structural and aesthetic transformations that modernize floor plans, mechanicals, and finishes under one roof.',
      heroImage: 'images/hero-kitchen.jpg',
      introHeading: 'Complete Architectural Home Transformations',
      introBody: 'Reimagining an entire residence requires tight coordination between structural engineering, layout flow, and finish carpentry. Our team manages every phase so older homes gain open-concept living and lasting craftsmanship.',
      highlights: [
        'Load-bearing wall removals & structural steel beams',
        'Coordinated electrical, plumbing & HVAC modernization',
        'Custom cabinetry, wide-plank hardwood & architectural trim',
        'Single dedicated project manager from demo to final walkthrough'
      ]
    },
    {
      slug: 'custom-home-construction',
      title: 'Custom Home Construction',
      category: 'Residential',
      shortDesc: 'Ground-up new residential builds engineered for structural integrity, energy efficiency, and tailored everyday living.',
      heroImage: 'images/featured-development.jpg',
      introHeading: 'Ground-Up Custom Homes Built Around You',
      introBody: 'From lot evaluation and site excavation to framing, exterior cladding, and custom interior millwork, Chavez Construction Inc brings commercial-grade discipline to every custom home build.',
      highlights: [
        'Site preparation, foundation excavation & concrete flatwork',
        'Precision framing, roofing & high-efficiency envelope systems',
        'Architectural window packages, masonry & siding craftsmanship',
        'Milestone schedule tracking and transparent budget reporting'
      ]
    },
    {
      slug: 'kitchen-remodeling',
      title: 'Kitchen Remodeling',
      category: 'Residential',
      shortDesc: 'Custom cabinetry, waterfall stone islands, architectural lighting, and thoughtful workflows built for the heart of the home.',
      heroImage: 'images/service-design.jpg',
      introHeading: 'Functional Luxury for the Modern Kitchen',
      introBody: 'Whether opening sightlines into adjacent dining spaces or crafting a chef-ready custom island, we pair thoughtful space planning with durable stone, tile, and hardwood execution.',
      highlights: [
        'Custom & semi-custom inset/overlay cabinetry installation',
        'Quartz, marble & quartzite slab fabrication and waterfall edges',
        'Appliance integration, range hoods & layered task lighting',
        'Refinished or new wide-plank oak hardwood flooring'
      ]
    },
    {
      slug: 'bathroom-remodeling',
      title: 'Bathroom Remodeling',
      category: 'Residential',
      shortDesc: 'Spa-caliber primary suites, curbless walk-in showers, custom floating vanities, and waterproof tile installations.',
      heroImage: 'images/portfolio-bathroom.jpg',
      introHeading: 'Crafted Primary Baths & Guest Suites',
      introBody: 'Proper waterproofing, ventilation, and precision tile setting define bathrooms that stay spotless for decades. We build serene primary retreats and functional family bathrooms with crisp attention to detail.',
      highlights: [
        'Curbless wet rooms & custom frameless glass enclosures',
        'Schluter/membrane waterproofing & heated tile floors',
        'Custom white oak double vanities & recessed niche lighting',
        'Freestanding soaking tubs & concealed-valve plumbing fixtures'
      ]
    },
    {
      slug: 'home-additions',
      title: 'Home & Room Additions',
      category: 'Residential',
      shortDesc: 'Seamless first- and second-story additions that match existing rooflines, foundations, and architectural proportions.',
      heroImage: 'images/service-live.jpg',
      introHeading: 'Expand Square Footage Without Leaving Your Neighborhood',
      introBody: 'Adding a vaulted family room, expanded kitchen wing, or full second story requires careful structural tie-ins and exterior matching so the new footprint feels original to the home.',
      highlights: [
        'Full foundation footings, frost walls & slab extensions',
        'Architectural roofline integration & matching exterior siding/brick',
        'First-floor family rooms, dining wings & bump-outs',
        'Dedicated municipal permitting & structural inspection management'
      ]
    },
    {
      slug: 'basement-remodeling',
      title: 'Basement Finishing',
      category: 'Residential',
      shortDesc: 'Lower-level entertainment spaces, custom wet bars, home theaters, guest suites, and moisture-protected framing.',
      heroImage: 'images/portfolio-basement.jpg',
      introHeading: 'Turn Unused Lower Levels Into Living Space',
      introBody: 'We convert unfinished basements into warm, light-filled lower levels complete with custom bars, acoustic ceilings, egress guest bedrooms, and lower-level bathrooms.',
      highlights: [
        'Moisture barriers, insulated subfloors & egress window wells',
        'Custom wet bars, beverage centers & built-in media walls',
        'Lower-level full baths & guest bedroom suites',
        'Recessed lighting, soffit concealment & LVP or carpet finishes'
      ]
    },
    {
      slug: 'commercial-renovations',
      title: 'Commercial Renovations',
      category: 'Commercial',
      shortDesc: 'Facade upgrades, lobby modernizations, ADA restrooms, and structural exterior repairs for active properties.',
      heroImage: 'images/process-design.jpg',
      introHeading: 'Reinvesting in Commercial Property Value',
      introBody: 'From modernizing corporate lobbies and breakrooms to exterior cladding upgrades, Chavez Construction Inc executes commercial remodels cleanly with tight dust and noise containment.',
      highlights: [
        'Lobby receptions, conference rooms & collaborative workspaces',
        'Restroom group rebuilds & breakroom millwork packages',
        'Acoustic slat ceilings, glass partitions & commercial flooring',
        'Off-hours scheduling options to keep business operations running'
      ]
    },
    {
      slug: 'second-story-additions',
      title: 'Second-Story Additions',
      category: 'Residential',
      shortDesc: 'Vertical home expansions adding bedrooms, primary suites, and laundry rooms while preserving lot space.',
      heroImage: 'images/portfolio-exterior.jpg',
      introHeading: 'Build Upward with Structural Confidence',
      introBody: 'When lot lines restrict outward expansion, a second-story addition unlocks significant living space. Our engineers verify footing and bearing capacity before precision framing begins.',
      highlights: [
        'Structural load evaluation & foundation reinforcement',
        'New staircase framing & natural flow into upper hallways',
        'Weather-tight roof staging to protect existing lower interiors',
        'Harmonized window patterns, dormers & exterior trim'
      ]
    },
    {
      slug: 'three-season-rooms',
      title: 'Three-Season & Sunrooms',
      category: 'Residential',
      shortDesc: 'Timber-framed porches, screened pavilions, and glass-enclosed sunrooms built for three- and four-season comfort.',
      heroImage: 'images/banner-porch.jpg',
      introHeading: 'Indoor-Outdoor Architectural Pavilions',
      introBody: 'Enjoy West Chicagoland seasons from a custom covered porch or sunlit glass room featuring vaulted cedar ceilings, integrated heaters, stone hearths, and durable composite decking.',
      highlights: [
        'Vaulted cedar ceilings, skylights & architectural beams',
        'Screened enclosures, retractable screens & four-season glazing',
        'Custom composite decking, masonry columns & railings',
        'Outdoor fireplaces, ceiling fans & soffit lighting'
      ]
    },
    {
      slug: 'primary-suite-remodeling',
      title: 'Primary Suite Remodeling',
      category: 'Residential',
      shortDesc: 'Private bedroom retreats, custom walk-in closets, architectural trim, and connected spa bathrooms.',
      heroImage: 'images/service-live.jpg',
      introHeading: 'Thoughtful Sanctuary Design',
      introBody: 'We reconfigure cramped primary layouts into serene suites combining acoustic privacy, tailored wardrobe built-ins, and effortless flow into the primary bath.',
      highlights: [
        'Walk-in custom closet millwork & dressing islands',
        'Tray or vaulted ceilings with cove and sconce lighting',
        'Sound-insulated interior walls & solid-core doors',
        'Seamless connection to renovated primary bathrooms'
      ]
    },
    {
      slug: 'mudroom-laundry-remodeling',
      title: 'Mudroom & Laundry Rooms',
      category: 'Residential',
      shortDesc: 'Hardworking entryways with custom locker cubbies, stone benches, utility sinks, and durable tile floors.',
      heroImage: 'images/service-design.jpg',
      introHeading: 'Organized Everyday Entryways',
      introBody: 'A well-built mudroom and laundry zone keeps daily clutter out of sight with durable porcelain tile, custom bench lockers, quartz folding counters, and dedicated storage.',
      highlights: [
        'Custom floor-to-ceiling locker cubbies & coat storage',
        'Stacked or side-by-side laundry cabinetry & utility sinks',
        'Scratch- and water-resistant herringbone porcelain tile',
        'Pet-wash stations & concealed charging drawers'
      ]
    },
    {
      slug: 'sitework-structural-framing',
      title: 'Framing & Structural Carpentry',
      category: 'Commercial & Residential',
      shortDesc: 'Heavy timber, steel-beam, and multi-unit structural framing executed with plumb accuracy and clean job sites.',
      heroImage: 'images/service-build.jpg',
      introHeading: 'The Structural Backbone of Every Build',
      introBody: 'Great finishes depend on dead-level framing underneath. Chavez Construction Inc handles structural rough carpentry, engineered LVL/steel beams, subfloors, and roof trusses for builders and property owners.',
      highlights: [
        'Custom residential framing & commercial wood/metal stud packages',
        'LVL, glulam & structural steel beam installations',
        'Roof trusses, dormer framing & structural sheathing',
        'Strict adherence to architectural blueprints & tolerances'
      ]
    },
    {
      slug: 'garage-additions',
      title: 'Garage & Workshop Additions',
      category: 'Residential',
      shortDesc: 'Attached and detached multi-bay garages, carriage houses, and conditioned workshop spaces.',
      heroImage: 'images/portfolio-exterior.jpg',
      introHeading: 'Tailored Storage, Vehicles & Bonus Space',
      introBody: 'Whether adding an oversized two-car garage or a heated workshop with overhead storage loft, we match existing architecture while upgrading power, lighting, and epoxy flooring.',
      highlights: [
        'Reinforced concrete slabs, aprons & curb cuts',
        'Insulated carriage-style overhead doors & smart openers',
        '240V EV charger rough-ins & radiant garage heating',
        'Optional finished second-level studio or bonus room above'
      ]
    },
    {
      slug: 'exterior-facades-siding',
      title: 'Exterior Renovations & Siding',
      category: 'Commercial & Residential',
      shortDesc: 'Architectural fiber cement siding, standing-seam metal accents, masonry stone, windows, and entry porticos.',
      heroImage: 'images/featured-development.jpg',
      introHeading: 'Curb Appeal Built to Weather Illinois Seasons',
      introBody: 'Protect and modernize residential homes or commercial facades with architectural cladding, high-efficiency black-trimmed windows, covered entry porticos, and stone wainscot.',
      highlights: [
        'James Hardie fiber cement lap & board-and-batten siding',
        'Standing-seam metal porch roofs & custom portico framing',
        'Natural & manufactured stone veneer masonry details',
        'High-efficiency window & architectural entry door replacements'
      ]
    }
  ],

  serviceAreas: [
    { slug: 'aurora-il', city: 'Aurora', state: 'IL', region: 'Fox Valley Hub', featured: true, desc: 'Commercial build-outs, whole-home remodels, and custom residential construction across East and West Aurora.' },
    { slug: 'naperville-il', city: 'Naperville', state: 'IL', region: 'DuPage & Will County', featured: true, desc: 'Full-service residential remodeling, custom additions, and downtown commercial tenant improvements in Naperville.' },
    { slug: 'wheaton-il', city: 'Wheaton', state: 'IL', region: 'Central DuPage', featured: true, desc: 'Historic home additions, custom kitchens, primary suites, and local commercial renovations in Wheaton.' },
    { slug: 'downers-grove-il', city: 'Downers Grove', state: 'IL', region: 'East-West Corridor', featured: true, desc: 'Second-story additions, custom homes, and commercial office remodeling throughout Downers Grove.' },
    { slug: 'plainfield-il', city: 'Plainfield', state: 'IL', region: 'Will & Kendall County', featured: true, desc: 'Basement finishing, three-season pavilions, and commercial retail build-outs in Plainfield.' },
    { slug: 'bolingbrook-il', city: 'Bolingbrook', state: 'IL', region: 'I-55 Corridor', featured: true, desc: 'Commercial office/warehouse build-outs and residential kitchen and bath remodeling in Bolingbrook.' },
    { slug: 'batavia-il', city: 'Batavia', state: 'IL', region: 'Fox Valley', featured: false, desc: 'Custom remodeling, porches, and downtown commercial renovations in Batavia.' },
    { slug: 'geneva-il', city: 'Geneva', state: 'IL', region: 'Fox Valley', featured: false, desc: 'Historic residential preservation, additions, and boutique commercial spaces in Geneva.' },
    { slug: 'st-charles-il', city: 'St. Charles', state: 'IL', region: 'Fox Valley', featured: false, desc: 'Custom builds, kitchen remodels, and commercial tenant build-outs in St. Charles.' },
    { slug: 'oswego-il', city: 'Oswego', state: 'IL', region: 'Kendall County', featured: false, desc: 'Finished basements, home additions, and commercial construction in Oswego.' },
    { slug: 'montgomery-il', city: 'Montgomery', state: 'IL', region: 'Fox Valley', featured: false, desc: 'Residential remodeling and commercial contracting services in Montgomery.' },
    { slug: 'lisle-il', city: 'Lisle', state: 'IL', region: 'DuPage County', featured: false, desc: 'Corporate office interiors and custom home renovations in Lisle.' },
    { slug: 'glen-ellyn-il', city: 'Glen Ellyn', state: 'IL', region: 'DuPage County', featured: false, desc: 'Whole-home transformations, mudrooms, and architectural additions in Glen Ellyn.' },
    { slug: 'lombard-il', city: 'Lombard', state: 'IL', region: 'DuPage County', featured: false, desc: 'Commercial tenant renovations and residential remodeling in Lombard.' },
    { slug: 'oak-brook-il', city: 'Oak Brook', state: 'IL', region: 'DuPage County', featured: false, desc: 'Executive commercial build-outs and luxury residential renovations in Oak Brook.' },
    { slug: 'elmhurst-il', city: 'Elmhurst', state: 'IL', region: 'DuPage County', featured: false, desc: 'Custom new construction, kitchens, and second-story additions in Elmhurst.' },
    { slug: 'westmont-il', city: 'Westmont', state: 'IL', region: 'DuPage County', featured: false, desc: 'Commercial interiors and tailored residential upgrades in Westmont.' },
    { slug: 'joliet-il', city: 'Joliet', state: 'IL', region: 'Will County', featured: false, desc: 'Commercial general contracting, structural renovations, and residential builds in Joliet.' }
  ],

  projects: [
    {
      slug: 'oakridge-commercial-suite',
      title: 'Oakridge Commercial Suite',
      category: 'Commercial Build-Outs',
      year: '2026',
      location: 'Naperville, IL (Placeholder)',
      image: 'images/portfolio-commercial.jpg',
      summary: 'A 6,400 sq. ft. commercial office and client showroom build-out featuring white oak slat ceilings, glass conference enclosures, and polished concrete floors.',
      description: 'Chavez Construction Inc served as general contractor for this turnkey corporate headquarters and architectural showroom. Scope included steel-stud partitioning, acoustic oak baffle ceilings, integrated linear LED lighting, custom reception millwork, and full commercial HVAC/electrical distribution.',
      gallery: [
        'images/portfolio-commercial.jpg',
        'images/process-design.jpg',
        'images/service-build.jpg',
        'images/process-discovery.jpg'
      ]
    },
    {
      slug: 'fox-valley-modern-kitchen',
      title: 'Fox Valley Chef’s Kitchen',
      category: 'Kitchens & First Floor',
      year: '2025',
      location: 'Aurora, IL (Placeholder)',
      image: 'images/hero-kitchen.jpg',
      summary: 'Structural wall removal and complete first-floor culinary remodel centered around a double-sided white oak waterfall marble island.',
      description: 'By replacing a load-bearing partition with a recessed steel beam, we opened the kitchen seamlessly to the dining and family spaces. Custom inset cabinetry, plaster range hood, brass glass pendants, and wide-plank white oak flooring anchor this bright everyday gathering hub.',
      gallery: [
        'images/hero-kitchen.jpg',
        'images/service-design.jpg',
        'images/testimonial-dining.jpg',
        'images/service-build.jpg'
      ]
    },
    {
      slug: 'willow-creek-exterior-addition',
      title: 'Willow Creek Home & Addition',
      category: 'Additions & Exteriors',
      year: '2025',
      location: 'Wheaton, IL (Placeholder)',
      image: 'images/portfolio-exterior.jpg',
      summary: 'Full exterior re-cladding, gabled dormer second-story expansion, and standing-seam metal porch portico on a classic suburban lot.',
      description: 'This comprehensive transformation refreshed curb appeal from foundation to roofline while adding a vaulted living wing and second-story bedroom suite. Crisp white lap siding pairs with black window frames and natural timber porch accents.',
      gallery: [
        'images/portfolio-exterior.jpg',
        'images/featured-development.jpg',
        'images/banner-porch.jpg',
        'images/service-live.jpg'
      ]
    },
    {
      slug: 'meadowbrook-primary-bath',
      title: 'Meadowbrook Primary Bath',
      category: 'Bathrooms',
      year: '2025',
      location: 'Downers Grove, IL (Placeholder)',
      image: 'images/portfolio-bathroom.jpg',
      summary: 'Serene primary suite bathroom featuring a fluted white oak double vanity, heated quartz flooring, and curbless zellige walk-in shower.',
      description: 'Reconfiguring an outdated corner tub footprint unlocked generous space for a double frameless glass shower and custom fluted oak vanity with brushed brass mirrors and wall-mounted sconces.',
      gallery: [
        'images/portfolio-bathroom.jpg',
        'images/service-design.jpg',
        'images/hero-kitchen.jpg'
      ]
    },
    {
      slug: 'prairie-point-lower-level',
      title: 'Prairie Point Wet Bar & Lounge',
      category: 'Basements',
      year: '2024',
      location: 'Plainfield, IL (Placeholder)',
      image: 'images/portfolio-basement.jpg',
      summary: 'Custom lower-level entertaining retreat complete with navy and white oak wet bar, waterfall island, and built-in media lounge.',
      description: 'Designed for effortless hosting, this 1,600 sq. ft. basement finish incorporates concealed steel column soffits, full custom bar cabinetry with integrated beverage coolers, warm ambient lighting, and a dedicated guest bath.',
      gallery: [
        'images/portfolio-basement.jpg',
        'images/portfolio-bathroom.jpg',
        'images/process-design.jpg'
      ]
    },
    {
      slug: 'cedar-grove-vaulted-addition',
      title: 'Cedar Grove Vaulted Pavilion',
      category: 'Additions & Exteriors',
      year: '2024',
      location: 'Geneva, IL (Placeholder)',
      image: 'images/service-live.jpg',
      summary: 'Four-season family room addition with tongue-and-groove cedar vaulted ceiling, architectural skylight, and floor-to-ceiling black windows.',
      description: 'Built on full frost-wall footings off the rear kitchen wing, this light-filled addition pairs natural cedar ceiling warmth with expansive backyard sightlines and seamless radiant floor heating.',
      gallery: [
        'images/service-live.jpg',
        'images/banner-porch.jpg',
        'images/testimonial-dining.jpg'
      ]
    },
    {
      slug: 'washington-st-townhome-row',
      title: 'Washington St. Row Residences',
      category: 'Commercial Build-Outs',
      year: '2025',
      location: 'Naperville, IL (Placeholder)',
      image: 'images/featured-development.jpg',
      summary: 'Multi-unit residential construction featuring stone bases, board-and-batten facades, metal porch awnings, and private two-car garages.',
      description: 'Chavez Construction Inc oversaw structural framing, exterior envelope systems, masonry detailing, and finish coordination across this multi-unit residential streetscape development.',
      gallery: [
        'images/featured-development.jpg',
        'images/portfolio-exterior.jpg',
        'images/service-build.jpg'
      ]
    },
    {
      slug: 'westfield-arched-first-floor',
      title: 'Westfield Arched First Floor',
      category: 'Kitchens & First Floor',
      year: '2024',
      location: 'Glen Ellyn, IL (Placeholder)',
      image: 'images/service-design.jpg',
      summary: 'Fluted white oak kitchen and arched drywall transition leading into a reimagined formal dining room and pantry.',
      description: 'Thoughtful architectural details elevate everyday circulation throughout the main level, uniting custom arched portals, honed marble countertops, and steel-framed dining transoms.',
      gallery: [
        'images/service-design.jpg',
        'images/testimonial-dining.jpg',
        'images/hero-kitchen.jpg'
      ]
    },
    {
      slug: 'timberline-covered-porch',
      title: 'Timberline Outdoor Living Porch',
      category: 'Additions & Exteriors',
      year: '2023',
      location: 'St. Charles, IL (Placeholder)',
      image: 'images/banner-porch.jpg',
      summary: 'Expansive covered timber patio addition with white architectural columns, recessed lighting, outdoor lounge, and composite decking.',
      description: 'Engineered for year-round entertaining, this outdoor pavilion extends living space into a manicured backyard with weather-resistant framing, integrated audio/lighting, and classic architectural trim.',
      gallery: [
        'images/banner-porch.jpg',
        'images/service-live.jpg',
        'images/portfolio-exterior.jpg'
      ]
    },
    {
      slug: 'oak-brook-studio-buildout',
      title: 'Oak Brook Design Studio',
      category: 'Commercial Build-Outs',
      year: '2024',
      location: 'Oak Brook, IL (Placeholder)',
      image: 'images/process-design.jpg',
      summary: 'Executive conference suite and client selection center with custom walnut/oak sample displays, architectural lighting, and acoustic glass.',
      description: 'A refined commercial interior built to welcome enterprise clients, featuring custom millwork shelving, integrated AV walls, and crisp architectural trim carpentry.',
      gallery: [
        'images/process-design.jpg',
        'images/portfolio-commercial.jpg',
        'images/process-discovery.jpg'
      ]
    }
  ],

  team: [
    { name: 'Placeholder Name', role: 'President & General Contractor', skin: '#d8a484', hair: '#1d222e', shirt: '#06132e', style: 'short' },
    { name: 'Placeholder Name', role: 'Director of Commercial Operations', skin: '#e8baa0', hair: '#2c221e', shirt: '#26780e', style: 'parted' },
    { name: 'Placeholder Name', role: 'Lead Residential Project Manager', skin: '#c98e6b', hair: '#191c24', shirt: '#1a365d', style: 'long' },
    { name: 'Placeholder Name', role: 'Pre-Construction & Estimating', skin: '#f0c7b0', hair: '#5a3d2b', shirt: '#195408', style: 'short' },
    { name: 'Placeholder Name', role: 'Senior Architectural Designer', skin: '#e4b396', hair: '#241c18', shirt: '#06132e', style: 'bob' },
    { name: 'Placeholder Name', role: 'Field Superintendent', skin: '#b97e5b', hair: '#18181b', shirt: '#26780e', style: 'short' },
    { name: 'Placeholder Name', role: 'Finish Carpentry Lead', skin: '#edd0bc', hair: '#3b2c22', shirt: '#1e3a5f', style: 'parted' },
    { name: 'Placeholder Name', role: 'Client Experience Coordinator', skin: '#d9a180', hair: '#1f1916', shirt: '#26780e', style: 'long' }
  ],

  testimonials: [
    {
      quote: '“Chavez Construction Inc transformed our first floor and commercial storefront on separate projects this year. Their crew kept every schedule promise, communicated daily, and delivered millwork and finishes beyond what we pictured.”',
      author: 'Placeholder Client — Mark & Elena R.',
      role: 'Whole-Home Remodel & Commercial Suite · West Chicagoland',
      image: 'images/testimonial-dining.jpg'
    },
    {
      quote: '“Opening our new office and showroom felt overwhelming until Chavez Construction stepped in. They coordinated inspections, framing, glass partitions, and lighting seamlessly so we opened on budget without a single surprise.”',
      author: 'Placeholder Client — David T.',
      role: 'Commercial Build-Out · Naperville, IL',
      image: 'images/portfolio-commercial.jpg'
    },
    {
      quote: '“From architectural planning through the final walkthrough on our kitchen and primary bath, the craftsmanship and cleanliness of their crew stood out every single day. Truly a contractor you can trust.”',
      author: 'Placeholder Client — Laura & John M.',
      role: 'Kitchen & Primary Bath Remodel · Aurora, IL',
      image: 'images/hero-kitchen.jpg'
    }
  ],

  faqs: [
    {
      q: 'What residential and commercial services does Chavez Construction Inc offer?',
      a: 'We are a full-service General Contractor handling both Commercial & Residential construction—including commercial tenant build-outs, office/retail renovations, whole-home remodeling, custom homes, kitchens, bathrooms, basements, and structural room additions.'
    },
    {
      q: 'Do you handle design, permitting, and construction together?',
      a: 'Yes. We coordinate architectural plans, structural engineering, municipal permitting, trade scheduling, and final inspections under one unified process so your project moves smoothly from concept to completion.'
    },
    {
      q: 'How do I get started with an estimate?',
      a: 'Click Contact Us or call us directly at (630) 946-9022. We will schedule an initial discovery call and on-site walkthrough to discuss your goals, timeline, and budget range before preparing a clear scope proposal.'
    },
    {
      q: 'How long does a typical commercial build-out or residential remodel take?',
      a: 'Most single-room bathroom or basement finishes run 5–10 weeks, kitchen & first-floor remodels typically range 8–14 weeks, and commercial tenant build-outs or structural home additions vary from 10–24 weeks depending on permitting and scope.'
    },
    {
      q: 'Can we stay open or live in our home during construction?',
      a: 'In most cases, yes. We isolate active work zones with dust barriers, negative air filtration, and clean daily site protocols—and for commercial clients we can schedule disruptive work during off-hours.'
    },
    {
      q: 'What areas across Chicagoland do you serve?',
      a: 'Based in the 630 area code region, we serve Aurora, Naperville, Wheaton, Downers Grove, Plainfield, Bolingbrook, Batavia, Geneva, St. Charles, Glen Ellyn, Oak Brook, and surrounding West Chicagoland communities.'
    },
    {
      q: 'Are you licensed, bonded, and insured for commercial and residential work?',
      a: 'Yes. Chavez Construction Inc maintains comprehensive general liability, workers’ compensation coverage, and municipal contractor registrations required for both residential and commercial general contracting projects.'
    }
  ]
};
