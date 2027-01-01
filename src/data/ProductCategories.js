


const createProduct = (
  name,
  slug,
  shortDescription,
  description,
  longDescription,
  specifications = []
) => ({
  name,
  slug,
  image: `/images/products/${slug}.webp`,
  shortDescription,
  description,
  longDescription,
  specifications
});

const productCategories = [
  // 1. CABLES & WIRES
  {
    id: 1,
    name: "Cables & Wires",
    slug: "wires-cables",
    description: `Entoric Energy offers a range of electrical wires and cables designed for dependable power transmission and connectivity. Our range includes copper AC cables, aluminium service cables, copper earthing cables and other cable solutions. These products are suitable for various residential, commercial and industrial applications. Designed to support reliable electrical connections, they help meet different installation requirements. We focus on providing practical cable solutions for modern electrical infrastructure.`,
    image: "/images/products/wires.webp",

    products: [
      createProduct(
        "Solar DC Cables",
        "solar-dc-cables",
        "Reliable cables designed for solar photovoltaic installations.",
        `Entoric Energy Solar DC Cables are designed for dependable power transmission in solar PV systems. They provide electrical connectivity between solar panels and other components of a solar installation.

Their durable construction supports outdoor applications where cables may be exposed to sunlight, temperature variations and changing weather conditions. Proper cable selection helps maintain electrical safety and reliable system performance.`,
        `Solar DC cables play an important role in maintaining reliable electrical connectivity throughout photovoltaic systems. They connect solar modules with other system components and support consistent DC power transmission.

Their protective insulation and outer sheath are designed for outdoor applications where resistance to sunlight, moisture and environmental exposure is important. The flexible construction also supports convenient cable routing during installation.

Suitable cable sizing, insulation selection and proper installation practices help reduce electrical losses and maintain long-term system reliability.

Entoric Energy focuses on providing dependable cable solutions for residential, commercial and industrial solar installations.`,
        [
  { name: "Conductor Material", value: "Tinned Copper " },
  { name: "Conductor Class", value: "Flexible stranded conductor, typically Class 5" },
  { name: "Insulation Material", value: "XLPO / XLPE" },
  { name: "Rated Voltage", value: "Typically 1.5 kV DC" },
  { name: "Operating Temperature", value: " commonly -40°C to +90°C" },
]
      ),

      createProduct(
        "Copper AC Cables",
        "copper-ac-cables",
        "Copper conductor cables for dependable AC power transmission.",
        `Copper AC Cables are designed for electrical power distribution and connectivity. Their copper conductors provide reliable electrical conduction for a variety of AC applications.`,
        `Copper AC cables are an important component of electrical distribution networks. Their copper conductor construction provides dependable electrical connectivity for residential, commercial and industrial installations.

Copper offers good electrical conductivity and mechanical flexibility, supporting efficient power transmission in appropriately designed electrical systems.

These cables are available in different sizes and configurations to meet varying installation requirements. Correct conductor sizing, insulation selection and installation practices help maintain safe operation and dependable performance.

Entoric Energy offers copper cable solutions intended to support reliable electrical connections across different applications.`,
         [
  { name: "Conductor Material", value: "Annealed Copper" },
  { name: "Conductor Type", value: "Solid or stranded, depending on size" },
  { name: "Insulation Material", value: "PVC / XLPE" },
  { name: "Rated Voltage", value: "As per cable rating, commonly 1.1 kV" },
  { name: "Core Configuration", value: "Single Core" },
  { name: "Applicable Standard", value: "IS 694 / IS 7098, as applicable" }
]
      ),

      createProduct(
        "Copper Earthing Cables",
        "copper-earthing-cables",
        "Copper earthing cables for reliable electrical grounding.",
        `Copper Earthing Cables are used in electrical grounding systems to establish a dependable connection between electrical equipment and the earthing network. They provide a suitable path for fault currents in properly designed installations.`,
        `Copper earthing cables are an important part of electrical safety systems. They connect electrical equipment and installations to the grounding network, supporting the safe dissipation of fault currents.

One of their key advantages is the high electrical conductivity of copper. This characteristic makes copper a widely used material in grounding applications where dependable electrical connections are required.

Their construction supports use in suitable industrial, commercial and residential earthing installations. Proper conductor sizing, termination and installation are essential to maintain effective grounding performance.

Entoric Energy provides copper earthing cable solutions for projects where dependable grounding connections and long-term electrical reliability are important.`,
       [
  { name: "Conductor Material", value: "High-conductivity Copper" },
  { name: "Conductor Type", value: "Bare or insulated, as selected" },
  { name: "Conductor Construction", value: "Solid or stranded" },
  { name: "Conductor Size", value: "As per selected cable size" },
  { name: "Electrical Property", value: "Low electrical resistance" },
  { name: "Application", value: "Equipment and electrical system earthing" }
]
      ),

      createProduct(
        "Pure CCA Earthing Cables",
        "pure-cca-earthing-cables",
        "CCA earthing cables for electrical grounding applications.",
        `Pure CCA Earthing Cables are designed for electrical grounding applications where copper-clad aluminium conductors are specified. Their selection should be based on verified electrical characteristics and project requirements.`,
        `Copper-clad aluminium earthing cables combine an aluminium core with a copper outer layer. This construction offers a different material and weight profile compared with solid copper conductors.

The copper outer layer provides the characteristic surface of copper-clad aluminium construction, while the aluminium core contributes to the cable's overall weight and material composition.

These cables may be considered for suitable applications where their electrical properties, conductor dimensions and applicable standards meet the project requirements.

Proper evaluation of conductivity, fault-current capacity, termination compatibility and installation conditions is important before selecting a CCA earthing cable.

Entoric Energy offers CCA cable options for customers evaluating suitable grounding and electrical connectivity solutions.`,
        [
  { name: "Conductor Material", value: "Copper-Clad Aluminium (CCA)" },
  { name: "Conductor Construction", value: "Stranded conductor" },
  { name: "Copper Cladding", value: "Copper layer bonded to aluminium core" },
  { name: "Conductor Size", value: "As per selected cable size" },
  { name: "Insulation", value: "As per supplied cable variant" },
  { name: "Application", value: "Earthing and bonding applications, subject to design approval" }
]
      ),

      createProduct(
        "Premium CCA Earthing Cables",
        "premium-cca-earthing-cables",
        "Premium CCA cables for dependable earthing connections.",
        `Premium CCA Earthing Cables are intended for electrical grounding applications where copper-clad aluminium cable construction is specified. Product selection should consider conductor properties, electrical requirements and installation conditions.`,
        `Premium CCA earthing cables are designed for applications requiring copper-clad aluminium conductor construction and dependable electrical connectivity.

The combination of an aluminium core and copper outer layer provides a material alternative to conventional copper conductors. Their construction can offer handling and weight characteristics suited to specific installation requirements.

For electrical grounding applications, the selection of conductor size and material must be based on verified electrical performance, fault-current requirements and applicable installation standards.

These cables can be evaluated for suitable projects where their technical characteristics meet the requirements of the grounding system.

Entoric Energy aims to provide practical cable options that support organized electrical installations and dependable connectivity.`,
        [
  { name: "Conductor Material", value: "Copper-Clad Aluminium (CCA)" },
  { name: "Conductor Construction", value: "Stranded / flexible construction" },
  { name: "Copper Cladding", value: "Enhanced copper-clad surface" },
  { name: "Conductor Size", value: "As per selected cable size" },
  { name: "Insulation", value: "As per supplied cable variant" },
  { name: "Application", value: "Electrical bonding and earthing, as per system design" }
]
      ),

      createProduct(
        "Aluminium Earthing Cables",
        "aluminium-earthing-cables",
        "Aluminium conductor cables for earthing installations.",
        `Aluminium Earthing Cables are designed for grounding and electrical connection applications. Their aluminium conductor construction offers an alternative for suitable earthing installations.`,
        `Aluminium earthing cables are designed for electrical grounding applications where aluminium conductors are specified by the project design.

Aluminium is known for its relatively low weight and is used in various electrical distribution and connection applications. Its characteristics can support easier cable handling in suitable installations.

Correct conductor sizing, compatible termination accessories and appropriate protection against oxidation are important considerations when installing aluminium conductors.

These cables can be used in compatible grounding arrangements where their electrical characteristics meet the required safety and performance standards.

Entoric Energy provides aluminium cable options for customers looking for suitable electrical connection and grounding solutions.`,
        [
  { name: "Conductor Material", value: "Electrical-grade Aluminium" },
  { name: "Conductor Construction", value: "Solid or stranded" },
  { name: "Conductor Size", value: "As per selected cable size" },
  { name: "Surface Finish", value: "Bare or insulated, depending on variant" },
  { name: "Electrical Property", value: "Conductivity and resistance depend on conductor size" },
  { name: "Application", value: "Earthing and bonding systems, where design-approved" }
]
      ),

      createProduct(
        "2 Core Copper AC Cables",
        "2-core-copper-ac-cables",
        "Two-core copper cables for AC electrical connections.",
        `2 Core Copper AC Cables are designed for AC power connections using two copper conductors. They are suitable for electrical distribution and wiring applications requiring a two-core cable arrangement.`,
        `2 Core Copper AC Cables provide two copper conductors within a common cable construction for suitable AC electrical applications.

Their copper conductors support dependable electrical connectivity, while the insulation system separates the conductors and provides the required electrical protection.

These cables can be considered for compatible residential, commercial and industrial wiring applications where a two-core configuration is specified.

The appropriate conductor cross-section, insulation type and voltage rating should be selected according to the connected load and installation requirements.

Entoric Energy offers two-core copper cable solutions for organized and reliable electrical connections.`,
        [
  { name: "Conductor Material", value: "Annealed Copper" },
  { name: "Number of Cores", value: "2 Core" },
  { name: "Insulation Material", value: "PVC / XLPE" },
  { name: "Outer Sheath", value: "PVC / XLPE, depending on variant" },
  { name: "Rated Voltage", value: "As per selected cable rating" },
  { name: "Application", value: "Single-phase AC power distribution" }
]
      ),

      createProduct(
        "2 Core Aluminium Service Cables",
        "2-core-aluminium-service-cables",
        "Aluminium service cables for electrical power connections.",
        `2 Core Aluminium Service Cables are designed for electrical service connections and suitable power distribution applications. Their two-core aluminium conductor construction supports installations where aluminium service cables are specified.`,
        `2 Core Aluminium Service Cables provide a practical cable configuration for electrical service connections and suitable power distribution installations.

The aluminium conductors offer a relatively lightweight alternative for applications designed around aluminium cable construction. Their two-core arrangement supports electrical connections where two conductors are required.

These cables can be considered for compatible service connections, subject to the required voltage rating, conductor size and installation method.

Proper termination accessories and installation practices are important for maintaining reliable electrical connectivity.

Entoric Energy provides aluminium service cable solutions for suitable electrical distribution requirements.`,
        [
  { name: "Conductor Material", value: "Aluminium" },
  { name: "Number of Cores", value: "2 Core" },
  { name: "Conductor Construction", value: "Solid or stranded, depending on size" },
  { name: "Insulation Material", value: "XLPE / PVC, as supplied" },
  { name: "Rated Voltage", value: "As per selected cable rating" },
  { name: "Application", value: "Service connections and power distribution" }
]
      ),

      createProduct(
        "3 Core Copper AC Cables",
        "3-core-copper-ac-cables",
        "Three-core copper cables for reliable AC power connections.",
        `3 Core Copper AC Cables provide three copper conductors for suitable AC electrical installations. They are designed for power connections where a three-core cable configuration is required.`,
        `3 Core Copper AC Cables are designed to provide three separate copper conductors within one cable assembly for suitable electrical power distribution.

The copper conductor construction supports reliable electrical conduction, while the insulation and outer protective layers help separate and protect the conductors during operation.

These cables are suitable for installations requiring a three-core arrangement, depending on the electrical design and cable ratings.

Available conductor sizes and insulation options can be selected according to the project's load requirements, operating conditions and applicable standards.

Entoric Energy offers three-core copper cable options for dependable electrical connectivity.`,
        [
  { name: "Conductor Material", value: "Annealed Copper" },
  { name: "Number of Cores", value: "3 Core" },
  { name: "Insulation Material", value: "PVC / XLPE" },
  { name: "Outer Sheath", value: "PVC / XLPE, depending on variant" },
  { name: "Rated Voltage", value: "As per selected cable rating" },
  { name: "Application", value: "Three-phase AC power distribution" }
]
      ),

      createProduct(
        "4 Core Copper AC Cables",
        "4-core-copper-ac-cables",
        "Four-core copper cables for AC power distribution.",
        `4 Core Copper AC Cables are designed for electrical distribution applications requiring four copper conductors. They provide a suitable cable configuration for installations specified for four-core AC connections.`,
        `4 Core Copper AC Cables are used in electrical distribution systems where four insulated copper conductors are required within a single cable assembly.

The copper conductors provide dependable electrical connectivity, while the cable's insulation and protective construction support safe operation under suitable installation conditions.

Their four-core arrangement can be used in compatible three-phase electrical distribution applications, depending on the system design.

Correct cable sizing, current capacity, insulation rating and installation method should always be considered before selecting the product.

Entoric Energy provides four-core copper cable solutions for commercial, industrial and other suitable power distribution applications.`,
        [
  { name: "Conductor Material", value: "Annealed Copper" },
  { name: "Number of Cores", value: "4 Core" },
  { name: "Insulation Material", value: "PVC / XLPE" },
  { name: "Outer Sheath", value: "PVC / XLPE, depending on variant" },
  { name: "Rated Voltage", value: "As per selected cable rating" },
  { name: "Application", value: "Three-phase power distribution with neutral" }
]
      ),
    ],
  },

  // 2. EARTHING KITS
  {
    id: 2,
    name: "Earthing Kits",
    slug: "earthing-kits",
    description: `Earthing kits are important for establishing dependable grounding connections in electrical and solar installations. Our range includes earthing rods, earthing pit covers, grounding components and other related accessories. These products support the construction of suitable earthing systems for residential, commercial and industrial applications. Proper selection and installation help maintain electrical safety and grounding performance. Entoric Energy provides practical solutions for different earthing requirements.`,
    image: "/images/products/solar-earthing-kits.webp",

    products: [
      

     createProduct(
  "CB Earthing Rod",
  "cb-earthing-rod",
  "Copper bonded earthing rods designed for efficient grounding and long-lasting corrosion resistance.",
  "Explore high-quality Copper Bonded Earthing Rods designed to provide reliable electrical grounding. Their durable copper coating and strong steel core ensure effective conductivity, mechanical strength and resistance to corrosion.",
  "Our Copper Bonded Earthing Rods are engineered for dependable earthing applications across residential, commercial, industrial and solar installations. Featuring a strong steel core with an electrolytically deposited copper layer, they provide excellent mechanical strength, electrical conductivity and long-term performance in different soil conditions.",
  [
    { label: "Rod Material", value: "High Tensile Steel Core" },
    { label: "Coating Material", value: "Electrolytic Copper" },
    { label: "Copper Thickness", value: "250 Microns (typical)" },
    { label: "Rod Diameter", value: "14.2mm / 17.2mm" },
    { label: "Available Length", value: "1.2m / 1.5m / 2.4m / 3m" },
    { label: "Copper Purity", value: "99.9% (typical)" },
    { label: "Connection Type", value: "Threaded / Coupled" },
    { label: "Application", value: "Electrical & Solar Earthing" },
  ]
),

     createProduct(
  "CB Lightning Arresters",
  "cb-lightning-arresters",
  "Copper bonded lightning protection components designed for effective lightning current dissipation.",
  "Discover durable Copper Bonded Lightning Arresters designed for lightning protection systems. They help provide a conductive path for lightning current towards the grounding network, supporting the protection of buildings and electrical installations.",
  "Our Copper Bonded Lightning Arresters are designed for reliable lightning protection applications. Manufactured using conductive copper bonded components, they support effective electrical continuity and integration with suitable down conductors and earthing systems. They are suitable for commercial buildings, industrial facilities and solar installations.",
  [
    { label: "Material", value: "Copper Bonded Steel" },
    { label: "Copper Thickness", value: "250 Microns (typical)" },
    { label: "Available Length", value: "1m / 1.5m / 2m (model dependent)" },
    { label: "Construction", value: "Copper Bonded Conductive Body" },
    { label: "Mounting Type", value: "Roof / Structure Mounting" },
    { label: "Connection", value: "Compatible Clamping System" },
    { label: "Application", value: "Building & Solar Lightning Protection" },
    { label: "Standard", value: "IEC 62305 (system design reference)" },
  ]
),

     createProduct(
  "Chemical Bags",
  "chemical-bags",
  "Earthing enhancement compounds designed to improve soil conductivity and grounding performance.",
  "Explore high-quality earthing chemical compounds designed to improve the conductivity of surrounding soil and support stable grounding performance. Suitable for electrical earthing pits, industrial installations and solar power projects.",
  "Our Earthing Chemical Compounds are formulated to help reduce soil resistivity and improve the performance of earthing systems. Designed for use around earthing electrodes, these compounds support effective grounding and help maintain stable electrical contact with the surrounding soil. Product composition and performance depend on the selected formulation.",
  [
    { label: "Product Type", value: "Earthing Enhancement Compound" },
    { label: "Available Packing", value: "25kg / 50kg Bags (typical)" },
    { label: "Composition", value: "Bentonite / Graphite / Conductive Minerals (model dependent)" },
    { label: "Application", value: "Earthing Pits & Grounding Systems" },
    { label: "Function", value: "Soil Resistivity Reduction" },
    { label: "Installation", value: "Around Earthing Electrode" },
    { label: "Usage", value: "Residential / Commercial / Industrial" },
    { label: "Maintenance", value: "As per Product Formulation" },
  ]
),
    

    createProduct(
  "Pit Cover",
  "pit-cover",
  "Durable earthing pit covers designed for safe access and protection of grounding connections.",
  "Explore sturdy Earthing Pit Covers designed to protect earthing electrodes and connection points from external damage. They provide convenient inspection access and help maintain the accessibility of grounding systems.",
  "Our Earthing Pit Covers are designed to provide a protective enclosure for earthing inspection chambers. Manufactured in durable materials, they help protect earthing connections from environmental exposure and physical damage while allowing convenient access for inspection, testing and maintenance. Available in different materials and dimensions to suit installation requirements.",
  [
    { label: "Material", value: "FRP / PVC / Concrete (model dependent)" },
    { label: "Available Sizes", value: "250 × 250mm / 300 × 300mm (typical)" },
    { label: "Shape", value: "Square / Round" },
    { label: "Construction", value: "Heavy-Duty Protective Cover" },
    { label: "Colour", value: "Black / Green (model dependent)" },
    { label: "Application", value: "Earthing Inspection Chambers" },
    { label: "Features", value: "Weather & Corrosion Resistance" },
    { label: "Installation", value: "Ground-Level Earthing Pits" },
  ]
),
],
  },

  // 3. DISTRIBUTION BOXES
  {
    id: 3,
    name: "Distribution Box",
    slug: "distribution-boxes",
    description: `Entoric Energy offers reliable ACDB and DCDB solutions designed for electrical distribution and protection in solar power systems. These distribution boxes help manage electrical connections between solar panels, inverters and other system components. They provide organized enclosures for essential switching, isolation and protection devices. Designed to support different solar installation requirements, they help maintain safe and efficient electrical operations. Our distribution box solutions are suitable for residential, commercial and industrial solar projects.`,
    image: "/images/products/solar-distribution-box.webp",

    products: [
      createProduct(
        "SAFE SERIES ACDB & DCDB",
        "safe-series-acdb-dcdb",
        "ACDB and DCDB solutions for solar electrical distribution.",
        `The SAFE SERIES ACDB and DCDB range is designed for electrical distribution and protection in solar installations. These distribution boxes provide an organized enclosure for suitable electrical components and connections.`,
        `The SAFE SERIES ACDB and DCDB range is intended to support organized electrical distribution and protection in photovoltaic installations.

AC distribution boxes are used in the AC side of compatible solar systems, while DC distribution boxes are designed for suitable DC-side connections and protective components.

The series provides a product range for projects that require an organized enclosure for electrical switching, isolation and protection devices.

The selected configuration should match the system voltage, current, number of strings, protection requirements and installation environment.

Entoric Energy provides distribution box solutions designed around the requirements of suitable solar power installations.`,
        [
  { name: "Product Series", value: "SAFE Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Material", value: "As per supplied model" },
  { name: "Rated Voltage", value: "As per system design and product rating" },
  { name: "Protection Devices", value: "MCB / SPD / Fuse, as configured" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),

      createProduct(
        "ECOPRO SERIES ACDB & DCDB",
        "ecopro-series-acdb-dcdb",
        "Solar distribution boxes for organized electrical connections.",
        `The ECOPRO SERIES ACDB and DCDB range supports electrical distribution in solar power systems. These products help organize suitable electrical connections and protection components.`,
        `The ECOPRO SERIES is a range of AC and DC distribution boxes intended for compatible solar installations.

The products provide an enclosure for organizing electrical connections and suitable protective devices within a photovoltaic system.

Their configuration can be selected according to the requirements of the installation, including the number of connections, voltage ratings and protection arrangements.

A properly selected distribution box helps maintain organized wiring and provides an accessible arrangement for electrical inspection and maintenance.

The enclosure material, protective rating and component specifications should be verified for the selected model before installation.`,
        [
  { name: "Product Series", value: "ECOPRO Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Material", value: "As per supplied model" },
  { name: "Rated Voltage", value: "As per system design and product rating" },
  { name: "Protection Devices", value: "MCB / SPD / Fuse, as configured" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),

      createProduct(
        "MODULAR SERIES ACDB & DCDB",
        "modular-series-acdb-dcdb",
        "Modular distribution solutions for solar power systems.",
        `The MODULAR SERIES ACDB and DCDB products are designed for solar electrical distribution applications. Their modular product range offers configuration options according to the electrical requirements of the installation.`,
        `The MODULAR SERIES ACDB and DCDB range is intended for solar installations requiring organized electrical distribution and protection.

Its modular product concept supports different component arrangements depending on the electrical requirements of the project.

The selected distribution box can accommodate compatible protective and switching devices according to the intended system configuration.

Modular arrangements can make component organization and maintenance more convenient when designed correctly.

The number of modules, enclosure dimensions, voltage rating and protective components should be confirmed from the technical documentation of the selected model.`,
        [
  { name: "Product Series", value: "MODULAR Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Design", value: "Modular configuration" },
  { name: "Rated Voltage", value: "As per system design and product rating" },
  { name: "Protection Devices", value: "As per selected configuration" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),

      createProduct(
        "ELITE SERIES ACDB & DCDB",
        "elite-series-acdb-dcdb",
        "ACDB and DCDB range for solar power distribution.",
        `The ELITE SERIES ACDB and DCDB range is intended for electrical distribution and protection in photovoltaic installations. These products support organized connections and component arrangements.`,
        `The ELITE SERIES provides AC and DC distribution box solutions for compatible solar power installations.

The range is designed to accommodate electrical connections and suitable protective devices in an organized enclosure.

Depending on the selected model, the distribution box can be configured for the electrical requirements of residential, commercial and industrial solar installations.

Appropriate component selection and enclosure ratings are important for maintaining safe and reliable operation.

The exact electrical ratings, enclosure construction, internal components and protective features should be checked against the selected model's datasheet.`,
         [
  { name: "Product Series", value: "ELITE Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Material", value: "As per supplied model" },
  { name: "Rated Voltage", value: "As per system design and product rating" },
  { name: "Protection Devices", value: "MCB / SPD / Fuse, as configured" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),

      createProduct(
        "METAL SERIES ACDB & DCDB",
        "metal-series-acdb-dcdb",
        "Metal enclosure distribution boxes for solar installations.",
        `The METAL SERIES ACDB and DCDB range is designed for solar electrical distribution applications. The metal enclosure provides housing for compatible electrical distribution and protection components.`,
        `The METAL SERIES ACDB and DCDB range is designed for solar electrical installations that require a metal enclosure for distribution and protection components.

The metal enclosure provides a structured housing for compatible electrical devices and connections, supporting organized installation and maintenance.

These distribution boxes can be selected for suitable AC-side and DC-side solar applications based on their electrical ratings and internal configurations.

Enclosure construction, surface finish, ingress protection and component compatibility are important factors when choosing a model.

Entoric Energy offers metal enclosure distribution box solutions for suitable photovoltaic system requirements.`,
        [
  { name: "Product Series", value: "METAL Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Material", value: "Metal" },
  { name: "Mounting Type", value: "Wall-mounted / as per model" },
  { name: "Protection Devices", value: "As per selected configuration" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),

      createProduct(
        "METAL PRIME SERIES ACDB & DCDB",
        "metal-prime-series-acdb-dcdb",
        "Metal enclosure ACDB and DCDB solutions for solar systems.",
        `The METAL PRIME SERIES ACDB and DCDB range offers distribution box solutions for solar electrical installations. These products are designed to accommodate appropriate electrical connections and protection components in a metal enclosure.`,
        `The METAL PRIME SERIES ACDB and DCDB range is intended for organized electrical distribution and protection in suitable solar installations.

Its metal enclosure construction provides a housing for selected switching, isolation and protection components.

The range can support different solar system requirements depending on the selected electrical configuration and component arrangement.

Enclosure dimensions, surface treatment, protective rating and internal component specifications should be verified for the particular model.

With appropriate selection and installation, these products help maintain organized electrical connections and support convenient system inspection and maintenance.`,
       [
  { name: "Product Series", value: "METAL PRIME Series" },
  { name: "Box Type", value: "ACDB / DCDB" },
  { name: "Enclosure Material", value: "Metal" },
  { name: "Mounting Type", value: "Wall-mounted / as per model" },
  { name: "Protection Devices", value: "As per selected configuration" },
  { name: "Ingress Protection", value: "As per enclosure IP rating" }
]
      ),
    ],
  },

  // 4. MOUNTING CONNECTORS
  {
    id: 4,
    name: "Mounting Connectors",
    slug: "mounting-connectors",
    description: `Mounting connectors are used to securely install and support solar panels and related equipment. They help create stable mounting arrangements for different rooftop and ground-mounted solar installations. The range can include mounting structures, clamps, brackets, fasteners and related installation components. Suitable accessories help simplify installation and maintain proper panel positioning. Entoric Energy offers mounting solutions designed to support organized and dependable solar installations.`,
    image: "/images/products/solar-mounting-connectors.webp",

    products: [
      createProduct(
        "MC4 / T2 / T3 / T4 / T5",
        "mc4-t2-t3-t4-t5-connectors",
        "Solar connector options for photovoltaic electrical connections.",
        `MC4, T2, T3, T4 and T5 connectors are product options used in solar electrical connection applications. Select the appropriate connector type according to solar module and cable compatibility.`,
        `Solar connectors are essential components used to establish electrical connections between photovoltaic modules and other parts of a solar power system.

Different connector types and designs are available to suit different solar module and cable configurations. Selecting the correct connector ensures mechanical compatibility and suitable electrical connectivity.

Connector selection should consider the cable cross-section, rated voltage, rated current, contact material and environmental protection requirements.

Connectors should not be mixed across incompatible manufacturers or product types unless compatibility has been confirmed.

Entoric Energy provides connector options for suitable photovoltaic electrical installations.`,
       [
  { name: "Connector Type", value: "MC4 / T2 / T3 / T4 / T5, as selected" },
  { name: "Contact Material", value: "Copper alloy with plated contact surface, as specified" },
  { name: "Rated Voltage", value: "Model-dependent; check connector datasheet" },
  { name: "Rated Current", value: "Model-dependent; check connector datasheet" },
  { name: "Cable Compatibility", value: "As per connector cable-size range" },
  { name: "Protection Rating", value: "As per connector IP rating" }
]
      ),

      createProduct(
        "Nylon Cable Ties",
        "nylon-cable-ties",
        "Cable management accessories for organized installations.",
        `Nylon Cable Ties are used to bundle, secure and organize cables in electrical and solar installations. They help maintain neat cable routing and support organized installation work.`,
        `Nylon Cable Ties are practical cable management accessories used in electrical, solar and general installation applications.

They help bundle multiple cables together and maintain organized routing along mounting structures, cable pathways and equipment enclosures.

Their nylon construction provides a lightweight and convenient fastening solution for suitable indoor and outdoor applications, depending on the product grade.

Different lengths, widths and fastening strengths are available to accommodate varying cable management requirements.

The correct tie size and material grade should be selected according to cable dimensions, installation conditions and environmental exposure.`,
       [
  { name: "Material", value: "Nylon (Polyamide 6.6)" },
  { name: "Tie Length", value: "As per selected size" },
  { name: "Tie Width", value: "As per selected size" },
  { name: "Locking Mechanism", value: "Self-locking head" },
  { name: "Operating Temperature", value: "As per material grade" },
  { name: "Application", value: "Cable bundling and wire management" }
]
      ),

      createProduct(
        "PVC Cable Tray",
        "pvc-cable-tray",
        "Cable routing accessory for organized electrical installations.",
        `PVC Cable Trays are designed to support and organize cable routing in suitable electrical installations. They help maintain structured cable pathways and simplify cable management.`,
        `PVC Cable Trays provide an organized pathway for routing and supporting electrical cables in suitable installations.

Their PVC construction offers electrical insulation and resistance to moisture under appropriate operating conditions.

Cable trays help maintain orderly wiring arrangements and can make inspection, cable routing and maintenance more convenient.

They are available in different dimensions and configurations to suit installation layouts and cable quantities.

The selected tray should provide suitable mechanical support and comply with the installation requirements for cable loading, environmental exposure and mounting arrangement.`,
       [
  { name: "Material", value: "PVC" },
  { name: "Tray Type", value: "Cable management tray" },
  { name: "Tray Width", value: "As per selected size" },
  { name: "Tray Length", value: "As per supplied section length" },
  { name: "Colour", value: "As per available variant" },
  { name: "Application", value: "Routing and support of electrical cables" }
]
      ),

      createProduct(
        "Polyamide Conduit Pipes",
        "polyamide-conduit-pipes",
        "Conduit pipes for suitable cable routing applications.",
        `Polyamide Conduit Pipes are used to route and organize cables in suitable electrical installations. They provide a conduit solution for managing and protecting cable pathways.`,
        `Polyamide Conduit Pipes are designed to provide a protective pathway for electrical cables in suitable installations.

Polyamide is an engineering polymer used in various industrial and electrical accessories because of its mechanical characteristics and flexibility.

Conduit pipes help organize cable routing and provide an additional protective enclosure around cables, depending on the selected product design.

Different diameters and conduit configurations can be selected according to cable dimensions, bending requirements and installation conditions.

The appropriate conduit type should be chosen based on mechanical protection requirements, operating temperature and environmental exposure.`,
        [
  { name: "Material", value: "Polyamide (Nylon)" },
  { name: "Pipe Type", value: "Flexible / rigid, as supplied" },
  { name: "Nominal Diameter", value: "As per selected size" },
  { name: "Operating Temperature", value: "As per material grade" },
  { name: "Mechanical Protection", value: "Protection against abrasion and impact, as rated" },
  { name: "Application", value: "Protection and routing of electrical cables" }
]
      ),

      createProduct(
        "Aluminium Mid & End Clamps",
        "aluminium-mid-end-clamps",
        "Aluminium mounting clamps for solar panel installation.",
        `Aluminium Mid and End Clamps are mounting accessories used in solar panel installation systems. They help secure solar modules to compatible mounting structures.`,
        `Aluminium Mid and End Clamps are important mounting accessories used to secure photovoltaic modules to compatible solar mounting structures.

Mid clamps are generally installed between adjacent modules, while end clamps are used at the outer edges of a module row.

Their aluminium construction provides a lightweight mounting solution for suitable solar installations.

Correct clamp dimensions, module frame compatibility and mounting structure design are important to ensure secure installation.

The selected clamps should be compatible with the solar module thickness and the mounting rail system. Installation should follow the module and mounting system manufacturer's recommendations.`,
       [
  { name: "Material", value: "Aluminium Alloy" },
  { name: "Clamp Type", value: "Solar Mid Clamp / End Clamp" },
  { name: "Installation Position", value: "Between modules / at module ends" },
  { name: "Panel Thickness Compatibility", value: "As per selected clamp size" },
  { name: "Fastener Compatibility", value: "As per supplied bolt and nut specification" },
  { name: "Application", value: "Solar module mounting structures" }
]
      ),

      createProduct(
        "GI Mid & End Clamps",
        "gi-mid-end-clamps",
        "GI mounting clamps for solar panel installation systems.",
        `GI Mid and End Clamps are mounting accessories designed to secure solar modules to compatible structures. They support module installation as part of a suitable solar mounting arrangement.`,
        `GI Mid and End Clamps are used to secure solar panels to compatible mounting rails and support structures.

The mid clamp is positioned between adjacent modules, while the end clamp secures the outer edge of the module arrangement.

Galvanized iron construction provides a metal mounting option for solar installation accessories. The protective coating helps improve resistance to environmental exposure, depending on its quality and specifications.

Correct clamp dimensions and module frame compatibility are essential for secure mounting.

The selected product should meet the mechanical and environmental requirements of the installation site and the mounting system design.`,
        [
  { name: "Material", value: "Galvanized Iron (GI)" },
  { name: "Clamp Type", value: "Solar Mid Clamp / End Clamp" },
  { name: "Installation Position", value: "Between modules / at module ends" },
  { name: "Panel Thickness Compatibility", value: "As per selected clamp size" },
  { name: "Coating", value: "Galvanized surface" },
  { name: "Application", value: "Solar module mounting structures" }
]
      ),
    ],
  },

  // 5. LFP BATTERIES
  {
    id: 5,
    name: "LFP Battery",
    slug: "lpf-batteries",
    description: `Entoric Energy offers reliable Lithium Iron Phosphate (LFP) battery solutions designed for efficient and safe energy storage. These batteries provide dependable power backup and support the storage of energy generated through solar systems. With excellent cycle life, stable performance and low maintenance requirements, LFP batteries are suitable for long-term energy storage applications. They help ensure a consistent power supply while supporting efficient energy management. Ideal for residential, commercial and industrial applications, our LFP battery solutions offer a practical approach to modern energy storage.`,
    image: "/images/products/solar-battery.webp",

    products: [
      createProduct(
        "12.8V 100Ah LFP Battery",
        "12-8v-100ah-lfp-battery",
        "12.8V, 100Ah lithium iron phosphate battery.",
        `The 12.8V 100Ah LFP Battery is an energy storage product designed for compatible power storage applications. Its nominal voltage and capacity make it suitable for systems designed around this battery configuration.`,
        `The 12.8V 100Ah Lithium Iron Phosphate Battery is designed for compatible energy storage and backup power applications.

LiFePO4 battery technology is used in energy storage systems because of its thermal characteristics, durability and suitability for repeated charging and discharging.

With a nominal voltage of 12.8V and a rated capacity of 100Ah, this battery provides a nominal energy capacity of 1.28 kWh.

It can be considered for compatible backup power, solar storage and other applications designed around its electrical characteristics.

The charging profile, maximum discharge current, BMS configuration and inverter compatibility should be confirmed before installation.`,
       [
  { name: "Battery Chemistry", value: "Lithium Iron Phosphate (LiFePO4)" },
  { name: "Nominal Voltage", value: "12.8 V" },
  { name: "Rated Capacity", value: "100 Ah" },
  { name: "Nominal Energy", value: "1.28 kWh" },
  { name: "Cycle Life", value: "As per manufacturer test conditions" },
  { name: "Battery Management System", value: "BMS protection; features as per model" }
]
      ),

      createProduct(
        "25.6V 100Ah LFP Battery",
        "25-6v-100ah-lfp-battery",
        "25.6V, 100Ah lithium iron phosphate battery.",
        `The 25.6V 100Ah LFP Battery is designed for compatible energy storage systems. It provides a lithium iron phosphate battery configuration with a nominal voltage of 25.6V and a capacity of 100Ah.`,
        `The 25.6V 100Ah Lithium Iron Phosphate Battery is designed to support dependable energy storage for compatible solar and backup power systems.

Lithium Iron Phosphate technology is widely used in energy storage applications because of its thermal stability and suitability for repeated charging and discharging cycles.

With a nominal voltage of 25.6V and a capacity of 100Ah, the battery provides a nominal energy capacity of 2.56 kWh.

It can be integrated into appropriately designed solar energy storage and backup power systems where the battery voltage and capacity match the inverter requirements.

Charging parameters, discharge limits, cycle life and BMS features should be verified from the manufacturer's documentation.`,
         [
  { name: "Battery Chemistry", value: "Lithium Iron Phosphate (LiFePO4)" },
  { name: "Nominal Voltage", value: "25.6 V" },
  { name: "Rated Capacity", value: "100 Ah" },
  { name: "Nominal Energy", value: "2.56 kWh" },
  { name: "Cycle Life", value: "As per manufacturer test conditions" },
  { name: "Battery Management System", value: "BMS protection; features as per model" }
]
      ),

      createProduct(
        "48V 100Ah LFP Battery",
        "48v-100ah-lfp-battery",
        "48V, 100Ah LFP battery for compatible energy storage systems.",
        `The 48V 100Ah LFP Battery is intended for compatible energy storage and backup power applications. Its voltage and capacity should be matched with the inverter and system requirements.`,
        `The 48V 100Ah LFP Battery is designed for compatible energy storage and backup power installations.

Its lithium iron phosphate chemistry provides a battery solution intended for repeated energy storage cycles in appropriately designed systems.

With a nominal voltage of 48V and a capacity of 100Ah, the battery offers a nominal energy capacity of approximately 4.8 kWh.

It can be considered for solar energy storage and backup power applications where the inverter and charging system support the selected battery configuration.

Before installation, confirm the exact nominal voltage, charging range, discharge current, BMS communication and compatibility with the connected inverter.`,
        [
  { name: "Battery Chemistry", value: "Lithium Iron Phosphate (LiFePO4)" },
  { name: "Nominal Voltage", value: "48 V" },
  { name: "Rated Capacity", value: "100 Ah" },
  { name: "Nominal Energy", value: "4.8 kWh" },
  { name: "Cycle Life", value: "As per manufacturer test conditions" },
  { name: "Battery Management System", value: "BMS protection; features as per model" }
]
      ),

      createProduct(
        "51.2V 100Ah LFP Battery",
        "51-2v-100ah-lfp-battery",
        "51.2V, 100Ah lithium iron phosphate energy storage battery.",
        `The 51.2V 100Ah LFP Battery is designed for compatible solar energy storage and backup power systems. It offers a nominal 51.2V battery configuration with a 100Ah capacity.`,
        `The 51.2V 100Ah Lithium Iron Phosphate Battery is designed for compatible solar energy storage and backup power installations.

Its LiFePO4 battery chemistry provides a suitable energy storage option for systems requiring repeated charging and discharging cycles.

With a nominal voltage of 51.2V and a rated capacity of 100Ah, the battery provides a nominal energy capacity of 5.12 kWh.

It can be integrated with compatible hybrid inverters and energy storage equipment designed to operate with the selected battery configuration.

For reliable operation, charging voltage, discharge current, battery protection features and communication compatibility should be confirmed from the manufacturer's datasheet.`,
        [
  { name: "Battery Chemistry", value: "Lithium Iron Phosphate (LiFePO4)" },
  { name: "Nominal Voltage", value: "51.2 V" },
  { name: "Rated Capacity", value: "100 Ah" },
  { name: "Nominal Energy", value: "5.12 kWh" },
  { name: "Cycle Life", value: "As per manufacturer test conditions" },
  { name: "Battery Management System", value: "BMS protection; features as per model" }
]
      ),
    ],
  },

  // 6. HYBRID INVERTERS
  {
    id: 6,
    name: "Hybrid Inverter",
    slug: "hybrid-inverters",
    description: `Solar inverters play an important role in converting the DC electricity generated by solar panels into usable AC electricity. Entoric Energy offers solar inverter solutions for residential, commercial and industrial solar installations. These systems help integrate solar power with electrical loads and distribution networks. Different inverter configurations can support different project capacities and requirements. They are an essential part of an efficient solar power system.`,
    image: "/images/products/solar-hybrid-inverter.webp",

    products: [
      createProduct(
        "3.6 KW 24V Hybrid Inverter",
        "3-6kw-24v-hybrid-inverter",
        "3.6 kW hybrid inverter with a 24V battery configuration.",
        `The 3.6 kW 24V Hybrid Inverter is designed for compatible solar power systems. It supports power conversion and integration with suitable solar and battery components.`,
        `The 3.6 kW 24V Hybrid Inverter is designed to support solar power conversion and energy management in compatible installations.

Hybrid inverters integrate different power sources and can coordinate solar generation, battery storage and electrical loads according to their operating capabilities.

This model is intended for systems designed around a 24V battery configuration and a rated output power of 3.6 kW.

It can be considered for suitable residential and small commercial solar applications where the PV input, battery requirements and output characteristics match the installation design.

MPPT voltage range, maximum PV input power, charging current, efficiency and output waveform should be confirmed using the manufacturer's datasheet.`,
       [
  { name: "Rated Output Power", value: "3.6 kW" },
  { name: "Battery Nominal Voltage", value: "24 V DC" },
  { name: "Inverter Type", value: "Hybrid Solar Inverter" },
  { name: "Solar PV Input", value: "As per inverter datasheet" },
  { name: "Output Voltage", value: "As per model; typically 230 V AC single-phase" },
  { name: "Operating Modes", value: "Solar / Battery / Grid, as supported" }
]
      ),

      createProduct(
        "6.2 KW 48V Hybrid Inverter",
        "6-2kw-48v-hybrid-inverter",
        "6.2 kW hybrid inverter for compatible 48V battery systems.",
        `The 6.2 kW 48V Hybrid Inverter is intended for solar installations requiring a compatible hybrid power conversion solution.`,
        `The 6.2 kW 48V Hybrid Inverter is designed for solar power installations that require integrated power conversion and battery connectivity.

It supports the use of compatible solar generation and battery storage components within a suitably designed electrical system.

With a rated power of 6.2 kW and a 48V battery configuration, this model can be evaluated for residential and commercial installations requiring the corresponding power capacity.

The inverter should be selected according to the solar array capacity, battery specifications, electrical load and installation requirements.

Important operating characteristics such as PV input voltage, MPPT range, charging current, output voltage and efficiency should be verified from the product datasheet.`,
        [
  { name: "Rated Output Power", value: "6.2 kW" },
  { name: "Battery Nominal Voltage", value: "48 V DC" },
  { name: "Inverter Type", value: "Hybrid Solar Inverter" },
  { name: "Solar PV Input", value: "As per inverter datasheet" },
  { name: "Output Voltage", value: "As per model; typically 230 V AC single-phase" },
  { name: "Operating Modes", value: "Solar / Battery / Grid, as supported" }
]
      ),

      createProduct(
        "8.0 KW 48V Hybrid Inverter",
        "8kw-48v-hybrid-inverter",
        "8.0 kW hybrid inverter for solar energy applications.",
        `The 8.0 kW 48V Hybrid Inverter is designed for compatible solar power and energy storage installations.`,
        `The 8.0 kW 48V Hybrid Inverter is intended for solar power installations requiring a higher rated power conversion capacity.

Its hybrid configuration supports integration with compatible solar PV systems and battery storage arrangements.

With a rated output power of 8.0 kW and a 48V battery configuration, it can be evaluated for suitable residential and commercial energy requirements.

Correct system design requires consideration of PV array capacity, battery charging requirements, connected loads and electrical protection.

The MPPT operating range, maximum PV input power, output waveform, charging capability and conversion efficiency should be confirmed from the manufacturer's technical documentation.`,
        [
  { name: "Rated Output Power", value: "8.0 kW" },
  { name: "Battery Nominal Voltage", value: "48 V DC" },
  { name: "Inverter Type", value: "Hybrid Solar Inverter" },
  { name: "Solar PV Input", value: "As per inverter datasheet" },
  { name: "Output Voltage", value: "As per model; typically 230 V AC single-phase" },
  { name: "Operating Modes", value: "Solar / Battery / Grid, as supported" }
]
      ),

      createProduct(
        "11 KW 48V Hybrid Inverter",
        "11kw-48v-hybrid-inverter",
        "11 kW hybrid inverter for compatible solar power systems.",
        `The 11 kW 48V Hybrid Inverter is designed for solar energy installations requiring a compatible hybrid inverter solution.`,
        `The 11 kW 48V Hybrid Inverter is intended for larger solar power installations that require a higher rated power conversion capacity.

Its hybrid functionality allows integration with suitable solar generation and battery storage equipment according to the inverter's supported operating modes.

The 11 kW rated power makes it an option for appropriately designed installations with higher electrical load requirements.

The 48V battery configuration must be matched with compatible storage equipment and the inverter's charging and discharging specifications.

Before selecting this model, verify the PV input limits, maximum charging current, battery compatibility, AC output configuration and protection features from the manufacturer's datasheet.`,
        [
  { name: "Rated Output Power", value: "11 kW" },
  { name: "Battery Nominal Voltage", value: "48 V DC" },
  { name: "Inverter Type", value: "Hybrid Solar Inverter" },
  { name: "Solar PV Input", value: "As per inverter datasheet" },
  { name: "Output Voltage", value: "As per model; typically 230 V AC single-phase" },
  { name: "Operating Modes", value: "Solar / Battery / Grid, as supported" }
]
      ),
    ],
  },

  // 7. SWITCH GEARS
  {
    id: 7,
    name: "Switch Gears",
    slug: "switch-gears",
    description: `Entoric Energy offers dependable switchgear solutions designed to control, protect and isolate electrical circuits in power distribution systems. Our switchgears help safeguard electrical equipment against faults, overloads and short circuits while ensuring reliable power management. Designed for efficient operation and enhanced electrical safety, they support smooth distribution of electricity across different applications. Suitable for residential, commercial and industrial installations, our switchgear solutions help maintain a safe and stable electrical infrastructure.`,
    image: "/images/products/solar-switch-gears.webp",

    products: [
      
        createProduct(
  "MCBs",
  "mcbs",
  "Compact circuit breakers for dependable overload and short-circuit protection.",
  "Explore reliable Miniature Circuit Breakers designed to protect electrical circuits against overloads and short circuits. Suitable for residential, commercial and industrial electrical installations.",
  "Our MCBs provide dependable protection for electrical circuits through automatic interruption of excessive current. Designed for reliable switching, quick fault response and convenient reset operation, they help protect wiring and connected equipment.",
  [
    { label: "Rated Current", value: "6A – 63A" },
    { label: "Rated Voltage", value: "230V / 415V AC" },
    { label: "Number of Poles", value: "1P, 2P, 3P, 4P" },
    { label: "Breaking Capacity", value: "6kA (typical)" },
    { label: "Tripping Characteristics", value: "B, C, D Curves" },
    { label: "Rated Frequency", value: "50/60 Hz" },
  ]
),
        
     

      
        createProduct(
  "MCCBs",
  "mccbs",
  "Heavy-duty circuit breakers for reliable protection of power distribution systems.",
  "Discover robust Moulded Case Circuit Breakers designed for higher-current electrical applications. They provide dependable overload and short-circuit protection for commercial and industrial installations.",
  "Our MCCBs are engineered for demanding electrical distribution applications. Featuring robust construction, reliable switching and advanced protection capabilities, they help safeguard electrical panels, machinery and power distribution networks.",
  [
    { label: "Rated Current", value: "16A – 1600A (model dependent)" },
    { label: "Rated Voltage", value: "Up to 415V AC (typical)" },
    { label: "Rated Insulation Voltage", value: "Up to 690V AC" },
    { label: "Number of Poles", value: "2P, 3P, 4P" },
    { label: "Breaking Capacity", value: "Model dependent, typically 25–50kA" },
    { label: "Tripping Mechanism", value: "Thermal-Magnetic / Electronic" },
    { label: "Rated Frequency", value: "50/60 Hz" },
    { label: "Standard", value: "IEC 60947-2" },
  ]
),
     

     
        createProduct(
  "SPDs",
  "spds",
  "Advanced surge protection devices for safeguarding sensitive electrical equipment.",
  "Protect electrical installations against sudden voltage surges caused by lightning and switching operations. Our SPDs provide an additional layer of protection for residential, commercial and industrial electrical systems.",
  "Our Surge Protection Devices are designed to limit transient overvoltages and safely divert surge currents away from connected equipment. They help protect sensitive electrical and electronic components while improving the safety and reliability of electrical installations.",
  [
    { label: "SPD Type", value: "Type 1 / Type 2 / Type 3" },
    { label: "Nominal Voltage", value: "230V AC (typical)" },
    { label: "Maximum Continuous Operating Voltage", value: "275V AC (typical)" },
    { label: "Nominal Discharge Current (In)", value: "20kA (8/20 μs)" },
    { label: "Maximum Discharge Current (Imax)", value: "40kA (8/20 μs)" },
    { label: "Voltage Protection Level", value: "1.5kV (typical)" },
    { label: "Response Time", value: "Less than 25ns (typical)" },
    { label: "Mounting", value: "35mm DIN Rail" },
    { label: "Standard", value: "IEC 61643 Series" },
  ]
),
     
      
          createProduct(
  "Fuses",
  "fuses",
  "Reliable overcurrent protection for electrical distribution and industrial applications.",
  "Explore high-performance electrical fuses designed to interrupt excessive current and protect electrical circuits against overloads and short circuits. Suitable for electrical panels, distribution systems and industrial equipment.",
  "Our electrical fuses provide dependable circuit protection by interrupting excessive current flow before it causes damage to wiring and connected equipment. Designed for reliable operation, they offer effective protection across various electrical and industrial applications.",
  [
    { label: "Rated Current", value: "2A – 1250A (range dependent)" },
    { label: "Rated Voltage", value: "400V / 500V / 690V AC (model dependent)" },
    { label: "Fuse Characteristics", value: "gG / aM" },
    { label: "Breaking Capacity", value: "Up to 80kA (model dependent)" },
    { label: "Fuse Body", value: "Ceramic" },
    { label: "Fuse Types", value: "Cylindrical / NH / Blade" },
    { label: "Application", value: "Overload & Short-Circuit Protection" },
    { label: "Standard", value: "IEC 60269" },
  ]
),
     
]}]

export default productCategories;
