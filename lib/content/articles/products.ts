import type { Article } from '../types'

export const productArticles: Article[] = [
  {
    slug: 'understanding-petroleum-product-specifications',
    title: 'Understanding Petroleum Product Specifications',
    metaTitle: 'Petroleum Product Specifications Explained: Octane, Cetane, Sulphur | CIVENA ENERGY',
    metaDescription:
      'A practical guide to petroleum product specifications: octane number, cetane number, sulphur limits, flash point, cold flow, viscosity and how fuel standards protect engines.',
    category: 'Products',
    primaryKeyword: 'petroleum product specifications',
    searchIntent: 'Informational — commercial readers, students and technicians learning fuel quality parameters',
    keywords: ['petroleum product specifications', 'fuel quality standards', 'octane number', 'cetane number', 'diesel specifications'],
    publishedAt: '2026-11-17T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
    image: '/images/petroleum-products.webp',
    imageAlt: 'Refined petroleum products terminal with storage tanks and loading gantry at blue hour',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Every petroleum product is sold against a specification: a defined set of properties that the fuel must meet to perform safely and cleanly in its intended application. Specifications protect engines, protect the environment and make trade possible.',
      'Understanding the most important parameters — octane, cetane, sulphur, volatility, flash point and cold flow — gives readers a practical vocabulary for interpreting fuel news, refinery economics and trade contracts.',
    ],
    keyTakeaways: [
      'Product specifications define the properties a fuel must meet for performance, safety and emissions.',
      'Octane and cetane describe combustion quality for gasoline and diesel respectively.',
      'Sulphur limits drive significant refinery investment and shape global crude values.',
      'Cold-flow and volatility limits adapt fuels to climate and seasonal conditions.',
    ],
    sections: [
      {
        id: 'gasoline-specifications',
        heading: 'Gasoline: octane, volatility and composition',
        paragraphs: [
          'The octane number measures a gasoline’s resistance to engine knock. Higher octane allows engines to run at higher compression or boost without premature combustion. Refiners achieve octane through reformate, alkylate, isomerate and oxygenates, while controlling olefins and aromatics.',
          'Volatility — the tendency of gasoline to evaporate — is tuned for climate. Reid vapour pressure and distillation temperature limits ensure easy cold starts without causing vapour lock or excessive evaporative emissions. Composition limits on benzene and total aromatics address air quality and health concerns.',
        ],
      },
      {
        id: 'diesel-specifications',
        heading: 'Diesel: cetane, sulphur and cold flow',
        paragraphs: [
          'The cetane number describes the ignition quality of diesel: higher cetane means quicker ignition and smoother combustion. Cetane improvers can be used when refinery streams are low. Density and distillation limits affect power output and combustion behaviour.',
          'Cold-flow properties, including cloud point and cold filter plugging point, determine the lowest temperature at which diesel can be used without wax crystals blocking filters. Refiners adjust the cut point and add flow improvers to meet winter specifications in cold markets.',
        ],
      },
      {
        id: 'jet-and-marine-fuels',
        heading: 'Jet fuel and marine fuels',
        paragraphs: [
          'Aviation turbine fuel requires extremely stable properties. Freezing point limits ensure fuel stays fluid at high altitude, while flash point, smoke point, acidity and thermal stability protect aircraft fuel systems and engines. Contamination by water, particles or incorrect fuel grades is strictly controlled.',
          'Marine fuels have historically been described by viscosity grade, with sulphur limits set by the International Maritime Organization. The shift to very low sulphur fuel oil, and the rise of alternative marine fuels in some regions, has created new blending and quality challenges.',
        ],
      },
      {
        id: 'parameters-at-a-glance',
        heading: 'Key parameters at a glance',
        table: {
          caption: 'Common petroleum product parameters',
          headers: ['Parameter', 'Mainly applies to', 'What it controls'],
          rows: [
            ['Octane number', 'Gasoline', 'Knock resistance and engine efficiency'],
            ['Cetane number', 'Diesel', 'Ignition quality and smooth combustion'],
            ['Sulphur content', 'All transport fuels', 'Emissions, catalyst protection and air quality'],
            ['Flash point', 'Diesel, jet, solvents', 'Safe handling and transport classification'],
            ['Cold filter plugging point', 'Diesel', 'Usability in low temperatures'],
            ['Reid vapour pressure', 'Gasoline', 'Evaporation, cold start and vapour loss'],
          ],
        },
      },
      {
        id: 'testing-and-trade',
        heading: 'Testing, certification and trade',
        paragraphs: [
          'Fuel quality is verified through standardised laboratory tests defined by organisations such as ASTM International and national regulators. Independent inspectors sample cargoes at load and discharge ports and issue certificates of analysis that accompany the bill of lading.',
          'In trade, specifications are contractual. A cargo that falls outside agreed limits may be rejected, renegotiated or blended. For this reason, refiners and traders invest in robust quality assurance, custody transfer measurement and careful tank management.',
        ],
      },
    ],
    references: [
      { label: 'ASTM International — Petroleum product and lubricant standards', href: 'https://www.astm.org/' },
      { label: 'U.S. Energy Information Administration — Petroleum products explained', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/' },
      { label: 'International Maritime Organization — Marine fuel regulations', href: 'https://www.imo.org/' },
    ],
    related: ['diesel-gasoline-and-jet-fuel-production', 'sour-crude-oil-vs-sweet-crude-oil', 'the-complete-petroleum-refining-process'],
  },
  {
    slug: 'diesel-gasoline-and-jet-fuel-production',
    title: 'Diesel, Gasoline, and Jet Fuel Production',
    metaTitle: 'How Diesel, Gasoline and Jet Fuel Are Produced | CIVENA ENERGY',
    metaDescription:
      'How refineries produce diesel, gasoline and jet fuel: distillation cuts, cracking, reforming, hydrotreating, blending and the push toward cleaner transport fuels.',
    category: 'Products',
    primaryKeyword: 'diesel gasoline and jet fuel production',
    searchIntent: 'Informational — readers wanting to understand how major transport fuels are made',
    keywords: ['diesel production', 'gasoline production', 'jet fuel production', 'transport fuels', 'refined products'],
    publishedAt: '2026-11-24T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
    image: '/images/aviation-fuel.webp',
    imageAlt: 'Fuel hydrant truck refuelling a wide-body aircraft on an airport apron at dusk',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Diesel, gasoline and jet fuel are the three transport fuels that shape refinery economics. Each comes from specific boiling-range fractions and requires a different combination of conversion, treating and blending.',
      'This article follows each fuel from its raw refinery streams to the finished product, highlighting the processes that determine quality and the trends reshaping demand.',
    ],
    keyTakeaways: [
      'Gasoline relies on high-octane blending components from reforming, cracking, alkylation and isomerisation.',
      'Diesel and jet fuel depend on middle-distillate streams and deep hydrotreating.',
      'Product blending balances specification, cost and supply availability.',
      'Refiners shift yields between fuels as demand patterns change.',
    ],
    sections: [
      {
        id: 'gasoline',
        heading: 'Gasoline production',
        paragraphs: [
          'Gasoline is a blend. Straight-run naphtha has modest octane and needs upgrading. Catalytic reforming converts naphtha into high-octane reformate and hydrogen; fluid catalytic cracking produces high-octane cracked gasoline; alkylation and isomerisation supply clean, low-sulphur octane components.',
          'The blend is then treated to control sulphur and adjusted for volatility. Refiners aim for the cheapest combination of components that meets the local octane grade and environmental limits. Seasonal changes in vapour pressure requirements mean the blend changes between winter and summer.',
        ],
      },
      {
        id: 'diesel',
        heading: 'Diesel production',
        paragraphs: [
          'Diesel comes from straight-run gas oil, hydrocracked gas oil and other middle-distillate streams. The key treatment step is hydrodesulphurisation, which reduces sulphur to ultra-low levels while preserving ignition quality. Cetane improvers and cold-flow enhancers are added as required.',
          'Diesel demand is closely tied to freight, construction, agriculture and backup power. Refiners respond by adjusting cut points between kerosene, diesel and heavier gas oil, and by operating hydrocrackers to increase middle-distillate yield.',
        ],
      },
      {
        id: 'jet-fuel',
        heading: 'Jet fuel production',
        paragraphs: [
          'Jet A-1 is a kerosene-range product made from straight-run kerosene and hydroprocessed streams. It is hydrotreated to remove sulphur and other impurities, then filtered and certified to aviation specifications. Quality control is exceptionally strict because aviation safety depends on consistent fuel.',
          'Jet fuel blending and handling require dedicated, clean tankage and pipelines to avoid contamination. Aviation fuel is distributed through airports and military bases, with traceability from refinery to aircraft. Sustainable aviation fuel can be co-processed or blended where approved.',
        ],
      },
      {
        id: 'changing-demand',
        heading: 'Changing demand patterns',
        paragraphs: [
          'Transport fuel demand is evolving. Electric vehicles and efficiency improvements are changing gasoline and diesel consumption in some markets, while aviation demand continues to grow and petrochemical feedstocks compete with fuels for light naphtha.',
          'These shifts make refinery flexibility more valuable. Units that can swing between jet, diesel and naphtha, and refineries with integrated petrochemical capability, are better positioned to adapt to demand changes.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Oil and petroleum products explained', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/' },
      { label: 'International Energy Agency — Oil 2024 outlook', href: 'https://www.iea.org/reports/oil-2024' },
      { label: 'ASTM International — Aviation and middle distillate fuel standards', href: 'https://www.astm.org/' },
    ],
    related: ['understanding-petroleum-product-specifications', 'the-complete-petroleum-refining-process', 'how-modern-oil-refineries-operate'],
  },
  {
    slug: 'the-role-of-petrochemicals-in-global-industry',
    title: 'The Role of Petrochemicals in Global Industry',
    metaTitle: 'The Role of Petrochemicals in Global Industry | CIVENA ENERGY',
    metaDescription:
      'How petrochemicals support global manufacturing: feedstocks, ethylene and propylene chains, polymers, aromatics, Gulf capacity advantages and decarbonisation challenges.',
    category: 'Petrochemicals',
    primaryKeyword: 'petrochemicals in global industry',
    searchIntent: 'Informational — readers examining the industrial and economic role of petrochemicals',
    keywords: ['petrochemicals in global industry', 'petrochemical industry', 'ethylene', 'polymers', 'petrochemical feedstocks'],
    publishedAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
    image: '/images/petrochemicals.webp',
    imageAlt: 'Petrochemical complex with cracking towers and storage spheres at blue hour',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Petrochemicals are the invisible foundation of modern manufacturing. They provide the plastics, fibres, rubbers, solvents and coatings used in packaging, textiles, medical devices, vehicles, electronics and construction.',
      'For hydrocarbon-producing regions, petrochemicals are also a strategic diversification route: a way to capture more value from oil and gas while serving growing global demand for materials.',
    ],
    keyTakeaways: [
      'Petrochemicals convert hydrocarbon feedstocks into plastics, fibres and chemical intermediates.',
      'Ethylene and propylene are the largest-volume building blocks of the industry.',
      'Gas-based and oil-based feedstock routes create different cost and product profiles.',
      'Integrated Gulf complexes benefit from feedstock advantage and proximity to Asian markets.',
    ],
    sections: [
      {
        id: 'what-are-petrochemicals',
        heading: 'What petrochemicals are',
        paragraphs: [
          'Petrochemicals are chemicals derived from petroleum or natural gas. Primary building blocks include olefins such as ethylene and propylene, aromatics such as benzene and para-xylene, and synthesis gas derivatives such as methanol and ammonia.',
          'These basic chemicals are converted into intermediates and final materials: polyethylene and polypropylene for packaging, polyester for textiles, PVC for construction, synthetic rubber for tyres and detergents and solvents for consumer products.',
        ],
      },
      {
        id: 'feedstock-routes',
        heading: 'Feedstock routes and cost drivers',
        paragraphs: [
          'Steam crackers use ethane or naphtha at high temperatures to produce light olefins. Ethane cracking yields mostly ethylene, while naphtha cracking yields a broader slate including propylene, butadiene and aromatics. Natural gas is also the feedstock for methanol and ammonia production.',
          'Feedstock prices are the largest cost component in many petrochemical products. Regions with abundant, low-cost gas or associated liquids have a structural cost advantage in ethylene and its derivatives. Other regions compete through integration, scale, technology and access to customers.',
        ],
      },
      {
        id: 'the-gulf-advantage',
        heading: 'The Persian Gulf advantage',
        paragraphs: [
          'The Persian Gulf is one of the world’s most important petrochemical production regions. Large associated and non-associated gas resources provide advantaged feedstock, while coastal industrial cities host integrated complexes with power, utilities and port access.',
          'Proximity to Asia is another advantage: polymer demand growth in China, India and Southeast Asia has made the Gulf a natural supplier. Integrated companies can also link refining, gas processing and petrochemicals to capture more value from each molecule.',
        ],
      },
      {
        id: 'cycles-and-transition',
        heading: 'Cycles, trade and decarbonisation',
        paragraphs: [
          'Petrochemical markets are cyclical and sensitive to capacity additions. When new plants start up simultaneously, margins compress; when demand outpaces supply, margins expand. Trade flows also shift with tariffs and regional self-sufficiency policies.',
          'The industry faces a major challenge in decarbonising. Solutions include energy efficiency, cracking furnace fuel switching, electrified furnaces, carbon capture, recycling of plastics and bio-based or low-carbon feedstocks. The pace of these projects will shape the petrochemical sector’s emissions and investment profile.',
        ],
      },
    ],
    references: [
      { label: 'International Energy Agency — The Future of Petrochemicals', href: 'https://www.iea.org/reports/the-future-of-petrochemicals' },
      { label: 'International Energy Agency — Petrochemicals sector overview', href: 'https://www.iea.org/energy-system/industry/petrochemicals' },
      { label: 'U.S. Energy Information Administration — Hydrocarbon gas liquids explained', href: 'https://www.eia.gov/energyexplained/hydrocarbon-gas-liquids/' },
    ],
    related: ['environmental-management-in-oil-and-gas', 'persian-gulf-export-infrastructure', 'middle-eastern-energy-markets'],
  },
  {
    slug: 'oil-storage-terminals-and-tank-farms',
    title: 'Oil Storage Terminals and Tank Farms',
    metaTitle: 'Oil Storage Terminals and Tank Farms Explained | CIVENA ENERGY',
    metaDescription:
      'How oil storage terminals and tank farms work: storage tank types, floating roofs, blending, metering, inventory accounting, safety and the role of terminals in energy security.',
    category: 'Infrastructure',
    primaryKeyword: 'oil storage terminals',
    searchIntent: 'Informational — readers exploring midstream storage and terminal operations',
    keywords: ['oil storage terminals', 'tank farms', 'petroleum storage tanks', 'floating roof tank', 'oil terminal operations'],
    publishedAt: '2026-12-03T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
    image: '/images/storage-terminal.webp',
    imageAlt: 'Aerial view of a vast oil storage tank farm at golden hour',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Oil storage terminals are the quiet buffers of the energy system. They hold crude and products between production, processing and consumption, enabling trade flows to adjust to weather, maintenance and price signals.',
      'A well-run tank farm is more than a collection of tanks. It is a network of pipelines, pumps, meters, blending systems and control equipment that must manage large volumes safely and accurately.',
    ],
    keyTakeaways: [
      'Storage terminals balance supply and demand across time and geography.',
      'Tank design depends on the product, with floating roofs and vapour controls used for volatile hydrocarbons.',
      'Metering and inventory accounting underpin custody transfer and trade settlement.',
      'Terminal safety relies on bunding, fire protection, gas detection and strict procedures.',
    ],
    sections: [
      {
        id: 'types-of-storage',
        heading: 'Types of storage tanks',
        paragraphs: [
          'Crude oil is commonly stored in cylindrical steel tanks with floating roofs. The roof floats on the liquid surface, reducing vapour space and evaporation losses. Fixed-roof tanks are used for less volatile products, sometimes with internal floating roofs or vapour recovery.',
          'Pressurised spheres and bullets are used for liquefied petroleum gas and other volatile products. Cryogenic tanks store liquefied natural gas at very low temperatures. Product tanks may have internal coatings or dedicated systems to prevent contamination between grades.',
        ],
      },
      {
        id: 'terminal-operations',
        heading: 'Terminal operations and blending',
        paragraphs: [
          'Terminals receive product by pipeline, ship, rail or truck and move it between tanks and loading facilities through pumps and manifolds. In-line blending combines components to meet a target specification, while sampling and laboratory testing confirm quality.',
          'Metering systems and tank gauging enable accurate inventory accounting. Automatic tank gauging, radar level sensors and temperature compensation help operators know exactly how much product is in each tank and detect losses or anomalies.',
        ],
      },
      {
        id: 'role-in-trade-and-security',
        heading: 'Role in trade and energy security',
        paragraphs: [
          'Commercial storage supports trading, shipping schedules and refinery operations. Traders hold product in tank to take advantage of price spreads between months or to service location-specific demand. Refineries use storage to decouple processing from maintenance and market fluctuations.',
          'Strategic reserves are larger stockpiles held by governments or agencies to protect against supply disruptions. Together, commercial and strategic storage provide flexibility that reduces the risk of shortages during crises.',
        ],
      },
      {
        id: 'safety-and-environment',
        heading: 'Safety, fire protection and environment',
        paragraphs: [
          'Tank farms handle large quantities of flammable liquids, so layout, bund walls, drainage and separation distances are carefully engineered. Fire protection includes foam systems and cooling water for adjacent tanks; gas detection and emergency shutdown systems are standard.',
          'Environmental controls address vapour emissions, soil and groundwater protection, and wastewater. Leak detection, secondary containment and inspection programmes reduce the risk of spills and help terminals meet regulatory requirements.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Energy explained: oil and petroleum products', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/' },
      { label: 'American Petroleum Institute — Storage tank standards', href: 'https://www.api.org/' },
      { label: 'International Energy Agency — Energy security and stocks', href: 'https://www.iea.org/topics/energy-security' },
    ],
    related: ['persian-gulf-export-infrastructure', 'global-oil-tanker-transportation', 'middle-eastern-energy-markets'],
  },
  {
    slug: 'industrial-safety-in-petroleum-facilities',
    title: 'Industrial Safety in Petroleum Facilities',
    metaTitle: 'Industrial Safety in Petroleum Facilities | Process Safety | CIVENA ENERGY',
    metaDescription:
      'Process safety in oil, gas and refining facilities: hazard identification, permit to work, gas detection, emergency response, safety culture and continuous improvement.',
    category: 'Safety',
    primaryKeyword: 'industrial safety in petroleum facilities',
    searchIntent: 'Informational — operators, engineers and readers interested in process safety practices',
    keywords: ['industrial safety in petroleum facilities', 'process safety', 'oil refinery safety', 'permit to work', 'hazard management'],
    publishedAt: '2026-12-07T09:00:00.000Z',
    updatedAt: '2026-12-14T09:00:00.000Z',
    image: '/images/industrial-safety.webp',
    imageAlt: 'Two engineers in hard hats walking through a refinery at golden hour, seen from behind',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Petroleum facilities handle flammable, pressurised and sometimes toxic materials. Safety is therefore not an add-on; it is a core operating discipline that protects people, assets, communities and the environment.',
      'Modern safety management combines engineering controls, rigorous procedures and a culture in which everyone feels responsible for identifying and reporting hazards before they lead to harm.',
    ],
    keyTakeaways: [
      'Process safety focuses on preventing major incidents involving hazardous materials.',
      'Engineering controls, operating discipline and emergency preparedness work together.',
      'Reporting culture and learning from near-misses are essential to continuous improvement.',
      'Regulatory frameworks set minimum requirements, but performance depends on daily practice.',
    ],
    sections: [
      {
        id: 'process-safety',
        heading: 'Process safety and hazard analysis',
        paragraphs: [
          'Process safety management identifies hazards such as loss of containment, overpressure, fire and explosion. Techniques like hazard and operability studies, layer-of-protection analysis and quantitative risk assessment help engineers understand what could go wrong and how to prevent or mitigate it.',
          'Safety instrumented systems provide automatic protective actions, such as closing valves or trip pumps, when process variables exceed safe limits. Regular testing and maintenance ensure these systems remain reliable in an emergency.',
        ],
      },
      {
        id: 'procedures-and-permits',
        heading: 'Operating discipline and permit to work',
        paragraphs: [
          'Most activities on a live plant require a permit to work. Permits ensure that hazards have been assessed, isolation is in place where needed and communication between operations, maintenance and contractors is clear. Hot work, confined-space entry and excavation carry additional controls.',
          'Operating procedures, management of change and pre-startup safety reviews prevent well-intentioned changes from introducing new risks. Shift handovers, toolbox talks and clear communication are essential parts of the daily safety routine.',
        ],
      },
      {
        id: 'emergency-response',
        heading: 'Emergency response and mitigation',
        paragraphs: [
          'Facilities prepare for emergencies with detection systems, firefighting equipment, emergency shutdown systems and trained response teams. Drills and exercises test coordination with local authorities, hospitals and neighbouring communities.',
          'Second- and third-party inspections, safety audits and incident investigations help identify system weaknesses. Sharing lessons across the industry, including through anonymous reporting, can prevent similar events elsewhere.',
        ],
      },
      {
        id: 'safety-culture',
        heading: 'Building a durable safety culture',
        paragraphs: [
          'Culture is what people do when nobody is watching. Leaders influence culture through visible commitment, consistent priorities and how they respond to bad news. A good safety culture encourages reporting and treats near-misses as learning opportunities rather than causes for blame.',
          'Workforce engagement, clear competency standards and fair recognition all support safe behaviour. Especially in high-hazard industries, the goal is to make safe operations the natural consequence of how work is planned and supervised.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Occupational Safety and Health Administration — Process safety management', href: 'https://www.osha.gov/process-safety-management' },
      { label: 'American Petroleum Institute — Health and safety standards', href: 'https://www.api.org/' },
      { label: 'International Labour Organization — Occupational safety and health', href: 'https://www.ilo.org/topics/occupational-safety-and-health' },
    ],
    related: ['how-modern-oil-refineries-operate', 'environmental-management-in-oil-and-gas', 'digital-transformation-in-oil-refineries'],
  },
]
