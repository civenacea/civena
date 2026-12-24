import type { RegionalMarket } from './types'

export const marketsUpdated = '2026-12-05'

export const regionalMarkets: RegionalMarket[] = [
  {
    slug: 'iran',
    name: 'Iran',
    shortName: 'Iran',
    image: '/images/refinery-night.webp',
    imageAlt: 'Illuminated refinery towers and pipe racks at night',
    eyebrow: 'Islamic Republic of Iran',
    summary:
      'A founding OPEC member with vast hydrocarbon resources, long-standing refining and petrochemical capability, and strategic frontage on the Persian Gulf and the Gulf of Oman.',
    metaTitle: 'Iran Oil Industry | Petroleum & Energy Market Profile | CIVENA ENERGY',
    metaDescription:
      'Iran oil industry overview: OPEC membership, crude and gas reserves, refining centres, Kharg Island export terminal, petrochemical sector and Persian Gulf energy geography.',
    primaryKeyword: 'Iran oil industry',
    searchIntent: 'Informational — readers seeking a factual overview of Iran’s petroleum sector and its regional role',
    keywords: ['Iran oil industry', 'Iran petroleum industry', 'Iran refining', 'Persian Gulf crude oil', 'Iran energy market'],
    intro: [
      'Iran sits at the centre of the Persian Gulf’s northern shore, with coastline on both the Persian Gulf and the Gulf of Oman near the Strait of Hormuz. Its energy sector combines very large proved oil and natural gas resources with an integrated domestic refining and petrochemical base that has been developed over more than a century.',
      'For international readers, Iran is best understood through three lenses: its resource base, its infrastructure and its position in regional trade. This profile is a reference overview compiled from public sources and is not affiliated with, or endorsed by, any Iranian government body or national oil company.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Founding member (1960)' },
      { label: 'Location', value: 'Northern Persian Gulf and Gulf of Oman coastline' },
      { label: 'Resource base', value: 'Large proved oil and natural gas reserves' },
      { label: 'Key export terminal', value: 'Kharg Island, Persian Gulf' },
      { label: 'Historic refining centre', value: 'Abadan, Khuzestan Province' },
      { label: 'Strategic waterway', value: 'Strait of Hormuz' },
    ],
    sections: [
      {
        heading: 'Upstream and Resource Base',
        paragraphs: [
          'Iran’s petroleum resources are concentrated in the Zagros fold belt and the offshore Persian Gulf basin. The Khuzestan region hosts major onshore fields, while offshore fields lie in shared waters of the central Persian Gulf. The South Pars gas field, shared with Qatar’s North Field, is the cornerstone of Iran’s natural gas production.',
          'Crude grades from the Iranian fields are generally medium-to-heavy and sour, and have historically been priced against regional benchmarks for buyers in Asia. Natural gas is a central part of the domestic energy mix and also feeds petrochemical and export projects.',
        ],
      },
      {
        heading: 'Refining and Petrochemicals',
        paragraphs: [
          'Iran’s refining network includes the historic Abadan refinery, one of the oldest still operating refineries in the region, together with large complexes at Bandar Abbas, Isfahan, Shazand and Tabriz. The system has been upgraded to improve domestic transport fuel quality and reduce fuel oil output.',
          'Petrochemical complexes, many clustered around coastal special economic zones with access to gas and ports, produce olefins, aromatics, polymers, urea and ammonia. These complexes are an important element of Iran’s non-oil economy and its ambition to add value to hydrocarbon molecules at home.',
        ],
      },
      {
        heading: 'Trade, Logistics and Regional Role',
        paragraphs: [
          'Iran’s principal crude export outlet is Kharg Island, connected to onshore fields by pipeline. Additional export infrastructure and terminal capacity has been developed further east along the coast. The Strait of Hormuz remains the critical artery for almost all seaborne exports from the Persian Gulf basin.',
          'International trade in Iranian energy has been shaped for years by sanctions and compliance requirements that affect shipping, insurance and banking. Readers evaluating the market should distinguish carefully between official statements, credible independent reporting and market rumour, and should seek current data from primary sources.',
        ],
      },
    ],
    hubs: [
      { name: 'Kharg Island', role: 'Principal crude oil export terminal in the Persian Gulf' },
      { name: 'Abadan', role: 'Historic refining complex in Khuzestan Province' },
      { name: 'Bandar Abbas', role: 'Coastal refining, petrochemical and port hub near the Strait of Hormuz' },
      { name: 'Asaluyeh', role: 'Gas processing and petrochemical centre serving South Pars' },
    ],
    outlook: [
      'Iran’s long-term energy outlook depends on investment in mature fields, gas processing capacity and end-use efficiency. Its geographic position between the Caspian Sea, Central Asia and the Persian Gulf gives it potential significance for regional gas trade and transit.',
      'This outlook is editorial context only. It is not a forecast of production, exports or prices.',
    ],
    related: ['iraq', 'qatar', 'uae'],
    sources: [
      { label: 'U.S. Energy Information Administration — Iran country analysis', href: 'https://www.eia.gov/international/analysis/country/IRN' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
      { label: 'International Energy Agency — Iran', href: 'https://www.iea.org/countries/iran' },
    ],
    faqs: [
      {
        question: 'Is Iran a member of OPEC?',
        answer: 'Yes. Iran is one of the five founding members of OPEC, which was established in Baghdad in 1960.',
      },
      {
        question: 'What is Iran’s main crude export terminal?',
        answer: 'Kharg Island in the Persian Gulf is Iran’s principal crude oil export terminal, connected by pipeline to onshore fields.',
      },
      {
        question: 'Why is the Strait of Hormuz important to Iran?',
        answer: 'The Strait of Hormuz is the maritime outlet for nearly all seaborne crude and product exports from the Persian Gulf, including Iran’s. It is the world’s most important oil chokepoint.',
      },
    ],
    map: {
      lat: 31.5,
      lng: 52.5,
      zoom: 5,
      pins: [
        { label: 'Tehran', lat: 35.69, lng: 51.39, kind: 'capital' },
        { label: 'Kharg Island export terminal', lat: 29.23, lng: 50.32, kind: 'hub' },
        { label: 'Abadan refinery', lat: 30.34, lng: 48.3, kind: 'hub' },
        { label: 'Bandar Abbas / Asaluyeh hub', lat: 27.19, lng: 56.28, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'iraq',
    name: 'Iraq',
    shortName: 'Iraq',
    image: '/images/storage-terminal.webp',
    imageAlt: 'Aerial view of a large oil storage tank farm at golden hour',
    eyebrow: 'Republic of Iraq',
    summary:
      'A founding OPEC member whose southern Basrah fields anchor large-scale crude exports through Persian Gulf terminals, with major gas potential still to be developed.',
    metaTitle: 'Iraq Petroleum Industry | Oil & Gas Market Profile | CIVENA ENERGY',
    metaDescription:
      'Iraq petroleum industry overview: OPEC founding membership, Basrah crude production, Persian Gulf export terminals, refining capacity, flared gas and energy development.',
    primaryKeyword: 'Iraq petroleum industry',
    searchIntent: 'Informational — readers looking for a factual profile of Iraq’s oil and gas sector',
    keywords: ['Iraq petroleum industry', 'Iraq oil industry', 'Basrah crude oil', 'Iraq refining', 'Middle East crude oil'],
    intro: [
      'Iraq holds some of the world’s largest proved oil reserves and has been a pivotal producer since the early twentieth century. Its modern export profile is dominated by southern fields around Basrah, which load crude through terminals in the northern Persian Gulf.',
      'The sector’s future hinges on infrastructure upgrades, water and gas management, and the development of associated gas that is currently partly flared. This profile is an independent reference summary drawn from public sources.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Founding member (1960)' },
      { label: 'Principal production region', value: 'Southern Iraq (Basrah area)' },
      { label: 'Main export outlet', value: 'Persian Gulf terminals near Basrah' },
      { label: 'Historic northern route', value: 'Kirkuk–Ceyhan pipeline to the Mediterranean' },
      { label: 'Resource profile', value: 'Very large proved crude oil reserves' },
      { label: 'Associated gas', value: 'Significant gas flaring reduction opportunity' },
    ],
    sections: [
      {
        heading: 'Southern Fields and Export Terminals',
        paragraphs: [
          'The southern fields of Rumaila, West Qurna, Majnoon and Zubair account for the majority of Iraq’s crude production. Their output is blended into Basrah Light and Basrah Heavy grades, which are marketed to refiners in Asia and Europe and priced against regional sour crude benchmarks.',
          'Exports leave through offshore terminals in the Persian Gulf, including the Basrah Oil Terminal and single-point moorings that can load very large crude carriers. Offshore pipeline and berth constraints, weather and maintenance can materially affect loading schedules, making logistics a central concern for buyers.',
        ],
      },
      {
        heading: 'Refining and Domestic Energy',
        paragraphs: [
          'Iraq’s refining system includes large facilities at Baiji in the north and Basrah in the south, along with smaller plants serving domestic demand. Refinery upgrades and new capacity have been priorities to reduce imports of transport fuels and improve domestic product quality.',
          'Electricity generation relies heavily on gas, and a significant share of associated gas from oil fields has historically been flared. Capture and processing of this gas is a major strategic priority for reducing flaring intensity and supporting power supply.',
        ],
      },
      {
        heading: 'Infrastructure and Investment Context',
        paragraphs: [
          'Iraq’s energy future depends on common infrastructure: water injection for reservoir pressure support, export pipeline expansion, storage and gas processing. These are capital-intensive projects with long lead times, and their progress is closely watched by international oil companies and investors.',
          'The northern export route via the Kirkuk–Ceyhan pipeline to Ceyhan on the Mediterranean coast has historically provided a second outlet. Its operational status has varied over time, underscoring the value of diversified export routes.',
        ],
      },
    ],
    hubs: [
      { name: 'Basrah', role: 'Southern oil hub and refining centre' },
      { name: 'Basrah Oil Terminal / Persian Gulf moorings', role: 'Primary crude export loading facilities' },
      { name: 'Baiji', role: 'Northern refining complex' },
      { name: 'Kirkuk–Ceyhan pipeline', role: 'Northern export route to the Mediterranean' },
    ],
    outlook: [
      'The central questions for Iraq are whether export and storage capacity can keep pace with production and whether gas capture can be accelerated to support domestic power. Improved infrastructure reliability would also reduce the operational volatility of export volumes.',
      'This outlook is editorial context, not a projection of future output or revenue.',
    ],
    related: ['iran', 'kuwait', 'saudi-arabia'],
    sources: [
      { label: 'U.S. Energy Information Administration — Iraq country analysis', href: 'https://www.eia.gov/international/analysis/country/IRQ' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
      { label: 'World Bank — Global Gas Flaring Reduction Partnership', href: 'https://www.worldbank.org/en/programs/gasflaringreduction' },
    ],
    faqs: [
      {
        question: 'What are the main Iraqi crude grades?',
        answer: 'Iraq’s principal export grades are Basrah Light and Basrah Heavy, sourced from southern fields and loaded through Persian Gulf terminals.',
      },
      {
        question: 'Where does Iraq export crude oil?',
        answer: 'Most Iraqi exports are loaded in the northern Persian Gulf at terminals near Basrah. A northern pipeline route to Ceyhan on the Mediterranean has also historically carried exports.',
      },
      {
        question: 'Why is associated gas flaring a focus in Iraq?',
        answer: 'Flaring wastes energy and produces emissions. Capturing associated gas from oil fields can supply power generation and reduce the need for gas imports, while lowering the sector’s emissions intensity.',
      },
    ],
    map: {
      lat: 32.0,
      lng: 44.5,
      zoom: 5,
      pins: [
        { label: 'Baghdad', lat: 33.31, lng: 44.36, kind: 'capital' },
        { label: 'Basrah oil hub', lat: 30.51, lng: 47.78, kind: 'hub' },
        { label: 'Basrah Oil Terminal (offshore)', lat: 29.75, lng: 48.75, kind: 'hub' },
        { label: 'Baiji refinery', lat: 34.93, lng: 43.49, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    image: '/images/energy-trading.webp',
    imageAlt: 'A major export terminal at golden hour with storage tanks and a docked tanker',
    eyebrow: 'Kingdom of Saudi Arabia',
    summary:
      'The largest crude oil exporter in the world, with a founding OPEC role, giant onshore and offshore fields, and a refining and petrochemical system integrated with export terminals on both coasts.',
    metaTitle: 'Saudi Arabia Oil Industry | Petroleum Market Profile | CIVENA ENERGY',
    metaDescription:
      'Saudi Arabia oil industry profile: OPEC founding member, Ghawar and Abqaiq, Ras Tanura export terminal, East–West pipeline, refining and petrochemicals and crude grades.',
    primaryKeyword: 'Saudi Arabia oil industry',
    searchIntent: 'Informational — readers wanting a factual overview of Saudi Arabia’s petroleum sector',
    keywords: ['Saudi Arabia oil industry', 'Saudi oil exports', 'Ras Tanura', 'Saudi Aramco', 'Middle East crude oil'],
    intro: [
      'Saudi Arabia is the largest exporter of crude oil in the world and the largest producer in OPEC. Its energy system is built around a small number of very large fields and processing facilities, connected to export terminals on the Persian Gulf and the Red Sea.',
      'The kingdom has invested heavily in refining and petrochemicals, and its national oil company, Saudi Aramco, publishes detailed public information about its operations. This profile draws only on public, verifiable facts.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Founding member (1960)' },
      { label: 'Global role', value: 'World’s largest crude oil exporter' },
      { label: 'Signature field', value: 'Ghawar' },
      { label: 'Key processing site', value: 'Abqaiq' },
      { label: 'Persian Gulf export terminal', value: 'Ras Tanura' },
      { label: 'Red Sea outlet', value: 'Yanbu, linked by the East–West pipeline' },
    ],
    sections: [
      {
        heading: 'Fields, Processing and Crude Grades',
        paragraphs: [
          'Saudi production is anchored by the Ghawar field and several large offshore and onshore fields. Crude is processed and stabilised at facilities such as Abqaiq before being transported to export terminals, refineries and storage. This centralised structure allows large volumes to be handled with high reliability.',
          'Saudi Aramco’s export grades include Arab Light, Arab Extra Light, Arab Medium and Arab Heavy. The slate is predominantly sour, and official selling prices for each grade are closely watched across Asia and Europe as indicators of demand for medium and heavy crude.',
          'The kingdom also produces substantial natural gas, which feeds power generation, seawater desalination, petrochemicals and industrial development.',
        ],
      },
      {
        heading: 'Export Infrastructure',
        paragraphs: [
          'Ras Tanura on the Persian Gulf is one of the largest crude export terminals in the world. Further south, additional terminals serve Gulf loading. On the Red Sea coast, the Yanbu area provides a second outlet connected by the East–West pipeline, reducing dependence on the Strait of Hormuz for some flows.',
          'The kingdom maintains strategic storage and has invested in pipeline interconnectivity. Infrastructure diversification is a deliberate policy objective, and the East–West corridor is a central part of it.',
        ],
      },
      {
        heading: 'Refining and Petrochemicals',
        paragraphs: [
          'Saudi Arabia combines domestic refineries with joint ventures and overseas investments, including refineries integrated with petrochemical plants at Jubail and Yanbu. These complexes convert crude and gas into fuels, polymers, methanol and other chemical products.',
          'The petrochemical sector benefits from low-cost gas feedstock and integrated logistics. Saudi producers are among the largest globally in methanol and olefins capacity, and they are increasingly focused on efficiency and product diversification.',
        ],
      },
    ],
    hubs: [
      { name: 'Ras Tanura', role: 'Major Persian Gulf crude oil export terminal' },
      { name: 'Abqaiq', role: 'Critical crude processing and stabilisation facility' },
      { name: 'Yanbu', role: 'Red Sea outlet with refining and petrochemical complexes' },
      { name: 'Jubail', role: 'Industrial and petrochemical city on the Persian Gulf' },
    ],
    outlook: [
      'Saudi energy policy balances its role as a swing producer with domestic energy transition and economic diversification programmes. The pace of upstream capacity expansion and investment in gas will shape both export capacity and domestic emissions intensity.',
      'This outlook is context for readers and is not a forecast of prices, volumes or policy outcomes.',
    ],
    related: ['uae', 'kuwait', 'qatar'],
    sources: [
      { label: 'U.S. Energy Information Administration — Saudi Arabia country analysis', href: 'https://www.eia.gov/international/analysis/country/SAU' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
      { label: 'Saudi Aramco — Public company reports', href: 'https://www.aramco.com/en/investors' },
    ],
    faqs: [
      {
        question: 'What are Saudi Arabia’s main crude oil grades?',
        answer: 'Saudi Arabia exports several sour grades, including Arab Light, Arab Extra Light, Arab Medium and Arab Heavy, each with a different density and sulphur profile.',
      },
      {
        question: 'What is the East–West pipeline?',
        answer: 'The East–West pipeline carries crude from the eastern oil-producing region to the Red Sea coast near Yanbu, providing an export route that does not depend on the Strait of Hormuz.',
      },
      {
        question: 'Why is Abqaiq important?',
        answer: 'Abqaiq is one of the world’s largest crude processing facilities, where sulphur is removed and crude is stabilised before export or refining.',
      },
    ],
    map: {
      lat: 24.5,
      lng: 46.5,
      zoom: 5,
      pins: [
        { label: 'Riyadh', lat: 24.71, lng: 46.68, kind: 'capital' },
        { label: 'Ras Tanura export terminal', lat: 26.64, lng: 50.16, kind: 'hub' },
        { label: 'Abqaiq processing', lat: 25.94, lng: 49.68, kind: 'hub' },
        { label: 'Yanbu (Red Sea)', lat: 24.09, lng: 38.06, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    image: '/images/energy-trading.webp',
    imageAlt: 'Major oil export terminal at golden hour with storage tanks and a docked tanker',
    eyebrow: 'United Arab Emirates',
    summary:
      'A major OPEC producer with large onshore and offshore fields, the Ruwais refining and petrochemical complex, and the Fujairah bunkering hub outside the Strait of Hormuz.',
    metaTitle: 'UAE Oil and Gas Industry | Petroleum Market Profile | CIVENA ENERGY',
    metaDescription:
      'UAE oil and gas industry overview: OPEC membership, ADNOC onshore and offshore fields, Ruwais refining complex, Jebel Dhanna exports and Fujairah bunkering.',
    primaryKeyword: 'UAE oil and gas industry',
    searchIntent: 'Informational — readers seeking a factual profile of the UAE petroleum sector',
    keywords: ['UAE oil and gas industry', 'UAE oil industry', 'Abu Dhabi oil', 'Ruwais refinery', 'Ruwais', 'Fujairah'],
    intro: [
      'The United Arab Emirates is a federation whose oil and gas resources are concentrated in Abu Dhabi, which holds the great majority of the country’s reserves and production capacity. The national oil company ADNOC manages most upstream activity and a growing downstream portfolio.',
      'The UAE combines large-scale production with an unusual logistics advantage: Fujairah, on the Gulf of Oman coast, provides a major bunkering and trading hub outside the Strait of Hormuz. This profile summarises public information on the sector.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Member of OPEC' },
      { label: 'Main producing emirate', value: 'Abu Dhabi' },
      { label: 'National oil company', value: 'ADNOC' },
      { label: 'Signature downstream hub', value: 'Ruwais' },
      { label: 'Bunkering hub', value: 'Fujairah, on the Gulf of Oman' },
      { label: 'Export terminals', value: 'Jebel Dhanna and offshore loading facilities' },
    ],
    sections: [
      {
        heading: 'Upstream Base',
        paragraphs: [
          'Abu Dhabi’s onshore fields, including the large Bab and Bu Hasa fields, produce the Murban grade, which is a light, sweet crude with its own futures contract. Offshore fields produce Lower Zakum, Upper Zakum and Umm Shaif grades, which are medium sour crudes.',
          'ADNOC has pursued capacity growth through partnerships and enhanced recovery projects, alongside investments in artificial intelligence and digital operations to improve reservoir management and safety.',
        ],
      },
      {
        heading: 'Downstream and Ruwais',
        paragraphs: [
          'The Ruwais industrial complex is the heart of Abu Dhabi’s downstream sector, integrating refining, petrochemicals and utilities. It produces fuels and petrochemical feedstock for export and domestic use. ADNOC has planned significant expansion at Ruwais, including a large-scale refinery and petrochemical project.',
          'Jebel Dhanna on the western coast serves as an export terminal connected by pipeline to the onshore fields, while Fujairah on the eastern coast is a leading global hub for marine fuel bunkering and storage. Storage capacity at Fujairah has strategic value because it sits outside the Strait of Hormuz.',
        ],
      },
      {
        heading: 'Regional and Global Position',
        paragraphs: [
          'The UAE is an important supplier to Asian refiners and sees itself as a bridge between the Gulf and global markets. Its crude benchmark, Murban, is traded on an exchange and has become a reference for light sour crude.',
          'Energy transition policy is also a priority: the UAE hosts the International Renewable Energy Agency and has invested in solar power, nuclear energy and hydrogen. Those developments sit alongside a strategic emphasis on maintaining hydrocarbon export capacity.',
        ],
      },
    ],
    hubs: [
      { name: 'Ruwais', role: 'Integrated refining and petrochemical complex' },
      { name: 'Jebel Dhanna', role: 'Crude export terminal on the western coast' },
      { name: 'Fujairah', role: 'Bunkering, storage and trading hub on the Gulf of Oman' },
      { name: 'Murban terminal (Jebel Dhanna)', role: 'Loading point for the Murban benchmark grade' },
    ],
    outlook: [
      'The UAE’s outlook centres on growing capacity, expanding downstream integration and maintaining its role as a reliable exporter. Fujairah’s strategic location and the development of Murban as a tradable benchmark are likely to reinforce the UAE’s influence on regional pricing.',
      'This outlook is editorial context, not investment guidance.',
    ],
    related: ['saudi-arabia', 'qatar', 'oman'],
    sources: [
      { label: 'U.S. Energy Information Administration — United Arab Emirates country analysis', href: 'https://www.eia.gov/international/analysis/country/ARE' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
      { label: 'ADNOC — Corporate information', href: 'https://www.adnoc.ae/en' },
    ],
    faqs: [
      {
        question: 'Is the UAE a member of OPEC?',
        answer: 'Yes. The United Arab Emirates is a member of OPEC and participates in OPEC+ production coordination.',
      },
      {
        question: 'Why is Fujairah strategically important?',
        answer: 'Fujairah lies on the Gulf of Oman coast outside the Strait of Hormuz. It is a major storage, bunkering and trading hub, giving the UAE an outlet independent of the Strait.',
      },
      {
        question: 'What is Murban crude?',
        answer: 'Murban is a light, sweet crude produced onshore in Abu Dhabi. It is exported mainly from Jebel Dhanna and has an exchange-traded futures contract.',
      },
    ],
    map: {
      lat: 24.3,
      lng: 54.5,
      zoom: 6,
      pins: [
        { label: 'Abu Dhabi', lat: 24.45, lng: 54.37, kind: 'capital' },
        { label: 'Ruwais complex', lat: 24.11, lng: 52.73, kind: 'hub' },
        { label: 'Jebel Dhanna terminal', lat: 24.18, lng: 52.59, kind: 'hub' },
        { label: 'Fujairah bunkering hub', lat: 25.12, lng: 56.33, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    shortName: 'Kuwait',
    image: '/images/refinery-night.webp',
    imageAlt: 'Illuminated refinery towers and pipe racks at night',
    eyebrow: 'State of Kuwait',
    summary:
      'A founding OPEC member with large conventional crude reserves, the Burgan field, Mina al-Ahmadi export infrastructure and a modern refining fleet led by Al-Zour.',
    metaTitle: 'Kuwait Petroleum Industry | Oil & Gas Market Profile | CIVENA ENERGY',
    metaDescription:
      'Kuwait petroleum industry overview: OPEC founding member, Burgan field, Mina al-Ahmadi export terminal, Al-Zour refinery, KPC structure and Persian Gulf crude exports.',
    primaryKeyword: 'Kuwait petroleum industry',
    searchIntent: 'Informational — readers seeking a factual overview of Kuwait’s oil and gas sector',
    keywords: ['Kuwait petroleum industry', 'Kuwait oil industry', 'Burgan field', 'Al-Zour refinery', 'Kuwait crude oil'],
    intro: [
      'Kuwait is a founding OPEC member and one of the world’s most significant crude producers per capita. Its economy and exports remain heavily anchored in petroleum, managed through the state-owned Kuwait Petroleum Corporation (KPC) and its subsidiaries.',
      'The country has modernised its downstream sector, notably with the Al-Zour refinery, and continues to invest in upstream capacity. This profile summarises publicly available information for readers of CIVENA ENERGY.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Founding member (1960)' },
      { label: 'Signature field', value: 'Burgan' },
      { label: 'Main export terminal', value: 'Mina al-Ahmadi' },
      { label: 'State oil company', value: 'Kuwait Petroleum Corporation (KPC)' },
      { label: 'Major new refinery', value: 'Al-Zour' },
      { label: 'Crude profile', value: 'Medium sour crude, with some heavy grades' },
    ],
    sections: [
      {
        heading: 'Upstream and Nature of the Resource',
        paragraphs: [
          'Kuwait’s oil production comes mainly from a small number of very large fields, of which Burgan is the most famous. The country also holds gas reserves, although natural gas production has historically been more limited than oil.',
          'The predominant export grade is Kuwait Export Crude, a medium sour grade sold mainly to Asian refiners. A heavy variant is also marketed. Because production is concentrated in a few large fields, reservoir management and water injection are central to sustaining output.',
        ],
      },
      {
        heading: 'Refining and Export Infrastructure',
        paragraphs: [
          'Kuwait’s refining system has been transformed by the Al-Zour refinery, one of the largest in the world, designed to produce low-sulphur fuels, including very low sulphur fuel oil. Its major export terminal, Mina al-Ahmadi, is a key node for crude and product exports, supported by other terminals along Kuwait’s coast.',
          'The country has also invested in infrastructure outside Kuwait through KPI (Kuwait Petroleum International), which operates refineries and service stations in Europe and Asia under the Q8 brand.',
        ],
      },
      {
        heading: 'Northern Gulf Dynamics',
        paragraphs: [
          'Kuwait shares offshore areas with Saudi Arabia in the Partitioned Neutral Zone, where production is shared and coordinated. Regional cooperation and infrastructure in the northern Persian Gulf are important to maintaining stable export flows.',
          'As with its neighbours, Kuwait is evaluating energy transition opportunities, including solar power and reduced flaring, alongside continued investment in oil and gas. The pace of these projects will influence both domestic emissions and long-term export capability.',
        ],
      },
    ],
    hubs: [
      { name: 'Mina al-Ahmadi', role: 'Principal crude and product export terminal' },
      { name: 'Burgan field', role: 'One of the world’s largest conventional oil fields' },
      { name: 'Al-Zour refinery', role: 'Large modern refinery producing low-sulphur fuels' },
      { name: 'Shuaiba / Mina Abdullah', role: 'Refining complex on the coast' },
    ],
    outlook: [
      'Kuwait’s policy agenda pairs upstream capacity growth with a cleaner downstream profile. The success of these investments, and the country’s ability to maintain reliable exports, will shape its regional position through the 2030s.',
      'This is editorial context, not a forecast.',
    ],
    related: ['saudi-arabia', 'iraq', 'iran'],
    sources: [
      { label: 'U.S. Energy Information Administration — Kuwait country analysis', href: 'https://www.eia.gov/international/analysis/country/KWT' },
      { label: 'OPEC — Member countries', href: 'https://www.opec.org/opec_web/en/about_us/25.htm' },
      { label: 'Kuwait Petroleum Corporation — Corporate information', href: 'https://www.kpc.com.kw/' },
    ],
    faqs: [
      {
        question: 'Is Kuwait a founding member of OPEC?',
        answer: 'Yes. Kuwait is one of the five founding members of OPEC, alongside Iran, Iraq, Saudi Arabia and Venezuela.',
      },
      {
        question: 'What is the Burgan field?',
        answer: 'Burgan is one of the largest conventional oil fields in the world and has been central to Kuwait’s crude oil production for decades.',
      },
      {
        question: 'Why is the Al-Zour refinery significant?',
        answer: 'Al-Zour is one of the largest refineries in the world and was designed to produce low-sulphur products, including very low sulphur fuel oil, improving Kuwait’s downstream competitiveness.',
      },
    ],
    map: {
      lat: 29.4,
      lng: 47.6,
      zoom: 7,
      pins: [
        { label: 'Kuwait City', lat: 29.38, lng: 47.99, kind: 'capital' },
        { label: 'Mina al-Ahmadi terminal', lat: 29.07, lng: 48.16, kind: 'hub' },
        { label: 'Al-Zour refinery', lat: 28.8, lng: 48.27, kind: 'hub' },
        { label: 'Burgan field', lat: 29.0, lng: 48.0, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    shortName: 'Qatar',
    image: '/images/lng-terminal.webp',
    imageAlt: 'Coastal LNG terminal with cryogenic storage tanks at blue hour',
    eyebrow: 'State of Qatar',
    summary:
      'A natural gas and LNG powerhouse built on the North Field, with a growing condensate and petrochemical sector and a refining base at Ras Laffan and Mesaieed.',
    metaTitle: 'Qatar Energy Industry | LNG & Oil Market Profile | CIVENA ENERGY',
    metaDescription:
      'Qatar energy industry overview: the North Field, Qatar’s LNG export leadership, Ras Laffan, Mesaieed, condensate and refining, and its role in global gas trade.',
    primaryKeyword: 'Qatar energy industry',
    searchIntent: 'Informational — readers seeking a factual overview of Qatar’s oil, gas and LNG sector',
    keywords: ['Qatar energy industry', 'Qatar LNG', 'North Field Qatar', 'Ras Laffan', 'Qatar oil industry'],
    intro: [
      'Qatar’s energy identity is defined by natural gas. The North Field, the world’s largest single non-associated natural gas field, gives Qatar a position among the leading LNG exporters globally. Oil and condensate production are smaller but commercially significant.',
      'Qatar left OPEC in 2019 while continuing to coordinate with other producers. This profile summarises public information about its gas and petroleum sector.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Former member (joined 1961, left 2019)' },
      { label: 'Signature asset', value: 'The North Field' },
      { label: 'Leading LNG export complex', value: 'Ras Laffan' },
      { label: 'Industrial port', value: 'Mesaieed' },
      { label: 'National energy company', value: 'QatarEnergy' },
      { label: 'Global position', value: 'Among the world’s largest LNG exporters' },
    ],
    sections: [
      {
        heading: 'The North Field and LNG',
        paragraphs: [
          'The North Field extends offshore in the Persian Gulf and is shared with Iran’s South Pars. Qatar has developed it in phases, supporting large-scale LNG production. Expansion programmes have been designed to increase liquefaction capacity substantially and to lower the emissions intensity of production.',
          'LNG from Ras Laffan is shipped globally, with a focus on long-term contracts in Europe and Asia. Because LNG trade requires long-term investment in ships, terminals and regasification, Qatar’s contracting strategy and its fleet expansion are closely watched indicators for global gas markets.',
        ],
      },
      {
        heading: 'Condensate, NGLs and Refining',
        paragraphs: [
          'North Field development also yields condensate and natural gas liquids, which are valuable refinery feedstocks and petrochemical raw materials. Qatar produces several condensate grades that are marketed internationally and processed in domestic and regional facilities.',
          'Qatar’s refining and petrochemical capacity is concentrated in industrial zones at Ras Laffan and Mesaieed, with integrated utilities and export jetties. These sites allow the country to capture value from gas liquids beyond the LNG chain.',
        ],
      },
      {
        heading: 'Strategy and Global Positioning',
        paragraphs: [
          'QatarEnergy invests across the value chain, including upstream expansion, LNG shipping, overseas exploration and downstream petrochemicals. The strategy is to remain a leading supplier of affordable, reliable gas while diversifying into higher-value derivatives.',
          'Qatar’s role in global energy is therefore less about crude oil and more about natural gas and its derivatives. Readers tracking the country should pay particular attention to LNG contracting, North Field expansion milestones and gas-to-liquids and petrochemical projects.',
        ],
      },
    ],
    hubs: [
      { name: 'Ras Laffan', role: 'LNG, condensate and gas-to-liquids industrial city' },
      { name: 'Mesaieed', role: 'Refining, petrochemical and industrial port area' },
      { name: 'The North Field', role: 'The world’s largest non-associated gas field' },
      { name: 'Doha', role: 'National capital and commercial centre' },
    ],
    outlook: [
      'The North Field expansion is one of the largest energy projects in the world. Its delivery will shape global LNG supply balances, and Qatar’s ability to balance gas growth with emissions reduction will influence its long-term market position.',
      'This outlook is editorial context, not an investment recommendation.',
    ],
    related: ['uae', 'saudi-arabia', 'iran'],
    sources: [
      { label: 'U.S. Energy Information Administration — Qatar country analysis', href: 'https://www.eia.gov/international/analysis/country/QAT' },
      { label: 'International Energy Agency — Gas market reports', href: 'https://www.iea.org/topics/natural-gas' },
      { label: 'QatarEnergy — Corporate information', href: 'https://www.qatarenergy.qa/en/Pages/default.aspx' },
    ],
    faqs: [
      {
        question: 'Is Qatar still a member of OPEC?',
        answer: 'No. Qatar joined OPEC in 1961 and withdrew in January 2019 to focus on natural gas development.',
      },
      {
        question: 'Why is the North Field important?',
        answer: 'The North Field is the world’s largest single non-associated natural gas field. Its development underpins Qatar’s position as a leading global LNG exporter.',
      },
      {
        question: 'What does Qatar export besides LNG?',
        answer: 'Qatar exports condensate, natural gas liquids, refined products, petrochemicals and helium. These streams add value to its gas-dominated resource base.',
      },
    ],
    map: {
      lat: 25.6,
      lng: 51.3,
      zoom: 7,
      pins: [
        { label: 'Doha', lat: 25.29, lng: 51.53, kind: 'capital' },
        { label: 'Ras Laffan LNG complex', lat: 25.9, lng: 51.55, kind: 'hub' },
        { label: 'Mesaieed industrial port', lat: 24.99, lng: 51.55, kind: 'hub' },
        { label: 'North Field (offshore)', lat: 26.2, lng: 51.35, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    shortName: 'Bahrain',
    image: '/images/refinery-night.webp',
    imageAlt: 'Illuminated refinery towers and pipe racks at night',
    eyebrow: 'Kingdom of Bahrain',
    summary:
      'The site of the first oil discovery in the Persian Gulf, with a historic refinery at Sitra, an aluminium-led industrial economy and a compact but strategically located energy sector.',
    metaTitle: 'Bahrain Energy Industry | Oil & Gas Market Profile | CIVENA ENERGY',
    metaDescription:
      'Bahrain energy industry overview: first oil discovery in the Gulf, Sitra refinery, Bahrain field, natural gas supply, aluminium smelting and regional energy context.',
    primaryKeyword: 'Bahrain oil industry',
    searchIntent: 'Informational — readers seeking a factual overview of Bahrain’s energy sector',
    keywords: ['Bahrain oil industry', 'Bahrain energy industry', 'Sitra refinery', 'Bahrain field', 'Persian Gulf oil'],
    intro: [
      'Bahrain holds a unique place in Gulf energy history: the Bahrain field was discovered in the early 1930s, making it the first oil field discovered in the Persian Gulf region. Production today is modest relative to its neighbours, but the kingdom maintains an important refining and industrial base.',
      'Bahrain is not an OPEC member. Its energy sector is closely tied to the region: crude is imported by pipeline for refining, while domestic gas supplies power and heavy industry. This profile summarises public information.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Non-OPEC' },
      { label: 'Historical note', value: 'First oil field discovered in the Persian Gulf region' },
      { label: 'Signature field', value: 'Bahrain field' },
      { label: 'Refinery', value: 'Sitra' },
      { label: 'Energy company', value: 'Bapco Energies' },
      { label: 'Industrial signature', value: 'Aluminium smelting and petrochemicals' },
    ],
    sections: [
      {
        heading: 'The Bahrain Field and Domestic Production',
        paragraphs: [
          'The Bahrain field produces crude oil associated with natural gas. Output has declined from historic highs, and enhanced recovery techniques have been applied to extend field life. Natural gas is used for power generation, desalination and industrial feedstock.',
          'Domestic crude is processed locally, while additional crude is imported from neighbouring Saudi Arabia by pipeline to supply the Sitra refinery. This makes Bahrain a distinctive case in the Gulf: a small producer with a significant refining and industrial base.',
        ],
      },
      {
        heading: 'Refining and Industrial Base',
        paragraphs: [
          'The Sitra refinery has supplied refined products domestically and to regional markets for decades, and has undergone modernisation to improve environmental performance and product quality. Refined products feed the local market, aviation, and the industrial cluster around Sitra and Alba.',
          'Aluminium Bahrain (Alba) is one of the world’s largest aluminium smelters and relies on natural gas and electricity from the Bahraini energy system. This industrial link makes the energy sector central to the kingdom’s economy and diversification strategy.',
        ],
      },
      {
        heading: 'Regional Role and Transition',
        paragraphs: [
          'Bahrain’s compact size and open economy make it a hub for regional finance and business services. Its energy strategy includes efforts to improve efficiency, develop renewables and explore for further hydrocarbons in and around the Bahrain field.',
          'As a non-OPEC producer, Bahrain’s influence on global oil prices is modest, but its refining and industrial links give it a meaningful role in regional trade and energy cooperation.',
        ],
      },
    ],
    hubs: [
      { name: 'Sitra refinery', role: 'Historic refining complex serving domestic and regional demand' },
      { name: 'Awali', role: 'Historic centre of the Bahrain field' },
      { name: 'Mina Salman', role: 'Commercial port supporting industrial imports' },
      { name: 'Alba industrial area', role: 'Aluminium smelting and industrial cluster' },
    ],
    outlook: [
      'Bahrain’s future depends on sustaining the Bahrain field, modernising its downstream assets and managing energy costs for its industrial base. Its strategic location close to the central Persian Gulf keeps it relevant to regional cooperation.',
      'This outlook is editorial context only.',
    ],
    related: ['saudi-arabia', 'qatar', 'kuwait'],
    sources: [
      { label: 'U.S. Energy Information Administration — Bahrain country analysis', href: 'https://www.eia.gov/international/analysis/country/BHR' },
      { label: 'Bapco Energies — Corporate information', href: 'https://www.bapcoenergies.com/' },
      { label: 'International Energy Agency — Energy statistics', href: 'https://www.iea.org/data-and-statistics' },
    ],
    faqs: [
      {
        question: 'Is Bahrain a member of OPEC?',
        answer: 'No. Bahrain is not a member of OPEC, although it is closely connected to the regional oil economy and participates in broader Gulf energy cooperation.',
      },
      {
        question: 'What is the history of oil in Bahrain?',
        answer: 'The Bahrain field was discovered in the early 1930s and is regarded as the first oil field discovered in the Persian Gulf region, marking the beginning of the Gulf’s oil era beyond Iran and Iraq.',
      },
      {
        question: 'Why does Bahrain refine imported crude?',
        answer: 'Bahrain’s domestic production is modest, so its Sitra refinery processes a combination of local crude and oil delivered by pipeline from Saudi Arabia.',
      },
    ],
    map: {
      lat: 26.1,
      lng: 50.55,
      zoom: 9,
      pins: [
        { label: 'Manama', lat: 26.23, lng: 50.59, kind: 'capital' },
        { label: 'Sitra refinery', lat: 26.15, lng: 50.62, kind: 'hub' },
        { label: 'Awali (Bahrain field)', lat: 26.0, lng: 50.51, kind: 'hub' },
      ],
    },
  },
  {
    slug: 'oman',
    name: 'Oman',
    shortName: 'Oman',
    image: '/images/persian-gulf-aerial.webp',
    imageAlt: 'Aerial view of a Gulf coastline and port at golden hour',
    eyebrow: 'Sultanate of Oman',
    summary:
      'A non-OPEC Gulf producer positioned on both the Persian Gulf–adjacent waters and the Arabian Sea, with crude exports from Mina al Fahal, LNG from Qalhat and a growing green-hydrogen agenda.',
    metaTitle: 'Oman Energy Market | Oil, LNG & Hydrogen Profile | CIVENA ENERGY',
    metaDescription:
      'Oman energy market overview: oil production, Mina al Fahal export terminal, LNG from Qalhat, Duqm special economic zone, solar and green hydrogen initiatives and regional role.',
    primaryKeyword: 'Oman energy market',
    searchIntent: 'Informational — readers looking for a factual overview of Oman’s oil, gas and emerging energy sector',
    keywords: ['Oman energy market', 'Oman oil industry', 'Oman LNG', 'Mina al Fahal', 'Oman hydrogen'],
    intro: [
      'Oman sits at the southeastern corner of the Arabian Peninsula, facing the Gulf of Oman and the Arabian Sea. Its oil fields are geographically more dispersed and technically more challenging than those of some neighbours, which has encouraged advanced enhanced oil recovery techniques.',
      'Unlike the smaller Gulf emirates, Oman’s coast extends well beyond the Persian Gulf, giving it port, logistics and energy links to both the Gulf and the Indian Ocean. This profile is an independent summary from public sources.',
    ],
    facts: [
      { label: 'OPEC status', value: 'Non-OPEC (participates in OPEC+ coordination)' },
      { label: 'Crude export terminal', value: 'Mina al Fahal' },
      { label: 'LNG export site', value: 'Qalhat, near Sur' },
      { label: 'Strategic port', value: 'Duqm, on the Arabian Sea' },
      { label: 'Energy company', value: 'OQ' },
      { label: 'Emerging sector', value: 'Solar and green hydrogen' },
    ],
    sections: [
      {
        heading: 'Upstream Oil and Gas',
        paragraphs: [
          'Oman’s oil production comes from fields in the interior, including clusters developed with enhanced oil recovery methods such as steam and polymer injection. Chemistry and geology make these fields technically demanding, and Oman has become a testbed for thermal and chemical EOR technologies.',
          'Natural gas is produced for LNG export, domestic power and industry. LNG from Qalhat has been exported since the early 2000s, with Asian buyers forming the core of the customer base.',
        ],
      },
      {
        heading: 'Ports and Energy Infrastructure',
        paragraphs: [
          'Mina al Fahal near Muscat is the main crude loading terminal, connected to fields by pipeline. The port of Sohar hosts refining and industrial capacity, while Duqm on the Arabian Sea is being developed as a strategic industrial and energy hub, including refining, storage and hydrogen projects.',
          'Oman’s coastline outside the Strait of Hormuz gives it a distinct logistical advantage: its ports can serve markets in the Indian Ocean directly and provide alternative supply routes that bypass the Strait.',
        ],
      },
      {
        heading: 'Energy Transition and Hydrogen',
        paragraphs: [
          'Oman has set out ambitious plans for renewable energy and green hydrogen, leveraging high solar and wind resources, large land availability and existing port infrastructure. Several consortium projects have been launched to produce hydrogen for export as ammonia and other carriers.',
          'At the same time, the country continues to invest in its oil and gas sector to support revenue and domestic energy needs. This dual strategy mirrors the wider Gulf approach of maintaining hydrocarbon exports while building new energy value chains.',
        ],
      },
    ],
    hubs: [
      { name: 'Mina al Fahal', role: 'Principal crude oil export terminal' },
      { name: 'Qalhat / Sur', role: 'LNG export complex' },
      { name: 'Sohar', role: 'Port, refining and industrial hub' },
      { name: 'Duqm', role: 'Special economic zone and emerging energy hub on the Arabian Sea' },
    ],
    outlook: [
      'Oman’s outlook is shaped by the balance between sustaining oil and gas production and building a green hydrogen export industry. If renewable hydrogen projects scale as planned, Duqm and Sohar could become significant nodes in the future low-carbon energy trade.',
      'This outlook is editorial context, not a forecast or investment advice.',
    ],
    related: ['uae', 'saudi-arabia', 'qatar'],
    sources: [
      { label: 'U.S. Energy Information Administration — Oman country analysis', href: 'https://www.eia.gov/international/analysis/country/OMN' },
      { label: 'International Energy Agency — Oman energy profile', href: 'https://www.iea.org/countries/oman' },
      { label: 'OQ — Corporate information', href: 'https://www.oq.com/en' },
    ],
    faqs: [
      {
        question: 'Is Oman a member of OPEC?',
        answer: 'No. Oman is not a member of OPEC, but it has participated in OPEC+ production coordination alongside other non-OPEC producers.',
      },
      {
        question: 'Where does Oman export crude oil from?',
        answer: 'Oman’s main crude export terminal is Mina al Fahal near Muscat. The country also operates the Duqm port and industrial zone on the Arabian Sea.',
      },
      {
        question: 'Why is Oman pursuing green hydrogen?',
        answer: 'Oman has strong solar and wind resources, available land and port infrastructure. It aims to produce and export green hydrogen and derivatives such as ammonia to diversify its economy.',
      },
    ],
    map: {
      lat: 21.5,
      lng: 56.5,
      zoom: 5,
      pins: [
        { label: 'Muscat', lat: 23.59, lng: 58.41, kind: 'capital' },
        { label: 'Mina al Fahal terminal', lat: 23.63, lng: 58.58, kind: 'hub' },
        { label: 'Qalhat LNG complex', lat: 22.55, lng: 59.52, kind: 'hub' },
        { label: 'Duqm', lat: 19.66, lng: 57.7, kind: 'hub' },
      ],
    },
  },
]

export function getMarket(slug: string) {
  return regionalMarkets.find((market) => market.slug === slug)
}

export const marketSlugs = regionalMarkets.map((market) => market.slug)
