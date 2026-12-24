import type { Article } from '../types'

export const refiningArticles: Article[] = [
  {
    slug: 'how-modern-oil-refineries-operate',
    title: 'How Modern Oil Refineries Operate',
    metaTitle: 'How Modern Oil Refineries Operate | Refinery Operations Guide | CIVENA ENERGY',
    metaDescription:
      'Inside a modern oil refinery: how crude is scheduled, processed, blended and maintained, the role of control rooms and why reliability and energy efficiency drive performance.',
    category: 'Refining',
    primaryKeyword: 'how oil refineries operate',
    searchIntent: 'Informational — readers seeking an operational overview of modern refineries',
    keywords: ['how oil refineries operate', 'oil refinery operations', 'refinery process', 'refinery control room', 'modern oil refinery'],
    publishedAt: '2026-10-13T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    image: '/images/refinery-night.webp',
    imageAlt: 'Illuminated refinery towers and pipe racks at night',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'A modern refinery operates continuously, twenty-four hours a day, processing hundreds of thousands of barrels in some plants. Behind the steel towers is a tightly choreographed system of planning, process control, maintenance and logistics.',
      'This article explains how a refinery works as an operating business: what happens on a normal day, how crude and product flows are managed and why small operational decisions can have large financial consequences.',
    ],
    keyTakeaways: [
      'Refineries operate continuously and rely on integrated planning from crude purchase to product dispatch.',
      'Control rooms monitor thousands of process variables to keep units within safe operating envelopes.',
      'Turnarounds and maintenance are planned years in advance to balance reliability and cost.',
      'Energy efficiency and yield optimisation are ongoing sources of competitive advantage.',
    ],
    sections: [
      {
        id: 'from-crude-purchase-to-processing',
        heading: 'From crude purchase to processing',
        paragraphs: [
          'Operations begin with the crude slate. Planning teams select cargoes based on price, quality and the refinery’s configuration, then schedule tanker discharge and pipeline receipts. Tank farms hold crude in dedicated or shared tanks, where it is sampled and tested before release to the distillation units.',
          'The refinery then processes the crude through distillation, conversion and treating. Each unit has operating targets for throughput, temperature, pressure and product quality. Operators adjust conditions continuously to respond to crude changes, equipment constraints and market demand.',
        ],
      },
      {
        id: 'the-control-room',
        heading: 'Inside the control room',
        paragraphs: [
          'Modern refineries are controlled from central control rooms where operators monitor distributed control systems, alarms and process trends. Large displays show flows, temperatures and pressures across the plant, and cameras cover critical areas.',
          'Operators work with field technicians to manage startups, shutdowns and abnormal situations. Good control room practice means anticipating problems before they escalate, following safe operating limits and communicating clearly with maintenance and logistics teams.',
        ],
      },
      {
        id: 'maintenance-and-turnarounds',
        heading: 'Maintenance and turnarounds',
        paragraphs: [
          'Refinery equipment operates at high temperature and pressure, often with corrosive or flammable fluids. Inspection programmes, condition monitoring and preventive maintenance are essential to prevent leaks and unplanned outages.',
          'Periodically, units are shut down for planned turnarounds to inspect and replace equipment, clean catalysts and implement upgrades. Turnarounds are expensive and complex, requiring detailed planning for materials, contractors, permits and restarts. A well-executed turnaround can improve safety, reliability and capacity for years.',
        ],
      },
      {
        id: 'blending-and-dispatch',
        heading: 'Blending, storage and dispatch',
        paragraphs: [
          'Products from processing units are routed to intermediate tanks and blending systems. In-line blend headers combine components to precise specifications, while laboratory tests confirm properties before the batch is certified for sale.',
          'Finished products are stored in dedicated tanks and dispatched by pipeline, rail, truck or marine vessel. Scheduling teams coordinate with carriers and customers to avoid demurrage and maintain reliable supply. Inventory accuracy and quality assurance close the loop between refinery operations and the customer.',
        ],
      },
      {
        id: 'efficiency-and-safety',
        heading: 'Efficiency, safety and digital tools',
        paragraphs: [
          'Energy is one of the largest controllable costs in a refinery. Heat exchangers, fired heaters and steam systems are optimised continuously to reduce fuel use and emissions. Advanced process control and real-time optimisation tools help operators respond to changing prices and conditions.',
          'Safety underpins every operation. Permit-to-work systems, gas detection, emergency response exercises and a reporting culture protect people and assets. Reliability and safety are closely linked: well-maintained plants have fewer incidents and less unplanned downtime.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'International Energy Agency — Oil refining', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
      { label: 'American Petroleum Institute — Refinery operations and safety', href: 'https://www.api.org/' },
    ],
    related: ['the-complete-petroleum-refining-process', 'digital-transformation-in-oil-refineries', 'industrial-safety-in-petroleum-facilities'],
  },
  {
    slug: 'the-complete-petroleum-refining-process',
    title: 'The Complete Petroleum Refining Process',
    metaTitle: 'The Complete Petroleum Refining Process Explained | CIVENA ENERGY',
    metaDescription:
      'A step-by-step guide to petroleum refining: desalting, atmospheric distillation, vacuum distillation, reforming, cracking, hydrotreating, blending and sulphur recovery.',
    category: 'Refining',
    primaryKeyword: 'petroleum refining process',
    searchIntent: 'Informational — students, engineers and analysts seeking an end-to-end refining overview',
    keywords: ['petroleum refining process', 'crude oil refining steps', 'refinery units', 'oil refining process', 'refinery flow'],
    publishedAt: '2026-10-20T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    image: '/images/oil-refining.webp',
    imageAlt: 'Modern refinery processing units with fractionation columns and steel pipework',
    authors: ['CIVENA ENERGY Editorial'],
    featured: true,
    intro: [
      'Petroleum refining is the sequence of physical and chemical steps that turns crude oil into usable products. The classic description — “distil crude into fractions” — captures only the first stage of a much richer process.',
      'A modern refinery combines separation, conversion, treating and blending. Each step exists to increase the value of the barrel while meeting strict product specifications and environmental limits.',
    ],
    keyTakeaways: [
      'Refining begins with desalting and atmospheric distillation.',
      'Vacuum distillation recovers additional valuable streams from heavy residue.',
      'Reforming and cracking create high-octane fuels and upgrade heavy molecules.',
      'Hydrotreating and sulphur recovery ensure clean products and safe operations.',
    ],
    sections: [
      {
        id: 'preparation-and-distillation',
        heading: '1. Preparation and distillation',
        paragraphs: [
          'Crude arrives at the refinery gate and is stored in tanks where it may be blended and sampled. It is heated and washed with water in a desalter to remove salts and sediment that could corrode equipment. Demulsifiers help separate the water from the oil.',
          'The desalted crude is heated in a furnace and fed to the atmospheric distillation column. Lighter molecules rise and are drawn off as overhead products, naphtha, kerosene, diesel and gas oil. The heavy residue leaves from the bottom and is sent to vacuum distillation.',
        ],
      },
      {
        id: 'vacuum-distillation',
        heading: '2. Vacuum distillation',
        paragraphs: [
          'Under atmospheric pressure, heating residue further would cause it to crack thermally. A vacuum distillation unit lowers pressure so heavy gas oils can vaporise at lower temperatures. This recovers vacuum gas oil as feedstock for conversion units and leaves vacuum residue for further upgrading or asphalt production.',
        ],
      },
      {
        id: 'conversion-and-upgrading',
        heading: '3. Conversion and upgrading',
        paragraphs: [
          'Conversion units transform low-value heavy streams into valuable light products. Catalytic reforming converts low-octane naphtha into high-octane reformate and hydrogen. Fluid catalytic cracking and hydrocracking convert gas oils into gasoline, diesel and jet fuel components. Alkylation and isomerisation produce clean, high-octane blending stocks.',
          'Coking handles the very heaviest residues by thermally cracking them into lighter liquids and petroleum coke. Choosing between conversion technologies depends on crude slate, product demand and capital availability.',
        ],
        bullets: [
          'Catalytic reforming — generates high-octane aromatics and hydrogen.',
          'Fluid catalytic cracking — produces gasoline blendstock and light olefins.',
          'Hydrocracking — yields clean middle distillates and jet fuel.',
          'Coking — converts vacuum residue into liquids and coke.',
        ],
      },
      {
        id: 'treating-and-sulphur',
        heading: '4. Treating and sulphur recovery',
        paragraphs: [
          'Almost every product stream is treated to remove sulphur, nitrogen and other impurities. Hydrotreaters use hydrogen and catalysts to reduce sulphur to very low levels. Hydrogen sulphide from these processes is sent to a sulphur recovery unit, where the Claus process converts it into elemental sulphur.',
          'Product blending then combines treated streams with additives to meet specifications for octane, cetane, volatility, cold flow and stability. Quality laboratories certify each batch before release.',
        ],
      },
      {
        id: 'utilities-and-environment',
        heading: 'Utilities and environmental controls',
        paragraphs: [
          'Refineries generate their own steam, electricity and hydrogen, and treat wastewater and flue gases. Emissions monitoring, leak detection and maintenance programmes help reduce environmental impact and comply with permits.',
          'The integration of these systems is what makes a refinery more than the sum of its units. Heat recovery, hydrogen balancing and water reuse all improve efficiency and reduce operating costs.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'American Petroleum Institute — Refining standards and resources', href: 'https://www.api.org/' },
      { label: 'ASTM International — Petroleum standards', href: 'https://www.astm.org/' },
    ],
    related: ['atmospheric-and-vacuum-distillation-explained', 'fluid-catalytic-cracking-technology', 'how-modern-oil-refineries-operate'],
  },
  {
    slug: 'atmospheric-and-vacuum-distillation-explained',
    title: 'Atmospheric and Vacuum Distillation Explained',
    metaTitle: 'Atmospheric & Vacuum Distillation in Refineries Explained | CIVENA ENERGY',
    metaDescription:
      'How crude distillation columns work: atmospheric distillation, vacuum distillation, reflux, cut points and the role of separation in the refining process.',
    category: 'Refining',
    primaryKeyword: 'crude oil distillation',
    searchIntent: 'Informational — readers seeking a clear technical explanation of distillation',
    keywords: ['crude oil distillation', 'atmospheric distillation', 'vacuum distillation', 'distillation column', 'refinery distillation'],
    publishedAt: '2026-10-27T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    image: '/images/refining-distillation.webp',
    imageAlt: 'Tall refinery distillation columns and interconnecting catwalks at dusk',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Distillation is the heart of every refinery. It exploits differences in boiling points to separate crude oil into fractions that can be further processed or sold.',
      'The first separation happens at atmospheric pressure. The second happens under vacuum, allowing refiners to recover additional valuable material from the heavy residue without breaking molecules apart.',
    ],
    keyTakeaways: [
      'Distillation separates crude into fractions by boiling point rather than by chemical reaction.',
      'Atmospheric distillation handles the majority of crude and produces the main refinery feeds.',
      'Vacuum distillation recovers valuable gas oils from heavy residue.',
      'Column design, reflux and cut points determine separation quality and energy use.',
    ],
    sections: [
      {
        id: 'atmospheric-distillation',
        heading: 'Atmospheric distillation: the first cut',
        paragraphs: [
          'Crude oil is heated to roughly its boiling range in a fired heater and fed near the bottom of a tall distillation column. Inside the column, trays or packing bring rising vapour into contact with descending liquid. Lighter components rise, heavier components condense and descend.',
          'Side draws remove kerosene and diesel-range cuts at different heights, while the overhead stream yields light naphtha and light ends. The bottoms stream is atmospheric residue. The column is designed so that each cut meets a specified boiling range with minimal overlap.',
        ],
      },
      {
        id: 'why-vacuum',
        heading: 'Why vacuum distillation is needed',
        paragraphs: [
          'Atmospheric residue still contains valuable heavy gas oils, but heating it further at atmospheric pressure would cause thermal cracking and coke formation. Reducing the pressure inside a vacuum column lowers boiling points, allowing those gas oils to be recovered as vacuum gas oil.',
          'The vacuum gas oil becomes feedstock for catalytic cracking or hydrocracking. The remaining vacuum residue is sent to a coker, visbreaker, asphalt unit or fuel oil blending. This step is critical to the economics of processing heavy crude.',
        ],
      },
      {
        id: 'reflux-and-cut-points',
        heading: 'Reflux, cut points and column performance',
        paragraphs: [
          'Reflux is liquid returned to the top of the column to improve separation. More reflux yields sharper separation between fractions but consumes more energy. Operators balance quality requirements against energy costs.',
          'Cut points — the temperature boundaries between adjacent products — are adjusted to fit product demand. For example, a refinery may swing material between kerosene and diesel depending on seasonal demand and prices. Online analysers and laboratory tests help maintain quality.',
        ],
      },
      {
        id: 'energy-and-design',
        heading: 'Energy and design considerations',
        paragraphs: [
          'Crude distillation units are among the largest energy consumers in a refinery. Heat exchangers recover heat from hot product streams to preheat incoming crude, reducing furnace duty. Optimised column pressure, reflux and heat integration can cut fuel use significantly.',
          'Modern designs also include wash water systems, corrosion monitoring and advanced control. Because columns contain large inventories of hydrocarbon, safety instrumentation and relief systems are essential to protect equipment and personnel.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'American Petroleum Institute — Refining standards', href: 'https://www.api.org/' },
      { label: 'International Energy Agency — Oil refining efficiency', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
    ],
    related: ['the-complete-petroleum-refining-process', 'how-modern-oil-refineries-operate', 'fluid-catalytic-cracking-technology'],
  },
  {
    slug: 'fluid-catalytic-cracking-technology',
    title: 'Fluid Catalytic Cracking Technology',
    metaTitle: 'Fluid Catalytic Cracking (FCC) Technology Explained | CIVENA ENERGY',
    metaDescription:
      'How fluid catalytic cracking works: FCC feedstock, catalyst circulation, riser and regenerator, gasoline and propylene yields, and the role of FCC in refinery economics.',
    category: 'Refining',
    primaryKeyword: 'fluid catalytic cracking',
    searchIntent: 'Informational — engineers and students exploring refinery conversion technology',
    keywords: ['fluid catalytic cracking', 'FCC unit', 'catalytic cracking', 'refinery gasoline production', 'propylene production'],
    publishedAt: '2026-11-03T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    image: '/images/fcc-unit.webp',
    imageAlt: 'Fluid catalytic cracking unit with tall reactor and regenerator vessels at sunset',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Fluid catalytic cracking is one of the most important conversion processes in modern refining. It turns heavy gas oil into high-value gasoline blendstock and light olefins, adding substantial value to every barrel of crude.',
      'The technology is called “fluid” because the catalyst behaves like a circulating fluid. Understanding the FCC means understanding catalyst circulation, reaction control and the economics of gasoline and propylene production.',
    ],
    keyTakeaways: [
      'FCC converts vacuum gas oil into gasoline blendstock and light olefins.',
      'Catalyst circulates continuously between a reactor and a regenerator.',
      'FCC units are major sources of refinery propylene and high-octane gasoline components.',
      'Operation is tuned to balance gasoline yields, olefin production and product quality.',
    ],
    sections: [
      {
        id: 'how-fcc-works',
        heading: 'How the FCC process works',
        paragraphs: [
          'Vacuum gas oil is preheated and injected into a riser where it contacts hot zeolite catalyst. The mixture rises rapidly at high temperature, and catalytic cracking takes place within seconds. The catalyst is then separated from the vapour in cyclones.',
          'Cracked vapour goes to a fractionator where it is separated into gasoline-range hydrocarbons, light cycle oil, heavy cycle oil and fuel gas. The spent catalyst is regenerated by burning off the coke deposited on it, which heats the catalyst before it returns to the riser.',
        ],
      },
      {
        id: 'products-and-quality',
        heading: 'Products and quality considerations',
        paragraphs: [
          'FCC gasoline — often called cracked naphtha — has high octane but contains olefins and sulphur that must be controlled. Post-treatment units such as selective hydrogenation and hydrotreating reduce sulphur and stabilise the gasoline while preserving octane.',
          'Light olefins, especially propylene, are valuable petrochemical feedstocks. Refiners can operate FCC units in a high-severity mode to increase propylene yields when petrochemical margins are strong. Heavy cycle oil can be blended into fuel oil or reprocessed.',
        ],
      },
      {
        id: 'catalyst-and-emissions',
        heading: 'Catalyst and emissions',
        paragraphs: [
          'FCC catalysts are tailored for feedstock and product objectives: higher zeolite content increases activity and gasoline yield, while additives can reduce sulphur in gasoline, promote CO combustion in the regenerator or capture metals.',
          'The regenerator flue gas contains particulates and sulphur that must be controlled. Modern FCC units use cyclones, electrostatic precipitators, scrubbers and emissions monitoring to meet environmental limits. The regenerator also produces significant steam for refinery use.',
        ],
      },
      {
        id: 'economic-role',
        heading: 'The FCC in refinery economics',
        paragraphs: [
          'The FCC is often the single largest profit contributor in a refinery. Its ability to convert cheap heavy gas oil into gasoline and propylene allows refiners to capture a margin between crude and products.',
          'Because it sits at the centre of the refinery, optimisation of the FCC involves feedstock selection, catalyst choice, operating severity and product blending. Digital monitoring and advanced process control help operators keep the unit stable while pushing value.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'American Petroleum Institute — Downstream standards', href: 'https://www.api.org/' },
      { label: 'International Energy Agency — Refining technology', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
    ],
    related: ['hydrocracking-in-modern-refineries', 'the-complete-petroleum-refining-process', 'understanding-petroleum-product-specifications'],
  },
  {
    slug: 'hydrocracking-in-modern-refineries',
    title: 'Hydrocracking in Modern Refineries',
    metaTitle: 'Hydrocracking in Modern Refineries: Process & Value | CIVENA ENERGY',
    metaDescription:
      'How hydrocracking works: high-pressure hydrogen, catalysts, vacuum gas oil upgrading, jet fuel and diesel yields, and why hydrocrackers are central to modern refinery strategy.',
    category: 'Refining',
    primaryKeyword: 'hydrocracking',
    searchIntent: 'Informational — engineers and analysts exploring hydrocracking technology and its economics',
    keywords: ['hydrocracking', 'hydrocracker', 'hydrogen refining', 'vacuum gas oil upgrading', 'jet fuel production'],
    publishedAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    image: '/images/hydrocracking-unit.webp',
    imageAlt: 'High-pressure horizontal reactor vessels at a refinery hydrocracking unit at dusk',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Hydrocracking is a refinery process that uses hydrogen and catalyst at high pressure and temperature to convert heavy feedstocks into clean, high-value lighter products. It is central to producing low-sulphur diesel and jet fuel.',
      'While fluid catalytic cracking maximises gasoline and olefins, hydrocracking is typically oriented toward middle distillates. The two technologies complement each other in complex refineries.',
    ],
    keyTakeaways: [
      'Hydrocracking adds hydrogen to break heavy molecules and remove impurities.',
      'The process produces very clean diesel, jet fuel and naphtha from vacuum gas oil.',
      'Hydrogen supply and high-pressure equipment are major cost and safety considerations.',
      'Hydrocrackers enable refineries to process heavier crude while meeting tighter fuel standards.',
    ],
    sections: [
      {
        id: 'the-hydrocracking-reaction',
        heading: 'The hydrocracking reaction',
        paragraphs: [
          'Hydrocracking takes place over bifunctional catalysts that combine cracking and hydrogenation functions. Feedstock is mixed with recycled hydrogen, heated and passed through reactors at elevated pressure and temperature.',
          'The catalysts break large hydrocarbon molecules while adding hydrogen, which saturates olefins and removes sulphur and nitrogen as hydrogen sulphide and ammonia. Because hydrogen is present, the products are highly saturated and stable.',
        ],
      },
      {
        id: 'feedstocks-and-products',
        heading: 'Feedstocks and products',
        paragraphs: [
          'Hydrocracker feedstocks include vacuum gas oil, heavy coker gas oil and deasphalted oil. Product slate depends on catalyst and operating severity, but typically includes low-sulphur diesel, jet fuel, naphtha and liquefied petroleum gas.',
          'Because the process destroys aromatics and removes sulphur, hydrocracked products are ideal for blending into ultralow-sulphur fuels. Naphtha from the hydrocracker is an excellent feedstock for steam crackers, linking refining to petrochemicals.',
        ],
      },
      {
        id: 'hydrogen-and-safety',
        heading: 'Hydrogen and high-pressure safety',
        paragraphs: [
          'Hydrocracking consumes significant hydrogen, which is typically supplied by catalytic reformers, hydrogen plants or specialised units. Hydrogen management is a refinery-wide optimisation challenge: its cost and availability strongly influence hydrocracker economics.',
          'Reactors, exchangers and piping operate at high pressure and temperature, and hydrogen service requires careful material selection, inspection and leak management. Safety systems, emergency shutdown and operator training are essential.',
        ],
      },
      {
        id: 'role-in-modern-refining',
        heading: 'Role in modern refining strategy',
        paragraphs: [
          'Tighter fuel specifications have made hydrocracking more attractive because it produces clean fuels directly and can handle heavy, sour feedstocks. Refiners with hydrocrackers can buy cheaper crude and still meet stringent diesel and jet standards.',
          'Hydrocrackers also offer operational flexibility. By adjusting severity and catalyst, refiners can shift between diesel, jet and naphtha to respond to seasonal demand and market prices. This flexibility supports refinery margins in volatile markets.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'International Energy Agency — Oil refining', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
      { label: 'American Petroleum Institute — Refinery standards', href: 'https://www.api.org/' },
    ],
    related: ['fluid-catalytic-cracking-technology', 'sour-crude-oil-vs-sweet-crude-oil', 'the-complete-petroleum-refining-process'],
  },
]
