export const soilData = [
  {
    id: "alluvial",
    name: "Alluvial Soil",
    color: "soil-alluvial",
    colorHex: "#8BA870",
    basicInfo: {
      formation: "Formed by deposition of silt, sand, and clay by rivers (Indus, Ganga, Brahmaputra systems).",
      color: "Light grey to ash grey",
      texture: "Sandy to silty loam",
      minerals: "Rich in potash, poor in phosphorus",
      distribution: "Northern plains, river valleys, deltas. States: UP, Bihar, West Bengal, Punjab, Haryana, Assam."
    },
    engineering: {
      plasticity: "Low to medium (PI: 10-20%)",
      compressibility: "Moderate",
      shearStrength: "Medium to high depending on compaction",
      permeability: "Medium (10^-3 to 10^-5 cm/s)",
      bearingCapacity: "150 - 250 kN/m² (compacted)",
      swellingPotential: "Low"
    },
    applications: {
      road: 4, // out of 5
      foundation: 4,
      dam: 3,
      embankment: 4
    },
    challenges: [
      "Liquefaction potential in loose saturated state during earthquakes",
      "Erosion due to river flow",
      "Variable stratification"
    ],
    improvements: [
      "Vibro-compaction",
      "Dynamic compaction",
      "Stone columns"
    ]
  },
  {
    id: "black",
    name: "Black Cotton Soil",
    color: "soil-black",
    colorHex: "#3D3D3D",
    basicInfo: {
      formation: "Formed by weathering of basaltic rocks (Deccan Trap).",
      color: "Deep black to dark brown",
      texture: "Clayey (high Montmorillonite content)",
      minerals: "Rich in calcium carbonate, magnesium, potash. Poor in nitrogen and phosphorus.",
      distribution: "Deccan plateau. States: Maharashtra, MP, Gujarat, Andhra Pradesh, Karnataka."
    },
    engineering: {
      plasticity: "Very High (PI: 25-60%)",
      compressibility: "High",
      shearStrength: "Low when wet, very high when dry",
      permeability: "Very Low (<10^-7 cm/s)",
      bearingCapacity: "50 - 100 kN/m²",
      swellingPotential: "Very High (Highly Expansive)"
    },
    applications: {
      road: 1,
      foundation: 1,
      dam: 2,
      embankment: 1
    },
    challenges: [
      "High swelling and shrinkage",
      "Differential settlement",
      "Deep crack formation in summer",
      "Very poor subgrade for pavements"
    ],
    improvements: [
      "Under-reamed piles",
      "Lime stabilization",
      "Sand cushioning",
      "Moisture barriers"
    ]
  },
  {
    id: "red",
    name: "Red Soil",
    color: "soil-red",
    colorHex: "#C44D3C",
    basicInfo: {
      formation: "Weathering of ancient crystalline and metamorphic rocks.",
      color: "Red (due to ferric oxide), yellow when hydrated",
      texture: "Sandy to loamy",
      minerals: "Rich in iron. Poor in nitrogen, phosphorus, and humus.",
      distribution: "Eastern and southern part of Deccan plateau. States: Tamil Nadu, Karnataka, AP, Odisha, Chhattisgarh."
    },
    engineering: {
      plasticity: "Low to Medium (PI: 10-25%)",
      compressibility: "Low",
      shearStrength: "Good when compacted",
      permeability: "Medium to High",
      bearingCapacity: "200 - 300 kN/m²",
      swellingPotential: "Low"
    },
    applications: {
      road: 4,
      foundation: 4,
      dam: 4,
      embankment: 4
    },
    challenges: [
      "Loss of strength on saturation",
      "Erosion potential",
      "Presence of loose pockets"
    ],
    improvements: [
      "Mechanical compaction",
      "Cement stabilization"
    ]
  },
  {
    id: "laterite",
    name: "Laterite Soil",
    color: "soil-laterite",
    colorHex: "#D4764E",
    basicInfo: {
      formation: "Intense leaching under high temperature and heavy rainfall.",
      color: "Reddish brown",
      texture: "Coarse, gravelly to clayey",
      minerals: "Rich in iron and aluminum oxides (bauxite). Poor in silica and organic matter.",
      distribution: "Western Ghats, Eastern Ghats, Rajmahal hills. States: Kerala, Karnataka, Maharashtra, Odisha, Meghalaya."
    },
    engineering: {
      plasticity: "Medium",
      compressibility: "Low to Medium",
      shearStrength: "High (hardens on exposure to air)",
      permeability: "High in porous state",
      bearingCapacity: "250 - 400 kN/m²",
      swellingPotential: "Low"
    },
    applications: {
      road: 5,
      foundation: 5,
      dam: 3,
      embankment: 4
    },
    challenges: [
      "Highly variable profile",
      "Can contain soft clay pockets",
      "Difficulty in excavation when hardened"
    ],
    improvements: [
      "Usually requires little improvement",
      "Grouting for fractured zones"
    ]
  },
  {
    id: "desert",
    name: "Desert (Arid) Soil",
    color: "soil-desert",
    colorHex: "#D4B96A",
    basicInfo: {
      formation: "Wind deposition and mechanical weathering in arid conditions.",
      color: "Red to brown",
      texture: "Sandy",
      minerals: "High soluble salts. Low organic matter.",
      distribution: "North-western India. States: Rajasthan, parts of Gujarat, Punjab, Haryana."
    },
    engineering: {
      plasticity: "Non-plastic (PI: 0-5%)",
      compressibility: "Low (if dense), High (if loose)",
      shearStrength: "Low cohesion, high friction angle",
      permeability: "Very High (>10^-2 cm/s)",
      bearingCapacity: "100 - 200 kN/m²",
      swellingPotential: "None"
    },
    applications: {
      road: 3,
      foundation: 3,
      dam: 1,
      embankment: 2
    },
    challenges: [
      "Collapsible soil structure upon wetting",
      "Wind erosion",
      "Poor moisture retention",
      "Salinity affecting concrete"
    ],
    improvements: [
      "Dynamic compaction",
      "Vibroflotation",
      "Chemical stabilization",
      "Sulphate resistant cement for foundations"
    ]
  },
  {
    id: "mountain",
    name: "Mountain & Forest Soil",
    color: "soil-mountain",
    colorHex: "#6B8E6B",
    basicInfo: {
      formation: "Mechanical weathering by snow/rain and organic matter accumulation.",
      color: "Dark brown",
      texture: "Heterogeneous (gravel, sand, silt, organic)",
      minerals: "Rich in humus. Acidic.",
      distribution: "Himalayan region, Western and Eastern Ghats. States: J&K, Himachal, Uttarakhand, Sikkim."
    },
    engineering: {
      plasticity: "Variable (often low)",
      compressibility: "High (due to organics)",
      shearStrength: "Highly variable",
      permeability: "High to Medium",
      bearingCapacity: "Variable (Requires site-specific testing)",
      swellingPotential: "Low"
    },
    applications: {
      road: 2,
      foundation: 2,
      dam: 2,
      embankment: 2
    },
    challenges: [
      "Slope stability (landslides)",
      "High organic content causes settlement",
      "Frost heave in cold regions",
      "Highly uneven bedrock"
    ],
    improvements: [
      "Soil nailing",
      "Retaining walls",
      "Geosynthetics",
      "Removal of organic layers"
    ]
  },
  {
    id: "peaty",
    name: "Peaty & Marshy Soil",
    color: "soil-peaty",
    colorHex: "#5C4033",
    basicInfo: {
      formation: "Accumulation of large amounts of organic matter in waterlogged areas.",
      color: "Black or dark brown",
      texture: "Highly organic, fibrous",
      minerals: "Very high organic content (up to 40-50%). Highly acidic.",
      distribution: "Coastal areas, wetlands. States: Kerala (Kuttanad), coastal Odisha, West Bengal (Sunderbans)."
    },
    engineering: {
      plasticity: "Very High",
      compressibility: "Extremely High",
      shearStrength: "Very Low",
      permeability: "Low",
      bearingCapacity: "< 50 kN/m²",
      swellingPotential: "High"
    },
    applications: {
      road: 1,
      foundation: 1,
      dam: 1,
      embankment: 1
    },
    challenges: [
      "Massive primary and secondary consolidation",
      "Extremely low bearing capacity",
      "Methane gas presence",
      "Corrosive to concrete and steel"
    ],
    improvements: [
      "Complete excavation and replacement",
      "Preloading with vertical drains (PVD)",
      "Deep pile foundations reaching bedrock"
    ]
  },
  {
    id: "saline",
    name: "Saline & Alkaline Soil",
    color: "soil-saline",
    colorHex: "#B8C8D8",
    basicInfo: {
      formation: "Accumulation of soluble salts due to poor drainage and high evaporation.",
      color: "White efflorescence on surface",
      texture: "Variable (often silty/clayey)",
      minerals: "Excessive sodium, calcium, and magnesium salts.",
      distribution: "Arid/semi-arid regions, canal-irrigated areas. States: UP, Haryana, Punjab, Gujarat (Rann of Kutch)."
    },
    engineering: {
      plasticity: "Medium to High",
      compressibility: "Medium",
      shearStrength: "Low when wet",
      permeability: "Very Low",
      bearingCapacity: "100 - 150 kN/m²",
      swellingPotential: "Medium"
    },
    applications: {
      road: 2,
      foundation: 2,
      dam: 2,
      embankment: 2
    },
    challenges: [
      "Severe corrosion of reinforcement",
      "Sulphate attack on concrete",
      "Salt crystallization causing physical weathering",
      "Poor subgrade characteristics"
    ],
    improvements: [
      "Sulphate-resisting Portland Cement (SRPC)",
      "Epoxy coated rebars",
      "Adequate drainage provision",
      "Bituminous coating for foundations"
    ]
  }
];

