import type { Article } from '../types'

export const industryArticles: Article[] = [
  {
    slug: 'global-oil-tanker-transportation',
    title: 'Global Oil Tanker Transportation',
    metaTitle: 'Global Oil Tanker Transportation Explained | VLCC & Freight | CIVENA ENERGY',
    metaDescription:
      'How global oil tanker transportation works: tanker classes, VLCCs, freight rates, Worldscale, bunker costs, chokepoints and the economics of seaborne crude trade.',
    category: 'Logistics',
    primaryKeyword: 'oil tanker transportation',
    searchIntent: 'Informational — readers exploring maritime oil transport and shipping economics',
    keywords: ['oil tanker transportation', 'VLCC', 'tanker freight rates', 'seaborne crude trade', 'oil shipping'],
    publishedAt: '2026-11-05T09:00:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
    image: '/images/energy-logistics.webp',
    imageAlt: 'Aerial view of tankers moored at a deep-water oil export terminal',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Around four-fifths of internationally traded crude oil moves by sea. Tankers are therefore the physical link between producing regions and refineries, and the cost of moving a barrel is a major determinant of trade flows.',
      'This article explains the tanker fleet, how voyages are priced and why freight markets can change the competitiveness of whole producing regions within weeks.',
    ],
    keyTakeaways: [
      'Tankers are classified by size, from small product carriers to VLCCs and ULCCs.',
      'Freight rates are driven by vessel supply, bunker fuel costs, port congestion and geopolitics.',
      'Worldscale provides a common reference for comparing tanker voyage rates.',
      'Chokepoints and canal constraints shape routes and effective vessel size.',
    ],
    sections: [
      {
        id: 'tanker-classes',
        heading: 'Tanker classes and cargo sizes',
        paragraphs: [
          'Crude tankers are generally grouped into Aframax, Suezmax and VLCC classes, with ULCCs being the largest. Aframax vessels handle shorter routes and smaller ports, Suezmax vessels are sized to transit the Suez Canal, and VLCCs carry very large volumes on long-haul routes such as the Middle East to Asia.',
          'Product tankers are smaller and carry refined products in segregated tanks. Chemical and specialised carriers handle more sensitive cargoes with coated or stainless steel tanks. Each class has distinct economics, trading patterns and port requirements.',
        ],
      },
      {
        id: 'freight-economics',
        heading: 'Freight rates and voyage economics',
        paragraphs: [
          'Crude voyages are quoted in Worldscale points against a standard flat rate for each origin-destination pair. Time-charter rates, expressed as dollars per day, are used for longer-term vessel employment. Both are sensitive to the balance between available ships and cargo demand.',
          'Bunker fuel is a major voyage cost, so fuel-efficient vessels and slow steaming can reduce expenses. Port waiting time, canal dues, insurance and weather routing also affect the final cost. Sanctions and insurance restrictions can raise costs sharply for specific trades.',
        ],
      },
      {
        id: 'routes-and-chokepoints',
        heading: 'Routes and maritime chokepoints',
        paragraphs: [
          'The Persian Gulf to Asia route is the world’s largest crude trade lane by volume, passing through the Strait of Hormuz and across the Indian Ocean. The Strait of Malacca is a key passage for flows to East Asia. The Suez Canal and SUMED pipeline handle flows toward Europe and the Mediterranean.',
          'When a chokepoint is disrupted or threatened, freight rates and insurance premiums rise, and buyers may seek alternative suppliers. Pipelines that bypass maritime chokepoints, such as the East–West pipeline in Saudi Arabia or the ADCOP pipeline in the UAE, add resilience.',
        ],
      },
      {
        id: 'safety-and-environment',
        heading: 'Safety, security and environmental rules',
        paragraphs: [
          'Tanker operations are governed by international conventions on safety, pollution prevention and crew training. Double-hull construction, ballast water management and oil discharge rules reduce environmental risk. Piracy and regional security threats require route planning and naval cooperation.',
          'The shipping industry is also under pressure to reduce emissions. Efficiency measures, slow steaming and alternative fuels are being explored, although oil tankers are expected to rely predominantly on conventional fuels for years to come.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — World oil transit chokepoints', href: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints' },
      { label: 'International Maritime Organization — Shipping safety and pollution prevention', href: 'https://www.imo.org/' },
      { label: 'International Energy Agency — Oil market and trade', href: 'https://www.iea.org/topics/oil' },
    ],
    related: ['persian-gulf-export-infrastructure', 'oil-storage-terminals-and-tank-farms', 'middle-eastern-energy-markets'],
  },
  {
    slug: 'persian-gulf-export-infrastructure',
    title: 'Persian Gulf Export Infrastructure',
    metaTitle: 'Persian Gulf Oil & Gas Export Infrastructure Explained | CIVENA ENERGY',
    metaDescription:
      'How Persian Gulf energy exports work: offshore loading terminals, VLCC berths, pipelines, bypass routes like Fujairah and the East–West pipeline, and LNG from Ras Laffan.',
    category: 'Infrastructure',
    primaryKeyword: 'Persian Gulf export infrastructure',
    searchIntent: 'Informational — readers looking at export terminals, pipelines and logistics in the Gulf',
    keywords: ['Persian Gulf export infrastructure', 'oil export terminals', 'Ras Tanura', 'Fujairah', 'East–West pipeline'],
    publishedAt: '2026-11-12T09:00:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
    image: '/images/energy-trading.webp',
    imageAlt: 'Major oil export terminal at golden hour with storage tanks and a docked tanker',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'The Persian Gulf’s export infrastructure is the physical reason the region dominates world oil trade. It is a network of pipelines, tank farms, jetties and offshore moorings designed to load some of the largest ships in the world safely and quickly.',
      'Understanding these facilities helps explain the region’s reliability, its vulnerabilities and the strategic value of alternative routes that bypass the Strait of Hormuz.',
    ],
    keyTakeaways: [
      'Gulf producers use large offshore loading terminals and single-point moorings to load VLCCs.',
      'Terminal capacity, storage and berth availability determine how quickly exports can respond to market needs.',
      'Bypass infrastructure such as Fujairah and the East–West pipeline reduces dependence on the Strait of Hormuz.',
      'LNG from Ras Laffan adds a separate and growing export dimension in Qatar.',
    ],
    sections: [
      {
        id: 'load-ports',
        heading: 'Major loading ports and terminals',
        paragraphs: [
          'Saudi Arabia’s Ras Tanura complex on the Gulf coast is one of the largest export terminals in the world, while Iraq loads crude at offshore moorings near Basrah, Iran at Kharg Island, Kuwait at Mina al-Ahmadi, and the UAE from terminals such as Jebel Dhanna and offshore facilities.',
          'These terminals combine storage tank farms with high-capacity pipelines and marine loading systems. They are operated under strict safety and security regimes, and their condition and maintenance schedules can influence export volumes.',
        ],
      },
      {
        id: 'pipeline-bypasses',
        heading: 'Pipelines and bypass routes',
        paragraphs: [
          'Gulf producers have built pipelines and port infrastructure to provide alternatives to loading inside the Persian Gulf. Saudi Arabia’s East–West pipeline runs across the Arabian Peninsula to Yanbu on the Red Sea, while the UAE has developed the Fujairah terminal and storage hub on the Gulf of Oman coast.',
          'These routes do not make the Strait of Hormuz irrelevant — the vast majority of Gulf exports still pass through it — but they add flexibility and strategic depth in times of tension.',
        ],
      },
      {
        id: 'lng-and-products',
        heading: 'LNG, products and petrochemicals',
        paragraphs: [
          'Qatar’s Ras Laffan industrial city is one of the world’s great LNG export complexes, with liquefaction trains, storage tanks and dedicated loading berths. Condensate, LPG and refined products also leave the Gulf through dedicated product terminals.',
          'Petrochemical complexes at Jubail, Ruwais, Bandar Abbas, Mesaieed and other industrial cities export polymers and chemicals directly from nearby ports, linking energy production to industrial supply chains.',
        ],
      },
      {
        id: 'what-could-change',
        heading: 'Capacity, resilience and future developments',
        paragraphs: [
          'Export capacity is a function of pipelines, tank farms, berths and shipping availability. Debottlenecking projects and new storage capacity can make a bigger difference than new production alone.',
          'Future developments include pipeline expansions, port upgrades, storage expansion and low-carbon energy projects such as hydrogen and ammonia export terminals in Oman and other Gulf states. These initiatives will shape the region’s infrastructure through the 2030s.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Persian Gulf country analyses', href: 'https://www.eia.gov/international/overview/region/Middle_East' },
      { label: 'U.S. Energy Information Administration — World oil transit chokepoints', href: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints' },
      { label: 'OPEC — Annual Statistical Bulletin', href: 'https://www.opec.org/opec_web/en/publications/202.htm' },
    ],
    related: ['the-strategic-importance-of-the-persian-gulf-in-global-oil-markets', 'global-oil-tanker-transportation', 'oil-storage-terminals-and-tank-farms'],
  },
  {
    slug: 'middle-eastern-energy-markets',
    title: 'Middle Eastern Energy Markets: A Regional Overview',
    metaTitle: 'Middle Eastern Energy Markets Overview | CIVENA ENERGY',
    metaDescription:
      'An overview of Middle Eastern energy markets: oil and gas producers, refining and petrochemical hubs, LNG, trade routes, investment priorities and market intelligence sources.',
    category: 'Regional Markets',
    primaryKeyword: 'Middle Eastern energy markets',
    searchIntent: 'Informational — readers wanting a regional overview of energy supply, infrastructure and trade',
    keywords: ['Middle Eastern energy markets', 'Middle East oil producers', 'Middle East refining', 'Gulf energy market', 'Middle East natural gas'],
    publishedAt: '2026-11-19T09:00:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
    image: '/images/hero-persian-gulf.webp',
    imageAlt: 'Wide view of the Persian Gulf energy coastline at golden hour',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'The Middle East is the world’s most important energy-exporting region. Its oil and gas resources, export terminals and refining and petrochemical complexes connect the region to markets across Asia, Europe and the Americas.',
      'This overview brings together the main pillars of the regional market — from upstream production to LNG, refining, petrochemicals and regional trade — as a starting point for deeper research.',
    ],
    keyTakeaways: [
      'The Middle East holds a large share of global oil and gas reserves and supplies major trade lanes.',
      'Regional producers have built integrated refining and petrochemical complexes at coastal hubs.',
      'Qatar dominates regional natural gas through LNG from the North Field.',
      'Investment priorities include capacity, downstream integration, logistics and the energy transition.',
    ],
    sections: [
      {
        id: 'oil-and-gas-base',
        heading: 'Oil and gas resource base',
        paragraphs: [
          'Oil production in the region is concentrated in a relatively small number of very large fields in Iran, Iraq, Kuwait, Saudi Arabia, the UAE and Oman. Qatar is a gas-dominated producer, while Bahrain produces modest volumes alongside a significant refining and industrial base.',
          'Natural gas has become more important as domestic demand, power generation and industrial feedstocks grow. Associated gas from oil fields is increasingly captured for sale or petrochemical use rather than flared.',
        ],
      },
      {
        id: 'downstream',
        heading: 'Refining, petrochemicals and industrial integration',
        paragraphs: [
          'Regional producers have invested heavily in refining and petrochemicals at coastal hubs such as Jubail, Yanbu, Ruwais, Ras Tanura, Bandar Abbas and Mesaieed. These complexes integrate refining, petrochemical production, storage and ports to capture more value from every barrel.',
          'The Persian Gulf’s petrochemical sector relies mostly on natural gas liquids and ethane from gas processing, giving it a cost advantage in ethylene and derivatives. Refining capacity has also grown, with modern plants designed to produce low-sulphur fuels.',
        ],
      },
      {
        id: 'trade-and-logistics',
        heading: 'Trade routes and logistics',
        paragraphs: [
          'The region’s exports are carried by sea, with the Strait of Hormuz the central chokepoint. Pipelines to the Red Sea and the Gulf of Oman add alternative routes. Freight rates and tanker availability are key variables for buyers and sellers.',
          'Asian markets — particularly China, India, Japan and South Korea — are the largest destinations for Gulf crude and petrochemicals. Europe remains an important market for both crude and LNG, especially since the diversification of gas supply.',
        ],
      },
      {
        id: 'outlook-and-data',
        heading: 'Outlook and where to find data',
        paragraphs: [
          'The regional outlook is shaped by capacity growth, demand trends in Asia, the pace of the energy transition and geopolitical risk. Producers are investing in both hydrocarbons and new energy technologies such as solar, carbon capture and hydrogen.',
          'Reliable data on the Middle East can be challenging to find. Primary sources include the U.S. Energy Information Administration, the International Energy Agency, OPEC, the Joint Organisations Data Initiative and national statistical offices. Readers should always check the latest available data for current figures.',
        ],
      },
    ],
    references: [
      { label: 'U.S. Energy Information Administration — Middle East analysis', href: 'https://www.eia.gov/international/overview/region/Middle_East' },
      { label: 'International Energy Agency — Middle East energy outlook', href: 'https://www.iea.org/regions/middle-east' },
      { label: 'Joint Organisations Data Initiative (JODI)', href: 'https://www.jodidata.org/' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
    ],
    related: ['the-strategic-importance-of-the-persian-gulf-in-global-oil-markets', 'opec-and-global-petroleum-markets', 'persian-gulf-export-infrastructure'],
  },
  {
    slug: 'digital-transformation-in-oil-refineries',
    title: 'Digital Transformation in Oil Refineries',
    metaTitle: 'Digital Transformation in Oil Refineries | CIVENA ENERGY',
    metaDescription:
      'How digital technologies are reshaping oil refineries: real-time optimisation, advanced process control, predictive maintenance, industrial AI, cybersecurity and workforce change.',
    category: 'Technology',
    primaryKeyword: 'digital transformation in oil refineries',
    searchIntent: 'Informational — engineers, managers and analysts exploring digitalisation in refining',
    keywords: ['digital transformation in oil refineries', 'refinery digitalisation', 'predictive maintenance', 'industrial AI', 'refinery optimisation'],
    publishedAt: '2026-12-05T09:00:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
    image: '/images/market-intelligence.webp',
    imageAlt: 'Operators monitoring process screens inside a refinery control room at night',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Refineries have used computers for decades, but the current wave of digitalisation goes much further. Sensors, data platforms, analytics and increasingly machine learning are being applied across the refinery to improve safety, reliability and margins.',
      'The goal is not technology for its own sake. It is to help operators make faster and better decisions, predict equipment failures before they happen and optimise energy and yields continuously.',
    ],
    keyTakeaways: [
      'Advanced process control and real-time optimisation improve response to market conditions.',
      'Predictive maintenance uses sensor data to anticipate equipment failures.',
      'Industrial AI and machine learning need good data infrastructure and engineering context.',
      'Cybersecurity is a core requirement as operational systems become more connected.',
    ],
    sections: [
      {
        id: 'optimisation',
        heading: 'Advanced control and real-time optimisation',
        paragraphs: [
          'Advanced process control uses multivariable models to stabilise units near their constraints, reducing variability and improving throughput. Real-time optimisation takes this further, using updated economic data to set operating targets that maximise refinery value.',
          'The financial benefits can be significant, but the technology depends on reliable instrumentation, well-maintained models and operators who trust and understand it. Change management is as important as software.',
        ],
      },
      {
        id: 'predictive-maintenance',
        heading: 'Predictive maintenance and reliability',
        paragraphs: [
          'Condition monitoring sensors on pumps, compressors, turbines and rotating equipment collect vibration, temperature and performance data. Analytics models compare this data with historical patterns to detect early signs of degradation.',
          'Acting on these signals allows maintenance to be scheduled before a failure occurs, reducing unplanned downtime and extending equipment life. Combined with inspection data and corrosion monitoring, these tools support risk-based integrity management.',
        ],
      },
      {
        id: 'data-and-ai',
        heading: 'Data infrastructure and industrial AI',
        paragraphs: [
          'Refineries generate large volumes of process data, laboratory results and maintenance records. Reliable data historians, unified naming and high-quality documentation are prerequisites for effective analytics.',
          'Machine learning is being applied to soft sensors, quality prediction, energy optimisation and fault detection. The most successful applications combine domain expertise with data science and start with well-defined, measurable problems rather than broad technology programmes.',
        ],
      },
      {
        id: 'cybersecurity-and-people',
        heading: 'Cybersecurity and workforce development',
        paragraphs: [
          'Connecting operational technology to enterprise networks creates security risks. Operators must segment networks, manage remote access, apply security patches and practise incident response. Regulatory expectations for critical infrastructure are tightening worldwide.',
          'Digital transformation also changes roles. Operators need data literacy and digital tools, while engineers and analysts work more closely with software teams. Training, clear governance and a culture of experimentation help organisations capture the benefits safely.',
        ],
      },
    ],
    references: [
      { label: 'International Energy Agency — Digitalisation and energy', href: 'https://www.iea.org/reports/digitalisation-and-energy' },
      { label: 'U.S. Cybersecurity and Infrastructure Security Agency — Industrial control systems', href: 'https://www.cisa.gov/topics/industrial-control-systems' },
      { label: 'International Energy Agency — Oil refining', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
    ],
    related: ['how-modern-oil-refineries-operate', 'industrial-safety-in-petroleum-facilities', 'the-complete-petroleum-refining-process'],
  },
  {
    slug: 'environmental-management-in-oil-and-gas',
    title: 'Environmental Management in Oil and Gas',
    metaTitle: 'Environmental Management in Oil & Gas | CIVENA ENERGY',
    metaDescription:
      'Environmental management in oil and gas: emissions, flaring, methane, water, spills, biodiversity, environmental impact assessment and the role of cleaner energy investments.',
    category: 'Sustainability',
    primaryKeyword: 'environmental management in oil and gas',
    searchIntent: 'Informational — readers exploring environmental performance and sustainability in the energy sector',
    keywords: ['environmental management in oil and gas', 'oil and gas sustainability', 'methane emissions', 'gas flaring', 'energy transition'],
    publishedAt: '2026-12-09T09:00:00.000Z',
    updatedAt: '2026-12-18T09:00:00.000Z',
    image: '/images/sustainability.webp',
    imageAlt: 'Solar panels in front of a coastal energy facility at sunset',
    authors: ['CIVENA ENERGY Editorial'],
    intro: [
      'Oil and gas companies face growing expectations to manage their environmental impact. Emissions, water use, biodiversity, spills and flaring all draw scrutiny from regulators, investors and communities.',
      'Environmental management is not only about compliance. Better environmental performance can reduce operating costs, lower risk and support access to capital, while preparing companies for a changing energy system.',
    ],
    keyTakeaways: [
      'Environmental management covers emissions to air, water use, waste, spills and biodiversity.',
      'Methane and flaring are the most immediate emissions priorities for oil and gas operations.',
      'Environmental impact assessments and monitoring systems underpin responsible project development.',
      'Sustainability reports and third-party verification improve transparency for investors and communities.',
    ],
    sections: [
      {
        id: 'emissions-and-flaring',
        heading: 'Emissions, methane and flaring',
        paragraphs: [
          'Burning fuel for power, heating and processing produces carbon dioxide. Methane can also escape through leaks, venting and incomplete combustion. Because methane is a potent greenhouse gas, reducing leaks and routine flaring has become a priority for the industry and regulators.',
          'Solutions include leak detection and repair programmes, flare gas recovery, vapor recovery and electrification of equipment where possible. Measuring emissions accurately is the first step, and satellite monitoring and improved inventories are making emissions more visible.',
        ],
      },
      {
        id: 'water-and-waste',
        heading: 'Water, waste and soil protection',
        paragraphs: [
          'Refineries and oilfields use significant volumes of water for steam, cooling and desalting. Produced water from oil operations must be separated and treated before reinjection or safe disposal. Water reuse and recycling reduce freshwater demand.',
          'Waste streams include spent catalysts, sludge, tank bottoms and drill cuttings. These must be managed through approved routes such as recycling, thermal treatment or secure disposal. Soil and groundwater protection relies on containment, leak detection and remediation plans.',
        ],
      },
      {
        id: 'spills-and-biodiversity',
        heading: 'Spill prevention and biodiversity',
        paragraphs: [
          'Oil spills can harm ecosystems and communities. Prevention depends on well-maintained equipment, corrosion control, leak detection, emergency response planning and drills. Pipelines and terminals in sensitive coastal or marine areas require extra safeguards.',
          'Biodiversity management considers the impact of facilities on habitats and species. Environmental impact assessments, buffer zones and habitat restoration help reduce impacts, particularly where projects are located near coastal marine environments.',
        ],
      },
      {
        id: 'reporting-and-transition',
        heading: 'Reporting and the energy transition',
        paragraphs: [
          'Investors and lenders increasingly expect companies to report emissions, environmental incidents and progress against targets. Frameworks such as the Global Reporting Initiative, CDP and the Task Force on Climate-related Financial Disclosures provide structures for disclosure.',
          'The longer-term challenge is the energy transition. Some oil and gas companies are investing in solar, wind, hydrogen, carbon capture and efficiency, while continuing to supply oil and gas for current demand. Clear reporting and credible planning help stakeholders assess how each company is positioning itself.',
        ],
      },
    ],
    references: [
      { label: 'International Energy Agency — Oil and gas emissions', href: 'https://www.iea.org/topics/oil' },
      { label: 'Global Reporting Initiative — Standards and reporting resources', href: 'https://www.globalreporting.org/' },
      { label: 'United Nations Environment Programme — Oil and gas sector resources', href: 'https://www.unep.org/' },
      { label: 'World Bank — Global Gas Flaring Reduction Partnership', href: 'https://www.worldbank.org/en/programs/gasflaringreduction' },
    ],
    related: ['the-role-of-petrochemicals-in-global-industry', 'industrial-safety-in-petroleum-facilities', 'diesel-gasoline-and-jet-fuel-production'],
  },
]
