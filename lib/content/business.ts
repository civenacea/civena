import type { BusinessArea } from './types'

export const businessAreas: BusinessArea[] = [
  {
    slug: 'crude-oil',
    title: 'Crude Oil Markets',
    tagline: 'Understanding the molecules that move the world.',
    excerpt:
      'From benchmark grades and assay data to the freight and refining economics that connect Persian Gulf producers with global buyers.',
    image: '/images/crude-oil-markets.webp',
    imageAlt: 'A very large crude carrier sailing on calm seas at dusk',
    metaTitle: 'Crude Oil Markets | Grade Analysis & Global Trade | CIVENA ENERGY',
    metaDescription:
      'Explore crude oil markets with CIVENA ENERGY: benchmark grades, light and heavy blends, sour and sweet crude, pricing mechanics and Persian Gulf export flows.',
    primaryKeyword: 'international crude oil markets',
    searchIntent: 'Informational — commercial and technical readers seeking to understand how crude oil is classified, priced and traded',
    keywords: [
      'international crude oil markets',
      'Persian Gulf crude oil',
      'Middle East crude oil',
      'heavy crude oil',
      'light crude oil',
      'sour crude oil',
      'sweet crude oil',
    ],
    overview: [
      'Crude oil is not a single commodity. It is a family of hydrocarbon mixtures that differ in density, sulphur content, metal load and the yield of valuable refined products. Those differences determine which refinery can process a cargo economically, what it is worth against a benchmark, and how far it can travel profitably.',
      'CIVENA ENERGY approaches crude oil markets as a discipline of translation: converting laboratory assays and benchmark differentials into clear commercial insight for refiners, traders, analysts and institutional readers. Our editorial work focuses on the grades that define the Persian Gulf export complex and the international benchmarks they are priced against.',
    ],
    highlights: [
      {
        title: 'Grade & assay literacy',
        description: 'Understanding API gravity, sulphur, TAN, distillation curves and product yields before a cargo is valued.',
      },
      {
        title: 'Benchmark & differential logic',
        description: 'How Brent, WTI and Dubai-style benchmarks interact with regional official selling prices and freight.',
      },
      {
        title: 'Persian Gulf export context',
        description: 'The terminals, pipeline routes and shipping lanes that carry Gulf crude to Asia, Europe and the Atlantic basin.',
      },
    ],
    sections: [
      {
        heading: 'How crude oil grades are classified',
        paragraphs: [
          'The first distinction is density, expressed as API gravity, and the second is sulphur content. Light crude has a higher API gravity and yields more gasoline, jet fuel and diesel per barrel. Heavy crude is denser, cheaper per barrel on a benchmark basis and generally leaves more residual fuel oil or vacuum residue unless it is paired with conversion capacity.',
          'Sulphur content is measured in weight percent. Sweet crudes are typically defined as those with low sulphur, while sour crudes carry higher sulphur and require hydrotreating or hydrocracking to meet modern product specifications. In the Persian Gulf, most exported grades are medium-to-heavy and sour, which is why the region’s refiners have invested heavily in conversion and desulphurisation technology.',
        ],
        bullets: [
          'Light sweet: high API gravity, low sulphur, favored for high transport-fuel yields.',
          'Medium sour: balanced density and sulphur, the staple of many Gulf export grades.',
          'Heavy sour: low API gravity, high sulphur, valued by complex deep-conversion refineries.',
        ],
      },
      {
        heading: 'Pricing Benchmarks and Differentials',
        paragraphs: [
          'Crude is rarely traded as a fixed price. Physical cargoes are priced as a benchmark assessment plus or minus a differential that reflects quality, destination, freight and the balance of supply and demand for that specific grade. Producers publish official selling prices monthly, and the market continuously tests whether those prices clear.',
          'A stronger freight market can make a distant cargo less competitive even when the official price is unchanged. Likewise, a change in refinery maintenance across Asia can flip a grade from premium to discount within weeks. Reading crude markets therefore means reading quality, logistics and refinery demand together.',
        ],
      },
      {
        heading: 'Persian Gulf crude in the global balance',
        paragraphs: [
          'The Persian Gulf is the world’s most important crude export region by volume and the source of a large share of Asia’s imported barrels. Its grades are primarily medium and heavy sour crude, which shaped the design of refineries in Japan, South Korea, India and China. When those refiners add conversion capacity, demand for heavier grades can rise relative to lighter alternatives.',
          'Export infrastructure is equally important: offshore loading terminals, subsea pipelines and strategic storage on the coast allow producers to keep cargoes moving through periods of tension or weather disruption. Understanding this infrastructure helps explain why geopolitical headlines move prices well beyond the immediate area of any incident.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY does not currently operate crude oil production, storage or trading desk activities. This page is an industry knowledge resource; any future commercial service in this area would be announced separately and would be subject to applicable sanctions, compliance screening and licensing requirements.',
    related: ['energy-trading', 'oil-refining', 'energy-logistics'],
    sources: [
      { label: 'U.S. Energy Information Administration — Oil and petroleum products explained', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/' },
      { label: 'OPEC — Crude oil grades and baskets', href: 'https://www.opec.org/' },
      { label: 'International Energy Agency — Oil market reports', href: 'https://www.iea.org/topics/oil' },
      { label: 'American Petroleum Institute — Crude oil assay resources', href: 'https://www.api.org/products-and-services/standards' },
    ],
    faqs: [
      {
        question: 'What is the difference between light and heavy crude oil?',
        answer: 'Light crude has a higher API gravity and flows more easily, yielding a larger share of transport fuels. Heavy crude is denser and often cheaper, and needs conversion units such as hydrocrackers or cokers to turn residue into higher-value products.',
      },
      {
        question: 'Why do sour crudes trade at a discount?',
        answer: 'Sulphur must be removed during refining, which requires hydrotreating capacity and adds cost. Sour crude usually sells at a discount to sweet crude, although the size of that discount depends on refinery complexity and demand.',
      },
      {
        question: 'Which benchmarks are most relevant to Persian Gulf crude?',
        answer: 'Dubai and Oman futures are widely used for Middle East sour crude pricing, while Brent anchors much of the global market. Producers publish official selling prices against these benchmarks for each destination.',
      },
    ],
  },
  {
    slug: 'oil-refining',
    title: 'Oil Refining',
    cardTitle: 'Oil Refining',
    tagline: 'Where complex separation becomes everyday fuel.',
    excerpt:
      'How modern refineries separate, convert and treat crude oil into cleaner, higher-value products through an integrated network of processing units.',
    image: '/images/oil-refining.webp',
    imageAlt: 'Fractionation columns and steel pipework at a modern oil refinery',
    metaTitle: 'Oil Refining Industry | Refinery Process & Technology | CIVENA ENERGY',
    metaDescription:
      'Understand the oil refining industry with CIVENA ENERGY: crude distillation, catalytic cracking, hydrocracking, hydrotreating and modern refinery operations explained clearly.',
    primaryKeyword: 'oil refining industry',
    searchIntent: 'Informational — engineers, students and commercial readers seeking a rigorous overview of refinery processes and units',
    keywords: [
      'oil refining industry',
      'petroleum refinery process',
      'crude oil distillation',
      'modern oil refinery technology',
      'refinery processing units',
    ],
    overview: [
      'A refinery is a carefully sequenced set of physical and chemical processes. The simple, original model — heat crude and cut it into fractions — gave way decades ago to deep-conversion complexes that squeeze as much value as possible from every barrel while meeting stringent fuel standards.',
      'CIVENA ENERGY explains refining as a system of trade-offs: capital intensity versus product slate, energy use versus yield, and throughput versus maintenance reliability. The goal is practical understanding for people who work with refineries commercially or technically, and for readers who want to interpret industry news with confidence.',
    ],
    highlights: [
      {
        title: 'Process-unit clarity',
        description: 'Distillation, conversion and treating explained in the order crude actually flows through a refinery.',
      },
      {
        title: 'Conversion economics',
        description: 'Why crude oil upgrading, coking and hydrocracking drive the margin between simple and complex refiners.',
      },
      {
        title: 'Modern operations',
        description: 'Digital control, energy efficiency, turnaround planning and the maintenance culture that keeps plants reliable.',
      },
    ],
    sections: [
      {
        heading: 'The Refining Value Chain',
        paragraphs: [
          'Crude oil first enters a desalter, where water washing removes salts that could corrode equipment. It is then heated and fed to the atmospheric distillation unit. This column separates crude into light ends, naphtha, kerosene and jet fuel, diesel and heavier gas oil fractions, plus atmospheric residue at the bottom.',
          'The atmospheric residue still contains valuable molecules. A vacuum distillation unit distils it under reduced pressure so it can be separated without thermal cracking. From there, conversion units upgrade the heavy streams, while treating units remove sulphur and other impurities.',
        ],
      },
      {
        heading: 'Conversion Technologies',
        paragraphs: [
          'Fluid catalytic cracking (FCC) uses a zeolite catalyst to convert gas oil and heavier streams into gasoline blendstock and light olefins. Hydrocracking instead adds hydrogen at high pressure and temperature, producing very clean middle distillates and jet fuel from heavy feed. Coking handles the heaviest residues, producing coke and lighter liquids.',
          'Refinery complexity is often summarised by the Nelson Complexity Index, which weights the cost and capability of conversion units relative to distillation. Higher-complexity refineries can process cheaper heavy sour crude and produce more valuable light products, a key economic advantage in the Persian Gulf and other heavy-crude-producing regions.',
        ],
      },
      {
        heading: 'Product Blending and Quality',
        paragraphs: [
          'Refined streams are not sold as they leave the processing units. Gasoline is blended from naphtha, reformate, alkylate, isomerate and cracked gasoline components, with oxygenates and additives, to meet octane and vapour pressure specifications. Diesel and jet fuel are hydrotreated to ultra-low sulphur levels and blended to control cold-flow properties, flash point and cetane quality.',
          'Blending is controlled by laboratory testing against standards such as ASTM specifications and regional fuel regulations. Reliable blending is as much a commercial function as a technical one: a refinery that can meet specification with the least expensive component mix captures more margin without compromising performance.',
        ],
        bullets: [
          'Gasoline — octane, volatility and benzene limits.',
          'Diesel — cetane number, sulphur, cold flow and lubricity.',
          'Jet fuel — thermal stability, freezing point and smoke point.',
          'Fuel oil and bitumen — viscosity, sulphur and asphaltene content.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY does not own or operate refineries. This page is an independent knowledge resource built from public technical sources; it does not endorse any specific technology vendor or claim performance figures for any facility.',
    related: ['crude-oil', 'petroleum-products', 'petrochemicals'],
    sources: [
      { label: 'U.S. Energy Information Administration — Refining crude oil', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php' },
      { label: 'International Energy Agency — Refining and oil products', href: 'https://www.iea.org/energy-system/oil-and-oil-products/oil-refining' },
      { label: 'American Petroleum Institute — Refinery process resources', href: 'https://www.api.org/' },
      { label: 'ASTM International — Petroleum standards', href: 'https://www.astm.org/' },
    ],
    faqs: [
      {
        question: 'What are the main units in a modern oil refinery?',
        answer: 'Most refineries combine crude distillation, vacuum distillation, a catalytic cracker or hydrocracker, reformer, hydrotreaters, sulphur recovery and product blending. The exact configuration depends on the crude slate and target product market.',
      },
      {
        question: 'What is the difference between an FCC and a hydrocracker?',
        answer: 'A fluid catalytic cracking unit produces gasoline and olefins while concentrating sulphur and carbon in heavier streams. A hydrocracker uses hydrogen to produce clean middle distillates and jet fuel with very low sulphur.',
      },
      {
        question: 'What does refinery complexity mean?',
        answer: 'Complexity describes the conversion and treating capability of a refinery relative to simple distillation. Complex refineries can process heavier, cheaper crude and produce a higher proportion of high-value light products.',
      },
    ],
  },
  {
    slug: 'petroleum-products',
    title: 'Petroleum Products',
    tagline: 'Specifications, standards and the everyday economy.',
    excerpt:
      'A close look at diesel, gasoline, jet fuel, fuel oil and bitumen: how they are made, the specifications they must meet and the markets they serve.',
    image: '/images/petroleum-products.webp',
    imageAlt: 'Refined petroleum products terminal with storage tanks and loading gantry at blue hour',
    metaTitle: 'Petroleum Products | Diesel, Gasoline & Jet Fuel | CIVENA ENERGY',
    metaDescription:
      'Learn how petroleum products are refined and specified: diesel, gasoline, jet fuel, fuel oil and bitumen properties, standards and international trade flows.',
    primaryKeyword: 'petroleum products',
    searchIntent: 'Informational — commercial readers and students wanting product specification and market knowledge',
    keywords: [
      'petroleum products',
      'diesel fuel production',
      'gasoline refining',
      'jet fuel production',
      'petroleum product specifications',
    ],
    overview: [
      'Petroleum products are the link between refining and the real economy. Their value depends not only on energy content but on a long list of physical and chemical properties that keep engines, turbines, boilers and industrial processes running safely and cleanly.',
      'CIVENA ENERGY covers petroleum products with an emphasis on specifications, blending logic and international trade. From ultra-low sulphur diesel to aviation turbine fuel, understanding the product is the first step toward understanding the market.',
    ],
    highlights: [
      {
        title: 'Fuel specifications',
        description: 'The properties that matter most for diesel, gasoline and jet fuel, and why regulators set them.',
      },
      {
        title: 'Product blending',
        description: 'How refiners combine streams and additives to reach specification at the lowest cost.',
      },
      {
        title: 'International product trade',
        description: 'The diesel, jet and naphtha flows that link Gulf exporters with Asian and European buyers.',
      },
    ],
    sections: [
      {
        heading: 'Transport Fuels',
        paragraphs: [
          'Diesel fuel is a middle distillate prized for its high energy density and reliability in trucks, ships, generators and heavy machinery. Modern diesel must meet strict limits on sulphur, typically below 10 parts per million in many markets, alongside requirements for cetane number, cold-flow behaviour and lubricity.',
          'Gasoline is a blend of light naphtha streams and high-octane components. Reformate from catalytic reforming, alkylate from alkylation and isomerate from isomerisation all contribute octane without exceeding limits on aromatics, olefins or benzene. Gasoline specifications balance knock resistance, volatility for cold starts and emissions performance.',
          'Jet fuel, principally Jet A-1 and equivalent grades, must remain fluid at high altitude and resist thermal degradation. Its specification tightly controls freezing point, flash point, smoke point, acidity and thermal stability. Aviation safety makes jet fuel one of the most rigorously controlled petroleum products.',
        ],
      },
      {
        heading: 'Heavy Products and Non-Fuel Uses',
        paragraphs: [
          'Fuel oil remains important for marine and industrial applications where solid fuels are impractical. Tight sulphur limits in international shipping have shifted demand toward very low sulphur fuel oil, low sulphur blends or alternative marine fuels, depending on vessel type and route.',
          'Bitumen and asphalt are used in road construction and roofing, where viscosity and resistance to ageing matter more than combustion properties. Lubricant base oils and petroleum coke round out the refinery product slab. Each requires its own blend and quality control regime.',
        ],
      },
      {
        heading: 'Sulphur Limits and Product Quality',
        paragraphs: [
          'Product quality regulation has been the single biggest driver of refinery investment for decades. Low sulphur fuel standards have increased the demand for hydrogen and hydroprocessing capacity, while carbon and efficiency considerations are reshaping how refiners think about their product slate.',
          'For traders, quality is a contractual matter. Bills of lading, certificates of analysis and independent inspection govern whether a cargo is accepted. A small excursion above a specification limit can turn a profitable cargo into a rejected one, which is why disciplined sampling and testing remain fundamental.',
        ],
      },
    ],
    perspective:
      'This page is general industry education. CIVENA ENERGY does not currently supply or trade petroleum products; any future offering would be described in separate commercial documentation.',
    related: ['oil-refining', 'petrochemicals', 'energy-logistics'],
    sources: [
      { label: 'U.S. Energy Information Administration — Petroleum products', href: 'https://www.eia.gov/energyexplained/oil-and-petroleum-products/' },
      { label: 'ASTM International — Petroleum product standards', href: 'https://www.astm.org/' },
      { label: 'International Maritime Organization — Marine fuel regulations', href: 'https://www.imo.org/' },
      { label: 'International Energy Agency — Oil 2024 and product demand', href: 'https://www.iea.org/reports/oil-2024' },
    ],
    faqs: [
      {
        question: 'What is ultra-low sulphur diesel?',
        answer: 'Ultra-low sulphur diesel is a diesel fuel with a sulphur content limited to a very small fraction of a percent, typically 10 parts per million or less. It is required in many road-fuel markets to protect emissions-control systems.',
      },
      {
        question: 'What is the difference between Jet A and Jet A-1?',
        answer: 'Both are kerosene-based aviation turbine fuels. Jet A-1 has a lower freezing point and is the standard for international flights, whereas Jet A has a higher freezing point and is used mainly in specific domestic markets.',
      },
      {
        question: 'Why is naphtha important?',
        answer: 'Naphtha is a light petroleum fraction used as petrochemical feedstock and as a gasoline blend component. Its market value depends heavily on the interaction between petrochemical demand and gasoline blending economics.',
      },
    ],
  },
  {
    slug: 'petrochemicals',
    title: 'Petrochemicals',
    tagline: 'The molecules behind modern materials.',
    excerpt:
      'How ethane, propane, naphtha and other streams become ethylene, propylene, polymers and the chemical building blocks of global manufacturing.',
    image: '/images/petrochemicals.webp',
    imageAlt: 'A large petrochemical complex with cracking towers and storage spheres at blue hour',
    metaTitle: 'Petrochemicals Industry | Feedstocks, Olefins & Polymers | CIVENA ENERGY',
    metaDescription:
      'Explore the petrochemical industry with CIVENA ENERGY: methane and naphtha feedstocks, steam cracking, olefins, aromatics, polymers and Gulf petrochemical capacity.',
    primaryKeyword: 'petrochemical industry',
    searchIntent: 'Informational — chemical, commercial and engineering readers exploring petrochemical fundamentals',
    keywords: [
      'petrochemical industry',
      'petrochemicals',
      'ethylene production',
      'petrochemical feedstocks',
      'Gulf petrochemicals',
    ],
    overview: [
      'Petrochemicals are the chemical derivatives of petroleum and natural gas. They surround us in packaging, clothing, medical equipment, electronics, vehicles and construction materials. For oil-producing regions, petrochemicals represent a strategic route to capture more value from each hydrocarbon molecule.',
      'CIVENA ENERGY examines petrochemicals through the lens of feedstock advantage, plant technology and global trade. We explain how gas-based and liquid-based routes differ, and why the Persian Gulf has become a cornerstone of world polymer supply.',
    ],
    highlights: [
      {
        title: 'Feedstock pathways',
        description: 'Ethane and natural gas versus naphtha and liquid feedstocks, and how each changes product yields.',
      },
      {
        title: 'Steam cracking and derivatives',
        description: 'The core chemistry behind ethylene, propylene, butadiene and aromatics.',
      },
      {
        title: 'Gulf petrochemicals',
        description: 'Integrated complexes that pair low-cost energy with proximity to Asian growth markets.',
      },
    ],
    sections: [
      {
        heading: 'Feedstocks: Gas versus Liquids',
        paragraphs: [
          'Petrochemical producers choose between gas-based feedstocks, such as ethane and propane, and liquid feedstocks such as naphtha and gas oil. Ethane cracking produces a high yield of ethylene with fewer by-products, making it highly competitive for polyethylene production where ethane is abundant and inexpensive.',
          'Naphtha cracking yields a broader slate of ethylene, propylene, butadiene and aromatics, which supports a more diversified portfolio of plastics and synthetic rubber. Oil-linked naphtha prices make liquid cracking more sensitive to crude oil markets, while gas-linked ethane economics depend more on domestic gas allocation and pricing.',
        ],
      },
      {
        heading: 'The Core Olefins and Aromatics',
        paragraphs: [
          'Steam crackers use high temperatures and steam to break hydrocarbon chains into smaller unsaturated molecules. Ethylene is the largest-volume petrochemical intermediate, used to make polyethylene, ethylene glycol, vinyl chloride and many other products. Propylene feeds polypropylene, acrylonitrile and propylene oxide. Butadiene is a key synthetic rubber monomer.',
          'Aromatics, including benzene, toluene and xylenes, come primarily from catalytic reforming and naphtha cracking. Para-xylene is the feed for purified terephthalic acid and polyester, tying petrochemical demand directly to the textiles and packaging industries. Methanol and ammonia are also produced from natural gas, adding fertiliser and fuel applications to the petrochemical frontier.',
        ],
      },
      {
        heading: 'Integrated Complexes and Global Trade',
        paragraphs: [
          'Modern petrochemical complexes are integrated with refineries, gas processing plants and utilities. Co-location allows heat integration, shared infrastructure and efficient use of by-products. In the Persian Gulf, large integrated complexes benefit from advantaged feedstock, port access and proximity to fast-growing Asian markets.',
          'Global petrochemical markets are cyclical. Capacity additions in one region can depress polymer margins worldwide, while feedstock availability, logistics and tariffs reshape trade flows. Companies that monitor the entire chain — from gas allocation to polymer trade — are better prepared for these cycles.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY does not currently own or operate petrochemical plants and does not market chemical products. This page is an educational industry resource.',
    related: ['oil-refining', 'petroleum-products', 'energy-trading'],
    sources: [
      { label: 'International Energy Agency — Petrochemicals', href: 'https://www.iea.org/energy-system/industry/petrochemicals' },
      { label: 'U.S. Energy Information Administration — Hydrocarbon gas liquids explained', href: 'https://www.eia.gov/energyexplained/hydrocarbon-gas-liquids/' },
      { label: 'American Chemistry Council — Industry statistics', href: 'https://www.americanchemistry.com/chemistry-in-america/data-industry-statistics' },
      { label: 'International Energy Agency — The Future of Petrochemicals', href: 'https://www.iea.org/reports/the-future-of-petrochemicals' },
    ],
    faqs: [
      {
        question: 'What is the main feedstock for petrochemicals?',
        answer: 'Petrochemicals are made from natural gas liquids such as ethane and propane, and from liquid refinery streams such as naphtha. The choice depends on regional availability, price and the desired product mix.',
      },
      {
        question: 'What is ethylene used for?',
        answer: 'Ethylene is the most widely produced organic chemical. It is used in polyethylene plastics, ethylene glycol for polyester and antifreeze, vinyl chloride for PVC, and many other intermediates.',
      },
      {
        question: 'Why is the Persian Gulf important for petrochemicals?',
        answer: 'The region combines large associated gas and NGL supplies with integrated refining-petrochemical complexes, port infrastructure and close proximity to major Asian consumer markets.',
      },
    ],
  },
  {
    slug: 'oil-gas-infrastructure',
    title: 'Oil & Gas Infrastructure',
    tagline: 'The steel backbone of energy supply.',
    excerpt:
      'Pipelines, terminals, storage, processing plants and marine loading systems — the infrastructure that turns reserves into reliable supply.',
    image: '/images/oil-gas-infrastructure.webp',
    imageAlt: 'Large petroleum pipelines crossing a desert landscape at golden hour',
    metaTitle: 'Oil & Gas Infrastructure | Pipelines, Terminals & Storage | CIVENA ENERGY',
    metaDescription:
      'Understand oil and gas infrastructure: upstream facilities, pipelines, pump stations, storage terminals, export jetties and how infrastructure shapes energy security.',
    primaryKeyword: 'oil and gas infrastructure',
    searchIntent: 'Informational — engineers, investors and analysts studying the midstream and downstream asset base',
    keywords: [
      'oil and gas infrastructure',
      'oil storage terminals',
      'oil export terminals',
      'petroleum pipelines',
      'Middle East energy infrastructure',
    ],
    overview: [
      'Infrastructure is the physical layer that connects a reservoir to a refinery, a refinery to a port, and a port to an end user. It is capital-intensive, long-lived and geographically fixed, which makes it a decisive factor in energy security and market access.',
      'CIVENA ENERGY covers the design logic and operational significance of oil and gas infrastructure: why export routes are diversified, how terminals manage large flows, and what makes pipeline and storage projects bankable.',
    ],
    highlights: [
      {
        title: 'Pipelines and pump stations',
        description: 'Onshore and offshore transmission systems, capacity bottlenecks and integrity management.',
      },
      {
        title: 'Terminals and storage',
        description: 'Tank farms, blending headers, metering and the difference between commercial and strategic stock.',
      },
      {
        title: 'Export and import systems',
        description: 'Marine loading arms, single-point moorings, LNG terminals and port logistics.',
      },
    ],
    sections: [
      {
        heading: 'Upstream and Midstream Foundations',
        paragraphs: [
          'Upstream infrastructure includes wellheads, gathering networks, separation facilities and produced-water treatment. Onshore, gathering lines bring crude and gas to central processing facilities; offshore, subsea flowlines connect platforms to shore or to floating production units. Reliable separation and dehydration are essential before hydrocarbons enter a transmission system.',
          'Midstream assets move processed crude, condensate, natural gas and products. Crude pipelines operate at high pressure with pump stations, metering skids and inspection gauges along the route. Natural gas transmission requires compressor stations to maintain pressure and usually passes through treatment to meet pipeline gas specifications and remove water and hydrogen sulphide.',
        ],
      },
      {
        heading: 'Storage and Export Terminals',
        paragraphs: [
          'Storage terminals buffer mismatches between production, transport and demand. Tank farms hold crude or products in tanks of varying capacity, with pipelines, manifolds and blending systems connecting them to loading or shipping. Floating roof tanks are common for volatile hydrocarbons to control vapour losses.',
          'Marine export terminals are the interface between land and sea. Depending on draft and volumes, they may use jetties, piled berths, conventional loading arms or single-point moorings that allow loading through floating hoses. Metering accuracy, tanker scheduling and safety zoning are critical because a single berth can handle a very large share of a country’s exports.',
        ],
      },
      {
        heading: 'Resilience and Infrastructure Risk',
        paragraphs: [
          'Infrastructure risk can come from technical failure, weather, cyber incidents or geopolitical events. Strategic diversification often includes multiple export outlets, bypass pipelines, mobile storage and reserve inventories. Redundancy is expensive, but it is cheaper than losing access to a market for an extended period.',
          'Aging assets require integrity management based on inspection, corrosion control and risk-based maintenance. Digital monitoring, drone surveys and pipeline leak detection have made infrastructure safer and more transparent, but the fundamental requirement remains disciplined engineering and operating culture.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY does not own, operate or provide engineering services for oil and gas infrastructure. This page is intended for general industry understanding and does not describe assets of CIVENA ENERGY.',
    related: ['energy-logistics', 'crude-oil', 'energy-trading'],
    sources: [
      { label: 'U.S. Energy Information Administration — Oil and natural gas infrastructure', href: 'https://www.eia.gov/energyexplained/' },
      { label: 'International Energy Agency — Energy infrastructure and investment', href: 'https://www.iea.org/reports/world-energy-investment-2024' },
      { label: 'American Petroleum Institute — Pipeline and storage standards', href: 'https://www.api.org/' },
      { label: 'Pipeline and Hazardous Materials Safety Administration', href: 'https://www.phmsa.dot.gov/' },
    ],
    faqs: [
      {
        question: 'What is midstream infrastructure?',
        answer: 'Midstream covers the transportation, storage and processing of crude oil, natural gas and natural gas liquids between production sites and refineries, exporters or end users. Pipelines, tank farms and export terminals are typical midstream assets.',
      },
      {
        question: 'What is a single-point mooring?',
        answer: 'A single-point mooring is an offshore loading system where a vessel connects to a floating buoy and can rotate around it while loading through flexible hoses. It allows very large tankers to load without a deep-water jetty.',
      },
      {
        question: 'Why is storage important for energy security?',
        answer: 'Storage absorbs supply and demand shocks, supports maintenance and shipping schedules, and provides reserves for emergencies. Strategic and commercial stocks both contribute to energy security.',
      },
    ],
  },
  {
    slug: 'energy-logistics',
    title: 'Energy Logistics',
    tagline: 'Moving molecules across oceans on time.',
    excerpt:
      'Tankers, pipelines, rail and terminals working as one system — the logistics that determine delivered cost, reliability and market reach.',
    image: '/images/energy-logistics.webp',
    imageAlt: 'Aerial view of crude oil tankers moored at a deep-water export terminal',
    metaTitle: 'Energy Logistics | Oil Tanker Transportation & Supply Chain | CIVENA ENERGY',
    metaDescription:
      'Explore energy logistics: crude oil tanker classes, freight rates, port operations, pipeline versus maritime transport, and global petroleum supply chain coordination.',
    primaryKeyword: 'oil tanker transportation',
    searchIntent: 'Informational — logistics, trading and operations readers interested in maritime energy transport',
    keywords: [
      'oil tanker transportation',
      'energy logistics',
      'petroleum supply chain',
      'oil export terminals',
      'crude oil freight',
    ],
    overview: [
      'Energy logistics is the art of moving large volumes of hazardous products safely, cheaply and on schedule. Maritime transport dominates international trade, with pipelines serving continental and regional routes and rail or road handling niche flows.',
      'CIVENA ENERGY examines the logistics chain from producer terminal to discharge port: vessel selection, voyage planning, chartering economics and port operations. It is a field where small efficiency gains compound across millions of barrels.',
    ],
    highlights: [
      {
        title: 'Tanker classes and trade lanes',
        description: 'Aframax, Suezmax and VLCC economics across the Persian Gulf, Indian Ocean and beyond.',
      },
      {
        title: 'Freight and voyage economics',
        description: 'Worldscale, time-charter equivalents, fuel consumption and port waiting time.',
      },
      {
        title: 'Terminal and port operations',
        description: 'Berth scheduling, loading rates, demurrage and inspection at the ship-shore interface.',
      },
    ],
    sections: [
      {
        heading: 'Maritime Transport: The Backbone',
        paragraphs: [
          'Crude oil is moved in specialized tankers classified by size. Aframax vessels serve short-haul and medium routes, Suezmax tankers are constrained by the Suez Canal, and very large crude carriers (VLCCs) dominate long-haul cargoes from the Persian Gulf to Asia and the Atlantic basin. Product tankers are smaller, with segmented tanks and coated cargo systems suited to refined fuels and chemicals.',
          'Vessel selection is driven by cargo size, port depth, discharge constraints and freight economics. A VLCC offers low per-barrel transport cost on long routes, but only if both loading and discharge ports can accommodate it. Many Persian Gulf terminals were purpose-built for VLCC loading through offshore jetties and single-point moorings.',
        ],
      },
      {
        heading: 'Freight Markets and Voyage Costs',
        paragraphs: [
          'Tanker freight is a volatile market. Rates are quoted in Worldscale points for crude voyages, referenced to a standard flat rate for each route. Bunker fuel costs, vessel availability, sanctions and canal or strait congestion all feed quickly into freight rates.',
          'For a trader, freight is not an afterthought. The delivered cost of a cargo is the crude price plus freight and insurance. When freight spikes, distant suppliers become less competitive and regional trade reshuffles. This is why Persian Gulf exporters watch ship availability and marine insurance closely.',
        ],
      },
      {
        heading: 'Ports, Storage and Supply-Chain Coordination',
        paragraphs: [
          'Modern terminals coordinate tanker arrivals with pipeline or refinery schedules using nomination systems, berth planning and real-time inventory data. Demurrage charges apply when a vessel waits beyond agreed laytime, creating strong incentives to avoid mismatches between vessel and shore.',
          'Disruption planning is equally important. Weather, equipment failure or geopolitical tension can close a loading berth, forcing cargoes to alternative terminals or buyers to draw on inventory elsewhere. Robust logistics networks combine physical flexibility with clear communication across producers, shipowners and buyers.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY does not own or operate vessels, terminals or logistics assets. This page is provided for general industry education.',
    related: ['oil-gas-infrastructure', 'energy-trading', 'crude-oil'],
    sources: [
      { label: 'U.S. Energy Information Administration — Oil tanker freight and shipping', href: 'https://www.eia.gov/todayinenergy/' },
      { label: 'International Maritime Organization — Maritime safety and environmental rules', href: 'https://www.imo.org/' },
      { label: 'International Energy Agency — Oil market and trade data', href: 'https://www.iea.org/topics/oil' },
      { label: 'Energy Institute — Statistical review of world energy', href: 'https://www.energyinst.org/statistical-review' },
    ],
    faqs: [
      {
        question: 'What is a VLCC?',
        answer: 'A very large crude carrier is a tanker typically capable of carrying around two million barrels of crude oil. VLCCs are the workhorse of long-haul crude trade, especially from the Persian Gulf to Asia.',
      },
      {
        question: 'What does Worldscale mean?',
        answer: 'Worldscale is a freight-rate reference system used in tanker chartering. Rates are expressed as a percentage of a standard flat rate for a given route, allowing comparison across different voyages and market conditions.',
      },
      {
        question: 'What is demurrage in oil shipping?',
        answer: 'Demurrage is a charge paid by the charterer when a vessel is delayed beyond the agreed laytime for loading or discharge. It compensates the shipowner for the extra time the vessel is tied up.',
      },
    ],
  },
  {
    slug: 'energy-trading',
    title: 'International Energy Trade',
    tagline: 'Contracts, risk and the architecture of global flows.',
    excerpt:
      'How physical and financial energy markets interact: trade flows, pricing mechanisms, risk management and the institutions that keep commerce moving.',
    image: '/images/energy-trading.webp',
    imageAlt: 'Major oil export terminal at golden hour with storage tanks and a docked tanker',
    metaTitle: 'International Energy Trade | Global Oil Trade & Risk | CIVENA ENERGY',
    metaDescription:
      'Understand international energy trade: crude and product trade flows, physical versus financial markets, hedging, pricing and global energy security.',
    primaryKeyword: 'international oil trade',
    searchIntent: 'Informational — commercial and policy readers exploring how global oil and energy trade works',
    keywords: [
      'international oil trade',
      'global energy markets',
      'international energy trade',
      'energy trading',
      'global energy security',
    ],
    overview: [
      'International energy trade is a vast, interconnected marketplace where physical cargoes and financial contracts meet. Producers, refiners, traders, shipping companies, banks and exchanges all play distinct roles, and their interactions determine where energy flows and at what price.',
      'CIVENA ENERGY covers the structure of energy trade as an analytical discipline: how deals are structured, how risk is managed and how trade routes respond to policy, price and geopolitical shifts.',
    ],
    highlights: [
      {
        title: 'Physical vs financial markets',
        description: 'Spot, term, futures, forwards and swaps — and how they connect to actual cargoes.',
      },
      {
        title: 'Trade finance and risk',
        description: 'Letters of credit, credit risk, sanctions compliance and the operational discipline behind every shipment.',
      },
      {
        title: 'Global flow patterns',
        description: 'How the Persian Gulf, Atlantic basin and Asia-Pacific markets interact through trade.',
      },
    ],
    sections: [
      {
        heading: 'How Physical Energy Trade Works',
        paragraphs: [
          'A physical crude cargo begins with a production allocation, moves through a loading terminal and is sold either on a spot basis or under a term contract. Spot trades are negotiated around benchmark prices and differentials, while term contracts set volumes, quality and pricing formulas over longer periods.',
          'Once a deal is agreed, operations teams arrange shipping, inspection, insurance and payment. Documentary trade instruments, including letters of credit, help manage payment risk across borders. Independent inspectors verify quantity and quality at the load port, and the bill of lading serves as a key title document.',
        ],
      },
      {
        heading: 'Financial Markets and Hedging',
        paragraphs: [
          'Financial energy markets allow participants to hedge price risk. Crude futures such as Brent and WTI, refined product futures, and swaps are traded on exchanges or over the counter. A refiner might hedge the crude it buys and the products it sells to protect margins; an airline hedges jet fuel costs; a producer locks in revenue.',
          'Financial contracts are generally cash-settled or physically deliverable and usually reference specific delivery periods and quality specifications. Basis risk remains because physical crudes and products rarely match the benchmark exactly. Effective risk management requires understanding both the paper and physical sides of the market.',
        ],
      },
      {
        heading: 'Geopolitics, Policy and Energy Security',
        paragraphs: [
          'Energy trade is shaped by policy: tariffs, sanctions, export controls, environmental regulation and strategic stock releases all move markets. Chokepoints such as the Strait of Hormuz and the Strait of Malacca underscore why diversification of supply routes remains a priority for importing nations.',
          'Global energy security is a shared interest. Transparent market data, reliable shipping lanes, investment in infrastructure and cooperation among producers and consumers all support stability. CIVENA ENERGY contributes to this conversation through clear, non-promotional analysis of how energy markets function.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY is not a registered broker, dealer or commodity trading firm and does not execute trades or provide investment advice. This page is for general education about energy trade.',
    related: ['crude-oil', 'energy-logistics', 'market-intelligence'],
    sources: [
      { label: 'U.S. Energy Information Administration — International energy data', href: 'https://www.eia.gov/international/overview/world' },
      { label: 'OPEC — Monthly oil market report', href: 'https://www.opec.org/opec_web/en/publications/338.htm' },
      { label: 'International Energy Agency — Oil market outlook', href: 'https://www.iea.org/reports/oil-market-report' },
      { label: 'CME Group — Energy futures and options', href: 'https://www.cmegroup.com/markets/energy.html' },
    ],
    faqs: [
      {
        question: 'What is the difference between spot and term trading?',
        answer: 'Spot trades cover individual cargoes for near-term delivery, usually priced at the time of the trade. Term contracts cover agreed volumes over months or years, often using a pricing formula linked to a benchmark.',
      },
      {
        question: 'How do oil producers hedge?',
        answer: 'Producers can use futures, swaps or options to lock in prices for future output. This reduces revenue uncertainty but may limit upside if prices rise.',
      },
      {
        question: 'Why is the Strait of Hormuz important?',
        answer: 'A large share of the world’s seaborne crude oil passes through the Strait of Hormuz, making it one of the most strategically important maritime chokepoints for global energy trade.',
      },
    ],
  },
  {
    slug: 'market-intelligence',
    title: 'Energy Market Intelligence',
    tagline: 'Signal, context and clarity in noisy markets.',
    excerpt:
      'Research, data discipline and structured analysis that help decision-makers interpret supply, demand, inventories and geopolitics without hype.',
    image: '/images/market-intelligence.webp',
    imageAlt: 'Operators monitoring process screens inside a modern refinery control room at night',
    metaTitle: 'Energy Market Intelligence | Oil Market Analysis | CIVENA ENERGY',
    metaDescription:
      'Energy market intelligence from CIVENA ENERGY: how oil analysts read supply and demand balances, inventories, OPEC policy, refinery margins and geopolitical risk.',
    primaryKeyword: 'energy market intelligence',
    searchIntent: 'Informational — analysts, traders and executives seeking structured market analysis frameworks',
    keywords: [
      'energy market intelligence',
      'oil market analysis',
      'global energy markets',
      'petroleum supply chain',
      'energy market research',
    ],
    overview: [
      'Energy markets generate an enormous volume of data and opinion. The challenge for decision-makers is not access to information but the ability to separate durable signals from temporary noise. Good market intelligence combines quantitative balances with structural understanding and explicit uncertainty.',
      'CIVENA ENERGY’s market intelligence offering is editorial at its core: we explain frameworks, track verifiable public data and label our assumptions. We do not publish fabricated statistics, speculative price targets or unverifiable claims.',
    ],
    highlights: [
      {
        title: 'Supply and demand balances',
        description: 'How production, refinery runs, inventories and consumption estimates fit together.',
      },
      {
        title: 'Macro and policy context',
        description: 'Why central-bank policy, sanctions, tariffs and shipping rules ripple into energy prices.',
      },
      {
        title: 'Structured scenario thinking',
        description: 'Framing base, bullish and bearish cases with explicit triggers and invalidation points.',
      },
    ],
    sections: [
      {
        heading: 'Reading the Oil Market',
        paragraphs: [
          'Oil market analysis begins with the balance: supply minus demand equals the change in inventories. Supply includes crude production, natural gas liquids and biofuels; demand includes transport fuels, petrochemical feedstocks, industry and power generation. Inventories held in commercial tanks and strategic reserves act as the buffer that absorbs imbalances.',
          'Price is the signal that clears the market. When inventories fall below comfortable levels, prices and time spreads tend to firm, encouraging supply and discouraging discretionary consumption. When stocks build, the opposite occurs. Analysts watch these signals alongside refinery margins, freight rates and futures curves.',
        ],
      },
      {
        heading: 'OPEC, Policy and Geopolitics',
        paragraphs: [
          'OPEC and the wider OPEC+ group influence supply by coordinating production targets. Their decisions interact with non-OPEC supply growth, demand trends and compliance among members. Understanding the group’s policy logic helps explain why markets react to meetings even when no immediate volume change is announced.',
          'Geometry and policy matter as much as geology. Shipping chokepoints, sanctions regimes, export infrastructure and strategic reserves influence how quickly barrels can reach buyers. Scenario analysis that maps these dependencies is far more useful than a single-point forecast.',
        ],
      },
      {
        heading: 'Data Discipline and Editorial Standards',
        paragraphs: [
          'Reliable intelligence is transparent about its sources and its limits. Primary data from statistical agencies and international organisations should be distinguished from commercial estimates and from editorial interpretation. Where data is delayed or revised, that should be stated rather than smoothed over.',
          'CIVENA ENERGY’s editorial standard is to label market commentary as analysis, not advice, and to date every publication. We avoid inventing figures, prices or production numbers. When a subject requires current market data, readers are directed to primary sources for the latest values.',
        ],
      },
    ],
    perspective:
      'CIVENA ENERGY’s insights are general information and analysis, not commercial offers or investment recommendations. The market intelligence function is currently editorial and research-oriented.',
    related: ['energy-trading', 'crude-oil', 'oil-refining'],
    sources: [
      { label: 'U.S. Energy Information Administration — Short-Term Energy Outlook', href: 'https://www.eia.gov/outlooks/steo/' },
      { label: 'International Energy Agency — Oil Market Report', href: 'https://www.iea.org/reports/oil-market-report' },
      { label: 'OPEC — Publications and statistics', href: 'https://www.opec.org/opec_web/en/publications/338.htm' },
      { label: 'Joint Organisations Data Initiative (JODI)', href: 'https://www.jodidata.org/' },
    ],
    faqs: [
      {
        question: 'What is energy market intelligence?',
        answer: 'Energy market intelligence is the systematic collection, analysis and interpretation of data about energy supply, demand, trade, prices and policy, intended to support informed commercial decisions.',
      },
      {
        question: 'What sources should be used for oil market data?',
        answer: 'Primary sources include the U.S. Energy Information Administration, the International Energy Agency, OPEC and the Joint Organisations Data Initiative. Commercial data providers and statistical offices also publish useful figures.',
      },
      {
        question: 'Does CIVENA ENERGY provide price forecasts?',
        answer: 'CIVENA ENERGY publishes educational analysis and frameworks, not price predictions or investment advice. Any scenario discussion is clearly labeled as illustrative.',
      },
    ],
  },
]

export function getBusinessArea(slug: string) {
  return businessAreas.find((area) => area.slug === slug)
}

export const businessSlugs = businessAreas.map((area) => area.slug)