// Radar chart properties mapping for Recharts
export const soilPropertiesComparision = soilData.map(soil => {
  // Convert qualitative data to 1-10 scale for chart visualization
  let plasticityVal = 5;
  if(soil.engineering.plasticity.includes("Very High")) plasticityVal = 10;
  else if(soil.engineering.plasticity.includes("High")) plasticityVal = 8;
  else if(soil.engineering.plasticity.includes("Medium")) plasticityVal = 5;
  else if(soil.engineering.plasticity.includes("Low")) plasticityVal = 3;
  else if(soil.engineering.plasticity.includes("Non")) plasticityVal = 1;

  let compVal = 5;
  if(soil.engineering.compressibility.includes("Extremely")) compVal = 10;
  else if(soil.engineering.compressibility.includes("High")) compVal = 8;
  else if(soil.engineering.compressibility.includes("Medium")) compVal = 5;
  else if(soil.engineering.compressibility.includes("Low")) compVal = 2;

  let shearVal = 5;
  if(soil.engineering.shearStrength.includes("Very High") || soil.engineering.shearStrength.includes("High")) shearVal = 9;
  else if(soil.engineering.shearStrength.includes("Good") || soil.engineering.shearStrength.includes("Medium")) shearVal = 6;
  else if(soil.engineering.shearStrength.includes("Low")) shearVal = 3;

  return {
    subject: soil.name.split(" ")[0],
    plasticity: plasticityVal,
    compressibility: compVal,
    shearStrength: shearVal,
    suitability: (soil.applications.road + soil.applications.foundation) / 2 * 2 // scale to 10
  };
});
