export const foundationData = [
  {
    id: "shallow",
    type: "Shallow Foundation",
    description: "Transfers building loads to the earth very near the surface. Includes isolated footings, combined footings, and strip footings.",
    depth: "Depth is generally less than or equal to its width (D ≤ B). Usually 1m to 3m.",
    suitableSoils: ["Rock", "Dense Sand", "Hard Clay", "Laterite", "Red Soil", "Compacted Alluvial"],
    unsuitableSoils: ["Black Cotton Soil", "Peaty Soil", "Loose Sand", "Soft Clay"],
    advantages: [
      "Cost-effective and requires less material",
      "Easy to construct",
      "Does not require specialized heavy equipment"
    ],
    formulas: [
      {
        name: "Bearing Pressure",
        equation: "q = \\frac{P}{A}",
        desc: "Where q is bearing pressure, P is applied load, A is footing area"
      },
      {
        name: "Terzaghi's Ultimate Bearing Capacity (Strip)",
        equation: "q_u = c N_c + \\gamma D_f N_q + 0.5 \\gamma B N_\\gamma",
        desc: "Where c is cohesion, D_f is depth, B is width, N are bearing capacity factors"
      }
    ]
  },
  {
    id: "raft",
    type: "Raft (Mat) Foundation",
    description: "A continuous slab resting on the soil that extends over the entire footprint of the building, supporting all columns and walls.",
    depth: "Typically shallow, but covers a massive area.",
    suitableSoils: ["Soft Clay", "Loose Sand", "Alluvial", "Areas with differential settlement risk"],
    unsuitableSoils: ["Highly expansive soils without treatment (can lift the entire raft)"],
    advantages: [
      "Distributes heavy loads over a large area",
      "Reduces differential settlement significantly",
      "Acts as a barrier against moisture and groundwater"
    ],
    formulas: [
      {
        name: "Net Safe Bearing Capacity (Raft on Clay)",
        equation: "q_{net(safe)} = 5.14 c_u (1 + 0.2 \\frac{D}{B})(1 + 0.2 \\frac{B}{L}) / FOS",
        desc: "Where c_u is undrained cohesion"
      }
    ]
  },
  {
    id: "pile",
    type: "Pile Foundation",
    description: "A deep foundation consisting of a long, slender column (pile) driven or cast into the ground to transfer loads to deeper, stronger strata.",
    depth: "10m to 50m+ deep.",
    suitableSoils: ["Black Cotton Soil (Under-reamed)", "Peaty Soil", "Marine Clay", "Any weak surface soil"],
    unsuitableSoils: ["Rocky terrain (difficult to drive)"],
    advantages: [
      "Bypasses weak surface layers entirely",
      "Resists uplift forces (friction piles)",
      "Essential for marine and bridge structures"
    ],
    formulas: [
      {
        name: "Ultimate Load Carrying Capacity (Static)",
        equation: "Q_u = Q_p + Q_s",
        desc: "Where Q_p is point resistance and Q_s is shaft friction"
      },
      {
        name: "Point Bearing (Sand)",
        equation: "Q_p = A_p \\cdot q' \\cdot N_q",
        desc: "Where A_p is tip area, q' is effective stress"
      }
    ]
  }
];
