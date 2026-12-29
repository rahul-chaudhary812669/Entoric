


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
        "CB 4G Earthing Rod 14 mm x 1 meter",
        "cb-4g-earthing-rod-14mm-1m",
        "14 mm, 1-meter earthing rod for grounding installations.",
        `The CB 4G Earthing Rod is designed for electrical grounding applications. This variant has a 14 mm diameter and a 1-meter length.`,
        `The CB 4G Earthing Rod is a grounding component intended for suitable electrical earthing installations.

Its 14 mm diameter and 1-meter length provide a specific physical configuration for projects designed around these dimensions.

The rod forms part of an earthing arrangement that helps establish an electrical connection with the ground. Its performance depends on the complete grounding design, soil conditions, installation depth and connection method.

It can be evaluated for compatible residential, commercial and industrial earthing applications.

Proper installation and verification of earth resistance are important for maintaining an effective grounding system.`,
        [
  { name: "Rod Type", value: "CB 4G Earthing Rod" },
  { name: "Rod Diameter", value: "14 mm" },
  { name: "Rod Length", value: "1 Meter" },
  { name: "Core Material", value: "As per manufacturer construction" },
  { name: "Surface Coating", value: "As per supplied rod specification" },
  { name: "Application", value: "Electrical and solar system earthing" }
]
      ),

      createProduct(
        "CB 4G Earthing Rod 14 mm x 2 meter",
        "cb-4g-earthing-rod-14mm-2m",
        "14 mm, 2-meter earthing rod for grounding installations.",
        `The CB 4G Earthing Rod provides a grounding component for suitable electrical earthing installations. This version features a 14 mm diameter and a 2-meter length.`,
        `The 14 mm x 2-meter CB 4G Earthing Rod is designed for compatible grounding system installations.

Its extended length provides a different installation configuration compared with shorter earthing rod variants. The rod can be incorporated into suitable grounding arrangements depending on soil conditions and project requirements.

Material composition, surface protection and connection compatibility should be checked against the manufacturer's technical information.

The rod is intended to support the grounding network as part of a properly designed electrical safety system.

Correct installation and earth resistance testing are essential for evaluating grounding effectiveness.`,
        [
  { name: "Rod Type", value: "CB 4G Earthing Rod" },
  { name: "Rod Diameter", value: "14 mm" },
  { name: "Rod Length", value: "2 Meter" },
  { name: "Core Material", value: "As per manufacturer construction" },
  { name: "Surface Coating", value: "As per supplied rod specification" },
  { name: "Application", value: "Electrical and solar system earthing" }
]
      ),

      createProduct(
        "CB 4G Earthing Rod 17 mm x 1 meter",
        "cb-4g-earthing-rod-17mm-1m",
        "17 mm, 1-meter earthing rod for electrical grounding.",
        `This CB 4G Earthing Rod is designed for grounding applications and features a 17 mm diameter with a 1-meter length.`,
        `The CB 4G Earthing Rod with a 17 mm diameter and 1-meter length is intended for suitable electrical grounding systems.

Its dimensions make it an option for projects requiring a larger rod diameter while maintaining a compact installation length.

The rod can be integrated into a compatible earthing arrangement to establish a connection with the grounding network.

Its material, coating and mechanical characteristics should be verified according to the product datasheet and site conditions.

Proper installation and testing help ensure that the complete earthing system meets the required electrical safety criteria.`,
        [
  { name: "Rod Type", value: "CB 4G Earthing Rod" },
  { name: "Rod Diameter", value: "17 mm" },
  { name: "Rod Length", value: "1 Meter" },
  { name: "Core Material", value: "As per manufacturer construction" },
  { name: "Surface Coating", value: "As per supplied rod specification" },
  { name: "Application", value: "Electrical and solar system earthing" }
]
      ),

      createProduct(
        "CB 4G Earthing Rod 17 mm x 2 meter",
        "cb-4g-earthing-rod-17mm-2m",
        "17 mm, 2-meter earthing rod for grounding systems.",
        `The 17 mm x 2-meter CB 4G Earthing Rod is intended for suitable electrical grounding systems.`,
        `This CB 4G Earthing Rod combines a 17 mm diameter with a 2-meter length for compatible electrical grounding applications.

Its dimensions provide a specific option for earthing projects that require this rod configuration. It can form part of a larger grounding arrangement designed according to site conditions and electrical safety requirements.

The rod's material composition, protective coating and connection arrangement should be selected based on the manufacturer's specifications.

For dependable operation, the grounding system should be installed by qualified personnel and tested after installation.

This helps verify the effectiveness of the complete earthing arrangement rather than relying on the rod dimensions alone.`,
       [
  { name: "Rod Type", value: "CB 4G Earthing Rod" },
  { name: "Rod Diameter", value: "17 mm" },
  { name: "Rod Length", value: "2 Meter" },
  { name: "Core Material", value: "As per manufacturer construction" },
  { name: "Surface Coating", value: "As per supplied rod specification" },
  { name: "Application", value: "Electrical and solar system earthing" }
]
      ),

      createProduct(
        "CB 5 Spike with Nylon Base LA 14 mm x 1 meter",
        "cb-5-spike-nylon-base-la-14mm-1m",
        "Earthing spike with nylon base for suitable grounding applications.",
        `The CB 5 Spike with Nylon Base is an earthing component designed for suitable grounding and lightning protection installations. This variant has a 14 mm diameter and a 1-meter length.`,
        `The CB 5 Spike with Nylon Base is designed as a component for compatible earthing and lightning protection arrangements.

Its 14 mm diameter and 1-meter length provide a defined physical configuration for suitable installation requirements.

The nylon base forms part of the product assembly and supports the intended mounting arrangement. Compatibility with the complete lightning protection or earthing system should be confirmed before installation.

The material, mechanical strength and electrical connection characteristics should be verified using the manufacturer's documentation.

Correct placement, secure connections and testing are important for maintaining the effectiveness of the complete protection system.`,
       [
  { name: "Product Type", value: "CB 5 Spike with Nylon Base LA" },
  { name: "Rod Diameter", value: "14 mm" },
  { name: "Rod Length", value: "1 Meter" },
  { name: "Spike Configuration", value: "5 Spike Design" },
  { name: "Base Material", value: "Nylon" },
  { name: "Application", value: "Lightning arrester earthing installation" }
]
      ),

      createProduct(
        "PVC Earthing PIT Cover",
        "pvc-earthing-pit-cover",
        "PVC cover for earthing pit access and protection.",
        `The PVC Earthing PIT Cover is designed to cover and protect an earthing inspection pit while allowing access for inspection and maintenance.`,
        `The PVC Earthing PIT Cover is an accessory used in electrical grounding installations to cover an earthing inspection chamber.

It provides a protective covering for the inspection pit while allowing authorized personnel to access the grounding connection when required.

PVC construction is commonly used for electrical installation accessories because of its insulating properties and resistance to moisture under suitable operating conditions.

The cover helps keep the inspection area organized and provides a defined access point for periodic maintenance and inspection.

Its dimensions, load-bearing capacity and compatibility with the earthing chamber should be confirmed before installation.`,
       [
  { name: "Product Material", value: "PVC" },
  { name: "Product Type", value: "Earthing Inspection Pit Cover" },
  { name: "Shape", value: "As per supplied model" },
  { name: "Dimensions", value: "As per selected model" },
  { name: "Installation", value: "Ground-level earthing pit" },
  { name: "Application", value: "Protection and access to earthing connections" }
]
      ),

      createProduct(
        "BFC Earthing Chemical Bag",
        "bfc-earthing-chemical-bag",
        "Earthing chemical product for suitable grounding applications.",
        `The BFC Earthing Chemical Bag is intended for use in compatible earthing installations. It forms part of an earthing system setup and should be applied according to the manufacturer's instructions.`,
        `The BFC Earthing Chemical Bag is a product intended for compatible grounding installations.

Earthing enhancement compounds are used in certain grounding system designs to improve the surrounding soil conditions and support a suitable electrical connection with the earth.

The exact composition, quantity, application method and environmental requirements must be determined from the manufacturer's product documentation.

Correct preparation and installation are important to maintain the intended performance and avoid unsuitable use.

The product should always be applied according to the recommended installation procedure and applicable environmental and electrical safety requirements.`,
        [
  { name: "Product Type", value: "BFC Earthing Compound" },
  { name: "Form", value: "Chemical / conductive earthing compound" },
  { name: "Packaging", value: "Bag packaging" },
  { name: "Net Weight", value: "As printed on the product pack" },
  { name: "Application", value: "Earthing electrode backfill" },
  { name: "Usage", value: "As per manufacturer installation instructions" }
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
        "AC MCB (2 Pole & 4 Pole)",
        "ac-mcb-2-pole-4-pole",
        "AC miniature circuit breakers for electrical protection.",
        `AC MCBs are protective switching devices used in suitable AC electrical distribution systems. Available in 2-pole and 4-pole configurations, they provide circuit protection according to their verified ratings.`,
        `AC Miniature Circuit Breakers are designed to protect suitable electrical circuits against overcurrent conditions.

They can interrupt electrical current when an overload or short-circuit condition occurs within their specified operating limits.

The 2-pole and 4-pole configurations provide different switching arrangements for compatible AC electrical systems.

AC MCBs are commonly used in distribution boards and electrical protection assemblies for residential, commercial and industrial installations.

Selection should consider rated current, rated voltage, breaking capacity, trip characteristics and the number of poles required for the installation.`,
       [
  { name: "Product Type", value: "AC Miniature Circuit Breaker (MCB)" },
  { name: "Pole Configuration", value: "2 Pole / 4 Pole" },
  { name: "Rated Current", value: "As per selected MCB rating" },
  { name: "Rated Voltage", value: "As per manufacturer rating" },
  { name: "Tripping Curve", value: "B / C / D, as selected" },
  { name: "Breaking Capacity", value: "As marked on the product" }
]
      ),

      createProduct(
        "DC MCB (2 Pole)",
        "dc-mcb-2-pole",
        "Two-pole DC miniature circuit breaker for DC protection.",
        `The DC MCB is designed for suitable DC electrical circuits, including compatible solar installations. Its two-pole configuration supports switching and circuit protection.`,
        `The DC Miniature Circuit Breaker is designed for protection and switching in compatible direct-current electrical systems.

Its two-pole configuration provides switching across the required DC conductors according to the circuit design.

DC circuit protection requires devices specifically rated for direct-current operation because DC interruption characteristics differ from AC applications.

These breakers can be considered for suitable solar PV and other DC electrical installations where their ratings match the system requirements.

The rated voltage, current, breaking capacity and polarity or connection requirements must be checked before installation.`,
        [
  { name: "Product Type", value: "DC Miniature Circuit Breaker (MCB)" },
  { name: "Pole Configuration", value: "2 Pole" },
  { name: "Rated Current", value: "As per selected MCB rating" },
  { name: "Rated DC Voltage", value: "As marked on the product" },
  { name: "Breaking Capacity", value: "As per manufacturer datasheet" },
  { name: "Application", value: "DC circuits and solar PV protection" }
]
      ),

      createProduct(
        "AC MCCB",
        "ac-mccb",
        "Moulded case circuit breaker for AC power distribution.",
        `AC MCCBs are protective switching devices used in suitable AC power distribution applications. They provide circuit protection and isolation according to the selected model's rated electrical characteristics.`,
        `AC Moulded Case Circuit Breakers are designed for electrical protection in distribution systems requiring suitable current ratings and interruption capabilities.

They help protect electrical circuits against overload and short-circuit conditions within their specified operating limits.

MCCBs are used in a range of commercial and industrial distribution arrangements where higher current protection or adjustable protection characteristics may be required.

Different models can offer different frame sizes, rated currents and trip configurations.

The correct MCCB should be selected according to the system voltage, load current, short-circuit level, trip settings and installation requirements.`,
        [
  { name: "Product Type", value: "AC Moulded Case Circuit Breaker (MCCB)" },
  { name: "Number of Poles", value: "As per selected model" },
  { name: "Rated Current", value: "As per selected MCCB rating" },
  { name: "Rated Operational Voltage", value: "As per manufacturer datasheet" },
  { name: "Breaking Capacity", value: "As marked on the product" },
  { name: "Trip Unit", value: "Thermal-magnetic / electronic, as selected" }
]
      ),

      createProduct(
        "AC SPD 2 Pole",
        "ac-spd-2-pole",
        "Two-pole AC surge protection device.",
        `The AC SPD 2 Pole is designed to help protect compatible AC electrical systems against transient voltage surges.`,
        `The AC Surge Protection Device is designed to help protect connected electrical equipment against transient overvoltage conditions.

Voltage surges can occur due to lightning-related disturbances and switching events within electrical networks.

The 2-pole configuration is intended for compatible AC electrical arrangements requiring this protective connection design.

An appropriately selected SPD can help limit transient voltage levels and reduce the risk of damage to connected equipment.

Important selection parameters include maximum continuous operating voltage, nominal discharge current, maximum discharge current, protection level and SPD type.

The device should be installed according to the electrical system design and manufacturer instructions.`,
       [
  { name: "Product Type", value: "AC Surge Protection Device (SPD)" },
  { name: "Pole Configuration", value: "2 Pole" },
  { name: "SPD Class", value: "Type 1 / Type 2, as selected" },
  { name: "Maximum Continuous Operating Voltage", value: "As marked on the SPD" },
  { name: "Nominal Discharge Current", value: "As per manufacturer datasheet" },
  { name: "Protection Mode", value: "As per SPD configuration" }
]
      ),

      createProduct(
        "AC SPD 4 Pole",
        "ac-spd-4-pole",
        "Four-pole AC surge protection device for suitable installations.",
        `The AC SPD 4 Pole is intended for surge protection in compatible AC electrical distribution systems. It provides a four-pole configuration for installations requiring this arrangement.`,
        `The AC SPD 4 Pole is a surge protection device designed for compatible AC electrical distribution systems.

It helps protect connected equipment from transient voltage surges caused by lightning-related disturbances and switching operations.

The four-pole configuration is suitable for electrical arrangements that require protection across the corresponding conductors.

Its performance depends on the correct selection of operating voltage, discharge current rating, protection level and SPD type.

The device should be selected according to the electrical system configuration and installed using the manufacturer's recommended connection and protection arrangements.

Periodic inspection of the SPD status indicator, where provided, helps identify when replacement may be required.`,
        [
  { name: "Product Type", value: "AC Surge Protection Device (SPD)" },
  { name: "Pole Configuration", value: "4 Pole" },
  { name: "SPD Class", value: "Type 1 / Type 2, as selected" },
  { name: "Maximum Continuous Operating Voltage", value: "As marked on the SPD" },
  { name: "Nominal Discharge Current", value: "As per manufacturer datasheet" },
  { name: "Protection Mode", value: "As per SPD configuration" }
],
      ),

      createProduct(
        "DC SPD 600V",
        "dc-spd-600v",
        "600V DC surge protection device for compatible solar systems.",
        `The DC SPD 600V is designed for suitable DC electrical systems, including compatible photovoltaic installations. It helps protect connected equipment against transient voltage surges.`,
        `The DC SPD 600V is intended to protect compatible DC electrical equipment against transient overvoltage conditions.

Solar photovoltaic systems can be exposed to voltage surges caused by lightning-related events and electrical switching disturbances.

This surge protection device is designed for DC applications with a compatible system voltage up to the rating specified by the manufacturer.

Its selection should consider maximum continuous operating voltage, discharge current capacity, protection level and the electrical configuration of the PV system.

Correct installation and coordination with the complete electrical protection arrangement are essential for dependable surge protection.`,
        [
  { name: "Product Type", value: "DC Surge Protection Device (SPD)" },
  { name: "Maximum DC Voltage", value: "600 V DC" },
  { name: "SPD Class", value: "Type 2, if specified on product" },
  { name: "Maximum Discharge Current", value: "As per manufacturer datasheet" },
  { name: "Protection Level", value: "As per manufacturer datasheet" },
  { name: "Application", value: "Solar PV DC surge protection" }
]
      ),

      createProduct(
        "DC SPD 1000V",
        "dc-spd-1000v",
        "1000V DC surge protection device for compatible PV installations.",
        `The DC SPD 1000V is intended for compatible high-voltage DC applications such as suitable solar photovoltaic systems. It helps protect connected equipment against transient voltage surges.`,
        `The DC SPD 1000V is designed for surge protection in compatible high-voltage DC electrical systems.

Photovoltaic installations can experience transient overvoltage conditions that may affect solar modules, inverters and other connected equipment.

This device is intended for systems with a DC operating voltage within the manufacturer's specified limits.

Its electrical characteristics, including maximum continuous operating voltage, discharge current and voltage protection level, should be matched with the solar system design.

Correct coordination with other protective devices and installation according to the manufacturer's instructions are important for effective operation.`,
       [
  { name: "Product Type", value: "DC Surge Protection Device (SPD)" },
  { name: "Maximum DC Voltage", value: "1000 V DC" },
  { name: "SPD Class", value: "Type 2, if specified on product" },
  { name: "Maximum Discharge Current", value: "As per manufacturer datasheet" },
  { name: "Protection Level", value: "As per manufacturer datasheet" },
  { name: "Application", value: "Solar PV DC surge protection" }
]
      ),

      createProduct(
        "DC FUSE Link",
        "dc-fuse-link",
        "DC fuse link for suitable circuit protection applications.",
        `DC Fuse Links are protective components designed to interrupt excessive current in compatible DC electrical circuits. The correct fuse rating and type must be selected according to the system requirements.`,
        `DC Fuse Links are designed to provide overcurrent protection in compatible direct-current electrical circuits.

They operate by interrupting the circuit when current exceeds the specified operating limits, helping protect connected equipment and wiring against excessive current conditions.

In solar installations, suitable DC fuse links may be used in compatible PV string protection arrangements.

The correct fuse type and rating should be selected according to the system voltage, expected current, short-circuit conditions and manufacturer recommendations.

Using a fuse specifically rated for the intended DC application is important for reliable circuit protection.`,
        [
  { name: "Product Type", value: "DC Fuse Link" },
  { name: "Rated Current", value: "As per selected fuse rating" },
  { name: "Rated DC Voltage", value: "As marked on the fuse" },
  { name: "Fuse Size", value: "As per selected model" },
  { name: "Breaking Capacity", value: "As per manufacturer datasheet" },
  { name: "Application", value: "Overcurrent protection in DC circuits" }
]
      ),

      createProduct(
        "DC FUSE HOLDER",
        "dc-fuse-holder",
        "Fuse holder for compatible DC circuit protection systems.",
        `The DC Fuse Holder is designed to accommodate a compatible DC fuse link in suitable electrical installations. It supports organized fuse installation and replacement.`,
        `The DC Fuse Holder provides a mounting and connection arrangement for compatible DC fuse links in electrical protection systems.

It helps keep the fuse securely positioned within the electrical circuit and provides an organized arrangement for inspection and replacement.

In suitable solar photovoltaic applications, fuse holders can be used as part of a DC-side protection assembly.

The selected holder must be compatible with the fuse dimensions, rated voltage, rated current and installation environment.

Correct installation and proper electrical connection are important for maintaining reliable circuit protection and reducing the risk of overheating or connection failure.`,
        [
  { name: "Product Type", value: "DC Fuse Holder" },
  { name: "Fuse Compatibility", value: "As per holder size and fuse type" },
  { name: "Rated Current", value: "As marked on the holder" },
  { name: "Rated DC Voltage", value: "As marked on the holder" },
  { name: "Mounting Type", value: "As per selected model" },
  { name: "Application", value: "Holds and protects DC fuse links in PV circuits" }
]
      ),
    ],
  },
];

export default productCategories;
