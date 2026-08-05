export type PathogenMetadata = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  family: string;
  image: string;
  model: string;
  type: string;
  size: string;
  genome: string;
  discovery: string;
  origin: string;
  description: string;
  tags: string[];
  annotations: Array<{
    title: string;
    description: string;
  }>;
  keyFacts: {
    transmission: string;
    symptoms: string;
    prevention: string;
    treatment: string;
  };
};

export const pathogens: PathogenMetadata[] = [
  {
    slug: "sars-cov-2",
    name: "SARS-CoV-2",
    subtitle: "COVID-19",
    category: "RNA Virus",
    family: "Coronaviridae",
    image: "sars-cov-2.webp",
    model: "/assets/models/sars-cov-2.glb",
    type: "RNA Virus",
    size: "60 – 140 nm",
    genome: "+ssRNA (~30 kb)",
    discovery: "2019",
    origin: "Wuhan, China",
    description: "The virus responsible for the COVID-19 global pandemic.",
    tags: ["Coronaviridae", "Genome: +ssRNA", "Enveloped"],
    annotations: [
      { title: "Spike (S) Protein", description: "Enables entry into host cells" },
      { title: "Envelope (E) Protein", description: "Small protein involved in virus assembly" },
      { title: "Membrane (M) Protein", description: "Most abundant protein, shapes the virion" },
      { title: "RNA Genome", description: "~30 kb positive-sense single-stranded RNA" },
      { title: "Nucleocapsid (N) Protein", description: "Binds RNA genome to form nucleocapsid" },
      { title: "Hemagglutinin Esterase (HE)", description: "Assists in virus entry and release" },
    ],
    keyFacts: {
      transmission: "Primarily via respiratory droplets and aerosols.",
      symptoms: "Fever, cough, fatigue, loss of taste or smell.",
      prevention: "Vaccination, mask-wearing, hand hygiene, ventilation.",
      treatment: "Supportive care and antiviral medicines when appropriate.",
    },
  },
  {
    slug: "influenza-a",
    name: "Influenza A",
    subtitle: "Seasonal influenza",
    category: "RNA Virus",
    family: "Orthomyxovirus",
    image: "influenza-a.webp",
    model: "/assets/models/influenza-a.glb",
    type: "RNA Virus",
    size: "80 – 120 nm",
    genome: "-ssRNA (8 segments)",
    discovery: "1933",
    origin: "Global",
    description: "An enveloped respiratory virus responsible for seasonal flu and pandemics.",
    tags: ["Orthomyxovirus", "Genome: -ssRNA", "Enveloped"],
    annotations: [
      { title: "Hemagglutinin (HA)", description: "Binds host receptors and enables membrane fusion" },
      { title: "Neuraminidase (NA)", description: "Helps newly formed virions leave infected cells" },
      { title: "M2 Ion Channel", description: "Supports viral uncoating after cell entry" },
      { title: "RNA Genome", description: "Eight negative-sense RNA segments" },
      { title: "Matrix Protein (M1)", description: "Supports the envelope and organizes assembly" },
      { title: "Lipid Envelope", description: "Host-derived membrane surrounding the virion" },
    ],
    keyFacts: {
      transmission: "Spreads mainly through respiratory droplets and aerosols.",
      symptoms: "Fever, cough, sore throat, aches, and fatigue.",
      prevention: "Seasonal vaccination, hygiene, and ventilation.",
      treatment: "Supportive care and antiviral medicines for some cases.",
    },
  },
  {
    slug: "hiv-1",
    name: "HIV-1",
    subtitle: "HIV infection",
    category: "Retrovirus",
    family: "Lentivirus",
    image: "hiv-1.webp",
    model: "/assets/models/hiv-1.glb",
    type: "RNA Virus",
    size: "100 – 120 nm",
    genome: "+ssRNA (2 copies)",
    discovery: "1983",
    origin: "Central Africa",
    description: "A retrovirus that targets immune cells and can lead to AIDS.",
    tags: ["Lentivirus", "Genome: +ssRNA", "Enveloped"],
    annotations: [
      { title: "gp120 Glycoprotein", description: "Attaches to receptors on target immune cells" },
      { title: "gp41 Glycoprotein", description: "Drives fusion with the host-cell membrane" },
      { title: "Lipid Envelope", description: "Host-derived membrane containing viral proteins" },
      { title: "RNA Genome", description: "Two copies of positive-sense single-stranded RNA" },
      { title: "Capsid (p24)", description: "Conical protein shell protecting the viral core" },
      { title: "Reverse Transcriptase", description: "Copies viral RNA into DNA after entry" },
    ],
    keyFacts: {
      transmission: "Transmitted through specific body fluids and blood exposure.",
      symptoms: "Early flu-like illness may be followed by a long latent period.",
      prevention: "Testing, barrier protection, PrEP, and safe injection practices.",
      treatment: "Combination antiretroviral therapy controls the infection.",
    },
  },
  {
    slug: "ebola",
    name: "Ebola Virus",
    subtitle: "Ebola disease",
    category: "RNA Virus",
    family: "Filovirus",
    image: "ebola.webp",
    model: "/assets/models/ebola.glb",
    type: "RNA Virus",
    size: "80 nm × 970 nm",
    genome: "-ssRNA (~19 kb)",
    discovery: "1976",
    origin: "Central Africa",
    description: "A filament-shaped virus that causes severe hemorrhagic disease.",
    tags: ["Filovirus", "Genome: -ssRNA", "Enveloped"],
    annotations: [
      { title: "Glycoprotein (GP)", description: "Mediates attachment and entry into host cells" },
      { title: "Lipid Envelope", description: "Host-derived membrane surrounding the filament" },
      { title: "Matrix Protein (VP40)", description: "Shapes the virion and supports budding" },
      { title: "RNA Genome", description: "Negative-sense single-stranded RNA genome" },
      { title: "Nucleoprotein (NP)", description: "Encapsidates and protects the viral RNA" },
      { title: "Polymerase Complex", description: "Copies and transcribes the viral genome" },
    ],
    keyFacts: {
      transmission: "Spreads through direct contact with infected body fluids.",
      symptoms: "Fever, fatigue, vomiting, diarrhea, and bleeding in severe cases.",
      prevention: "Isolation, protective equipment, hygiene, and vaccination.",
      treatment: "Supportive care and approved antibody treatments.",
    },
  },
  {
    slug: "rabies",
    name: "Rabies Virus",
    subtitle: "Rabies disease",
    category: "RNA Virus",
    family: "Lyssavirus",
    image: "rabies.webp",
    model: "/assets/models/rabies.glb",
    type: "RNA Virus",
    size: "75 × 180 nm",
    genome: "-ssRNA (~12 kb)",
    discovery: "1885",
    origin: "Global",
    description: "A neurotropic virus transmitted through the saliva of infected animals.",
    tags: ["Lyssavirus", "Genome: -ssRNA", "Enveloped"],
    annotations: [
      { title: "G Glycoprotein", description: "Attaches to receptors on nerve and muscle cells" },
      { title: "Lipid Envelope", description: "Host-derived membrane surrounding the virion" },
      { title: "Matrix Protein", description: "Connects the envelope to the internal core" },
      { title: "RNA Genome", description: "Negative-sense single-stranded RNA genome" },
      { title: "Nucleoprotein", description: "Packages and protects the viral RNA" },
      { title: "L Polymerase", description: "Transcribes and replicates the viral genome" },
    ],
    keyFacts: {
      transmission: "Usually transmitted through bites from infected mammals.",
      symptoms: "Neurologic symptoms develop after an initial flu-like illness.",
      prevention: "Animal vaccination and prompt post-exposure vaccination.",
      treatment: "Post-exposure prophylaxis is critical before symptoms begin.",
    },
  },
  {
    slug: "adenovirus",
    name: "Adenovirus",
    subtitle: "Respiratory infection",
    category: "DNA Virus",
    family: "Adenoviridae",
    image: "adenovirus.webp",
    model: "/assets/models/adenovirus.glb",
    type: "DNA Virus",
    size: "90 – 100 nm",
    genome: "dsDNA (~36 kb)",
    discovery: "1953",
    origin: "Human respiratory tract",
    description: "A non-enveloped virus that can cause respiratory and gastrointestinal illness.",
    tags: ["Adenoviridae", "Genome: dsDNA", "Non-enveloped"],
    annotations: [
      { title: "Fiber Protein", description: "Recognizes and attaches to host-cell receptors" },
      { title: "Penton Base", description: "Supports cell entry at each capsid vertex" },
      { title: "Hexon Protein", description: "Forms most of the icosahedral capsid surface" },
      { title: "DNA Genome", description: "Linear double-stranded DNA genome" },
      { title: "Core Proteins", description: "Organize and package the viral DNA" },
      { title: "Protein Capsid", description: "Protective non-enveloped outer shell" },
    ],
    keyFacts: {
      transmission: "Spreads through close contact, droplets, and contaminated surfaces.",
      symptoms: "Cold-like illness, sore throat, fever, or conjunctivitis.",
      prevention: "Hand hygiene, surface cleaning, and avoiding close contact.",
      treatment: "Most infections receive supportive care.",
    },
  },
  {
    slug: "bacteriophage-t4",
    name: "Bacteriophage T4",
    subtitle: "Bacterial virus",
    category: "DNA Virus",
    family: "Caudovirales",
    image: "bacteriophage-t4.webp",
    model: "/assets/models/bacteriophage-t4.glb",
    type: "Bacteriophage",
    size: "~200 nm",
    genome: "dsDNA (~169 kb)",
    discovery: "1944",
    origin: "Escherichia coli",
    description: "A bacteriophage that infects and replicates inside E. coli bacteria.",
    tags: ["Caudovirales", "Genome: dsDNA", "Head-tail structure"],
    annotations: [
      { title: "Capsid Head", description: "Protein shell containing the viral DNA" },
      { title: "Collar", description: "Connects the head to the tail apparatus" },
      { title: "Contractile Sheath", description: "Contracts to drive the tail tube into bacteria" },
      { title: "DNA Genome", description: "Large double-stranded DNA genome" },
      { title: "Baseplate", description: "Anchors the phage to the bacterial surface" },
      { title: "Tail Fibers", description: "Recognize and bind receptors on E. coli" },
    ],
    keyFacts: {
      transmission: "Attaches to susceptible E. coli cells using tail fibers.",
      symptoms: "It infects bacteria rather than causing human disease.",
      prevention: "Bacterial resistance can block attachment or replication.",
      treatment: "Studied as a model for bacteriophage biology and therapy.",
    },
  },
  {
    slug: "human-papillomavirus",
    name: "Human Papillomavirus",
    subtitle: "HPV infection",
    category: "DNA Virus",
    family: "Papillomaviridae",
    image: "human-papillomavirus.webp",
    model: "/assets/models/human-papillomavirus.glb",
    type: "DNA Virus",
    size: "~55 nm",
    genome: "dsDNA (~8 kb)",
    discovery: "1983",
    origin: "Human epithelium",
    description: "A non-enveloped virus that infects epithelial cells and includes many strains.",
    tags: ["Papillomaviridae", "Genome: dsDNA", "Non-enveloped"],
    annotations: [
      { title: "L1 Capsid Protein", description: "Forms most of the outer capsid surface" },
      { title: "L2 Capsid Protein", description: "Supports genome packaging and cell entry" },
      { title: "Protein Shell", description: "Non-enveloped protection for the viral genome" },
      { title: "DNA Genome", description: "Circular double-stranded DNA genome" },
      { title: "Genome Core", description: "Viral DNA associated with cellular histones" },
      { title: "Icosahedral Capsid", description: "Symmetrical shell built from capsomeres" },
    ],
    keyFacts: {
      transmission: "Spreads mainly through direct skin-to-skin contact.",
      symptoms: "Many infections are asymptomatic; some cause warts or lesions.",
      prevention: "Vaccination and routine screening reduce disease risk.",
      treatment: "Visible lesions can be treated, while many infections clear naturally.",
    },
  },
];

export const pathogenByName = Object.fromEntries(
  pathogens.map((pathogen) => [pathogen.name, pathogen]),
) as Record<string, PathogenMetadata>;
