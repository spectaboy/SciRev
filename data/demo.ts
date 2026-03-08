export const demoPapers = [
  {
    id: 1,
    title: 'Role of Kupffer cells in hepatic inflammation during cholestatic liver disease',
    journal: 'Nature Immunology',
    field: 'Immunology',
    fieldIcon: 'flask',
    wordCount: 6200,
    matchScore: 94,
    compensation: 250,
    deadline: 14,
    abstract:
      'Cholestatic liver diseases are characterized by impaired bile flow, leading to hepatic accumulation of bile acids and subsequent inflammation. Kupffer cells, the resident macrophages of the liver, play a central role in mediating this inflammatory response. This study investigates the molecular mechanisms by which Kupffer cells sense bile acid accumulation and initiate pro-inflammatory signaling cascades involving TNF-α, IL-6, and IL-1β. Using single-cell RNA sequencing of murine liver tissue, we identify a previously uncharacterized subpopulation of Kupffer cells that are particularly responsive to cholestatic stress. Our findings reveal novel therapeutic targets for managing inflammation in primary biliary cholangitis and primary sclerosing cholangitis.',
    matchReasons: [
      { text: '8 papers in hepatic immunology', icon: 'document-text' },
      { text: 'No co-author conflict of interest', icon: 'shield-checkmark' },
      { text: 'Available in your calendar window', icon: 'calendar' },
    ],
  },
  {
    id: 2,
    title: 'T-cell exhaustion mechanisms in chronic hepatitis B infection',
    journal: 'Journal of Hepatology',
    field: 'Liver Disease',
    fieldIcon: 'medkit',
    wordCount: 5800,
    matchScore: 87,
    compensation: 250,
    deadline: 14,
    abstract:
      'Chronic hepatitis B virus (HBV) infection affects over 250 million individuals worldwide and remains a leading cause of liver cirrhosis and hepatocellular carcinoma. A hallmark of chronic HBV is the functional exhaustion of virus-specific CD8+ T cells, which limits viral clearance. This review examines the molecular pathways driving T-cell exhaustion in HBV, including PD-1/PD-L1, Tim-3, and LAG-3 checkpoint signaling. We discuss emerging immunotherapeutic strategies aimed at reinvigorating exhausted T cells and their potential for achieving functional cure of chronic hepatitis B.',
    matchReasons: [
      { text: '5 papers in hepatology & viral immunology', icon: 'document-text' },
      { text: 'No conflict of interest detected', icon: 'shield-checkmark' },
      { text: 'Fits your review schedule', icon: 'calendar' },
    ],
  },
  {
    id: 3,
    title: 'Gut microbiome dysbiosis and systemic inflammation markers',
    journal: 'Cell Host & Microbe',
    field: 'Microbiology',
    fieldIcon: 'leaf',
    wordCount: 7100,
    matchScore: 71,
    compensation: 200,
    deadline: 21,
    abstract:
      'The gut microbiome plays a critical role in modulating systemic immune responses. Dysbiosis — a disruption in the balance of gut microbial communities — has been increasingly linked to chronic inflammatory conditions including inflammatory bowel disease, metabolic syndrome, and autoimmune disorders. This study characterizes specific microbial signatures associated with elevated systemic inflammation markers (CRP, IL-6, TNF-α) in a cohort of 1,200 participants. Through metagenomic and metabolomic profiling, we identify key bacterial taxa and metabolic pathways that correlate with inflammatory burden, offering potential biomarkers for early disease detection.',
    matchReasons: [
      { text: '3 papers in gut-immune axis research', icon: 'document-text' },
      { text: 'No conflict of interest detected', icon: 'shield-checkmark' },
      { text: '21-day deadline fits your availability', icon: 'calendar' },
    ],
  },
];

export const demoReviewers = [
  { name: 'Wagdi Almishri', status: 'accepted' as const, timeAgo: '2m ago' },
  { name: 'Sarah Chen', status: 'accepted' as const, timeAgo: '8m ago' },
  { name: 'Mohammed Altonsy', status: 'pending' as const, timeAgo: '8m ago' },
  { name: 'Dr. K. Patel', status: 'pending' as const, timeAgo: '8m ago' },
  { name: 'Dr. L. Torres', status: 'pending' as const, timeAgo: '8m ago' },
  { name: 'Dr. R. Kim', status: 'pending' as const, timeAgo: '8m ago' },
];

export const demoPublications = [
  { title: 'Kupffer cell activation in cholestatic liver injury', journal: 'Hepatology', year: 2023 },
  { title: 'IL-33 signaling in hepatic stellate cells', journal: 'J. Immunology', year: 2023 },
  { title: 'Bile acid-mediated inflammation in PSC', journal: 'Gut', year: 2022 },
  { title: 'Macrophage polarization in liver fibrosis', journal: 'J. Hepatology', year: 2022 },
  { title: 'NKT cell responses in autoimmune hepatitis', journal: 'Hepatology', year: 2021 },
  { title: 'Innate immunity and cholangiopathies', journal: 'Liver International', year: 2021 },
  { title: 'Toll-like receptor signaling in Kupffer cells', journal: 'JHEP Reports', year: 2021 },
  { title: 'Hepatic macrophage heterogeneity in NAFLD', journal: 'Cell Reports', year: 2020 },
  { title: 'Cytokine networks in biliary atresia', journal: 'Gastroenterology', year: 2020 },
  { title: 'Type 2 immunity in liver regeneration', journal: 'Nature Immunology', year: 2020 },
  { title: 'Monocyte-derived macrophages in cirrhosis', journal: 'J. Hepatology', year: 2019 },
  { title: 'Interferon-gamma in viral hepatitis clearance', journal: 'Hepatology', year: 2019 },
  { title: 'Liver sinusoidal endothelial cell crosstalk with Kupffer cells', journal: 'J. Cell Biology', year: 2019 },
  { title: 'Inflammasome activation in alcoholic liver disease', journal: 'Gut', year: 2018 },
  { title: 'CXCR3+ T cells in primary biliary cholangitis', journal: 'J. Autoimmunity', year: 2018 },
  { title: 'Hepatic immune tolerance mechanisms', journal: 'Annual Rev. Immunology', year: 2018 },
  { title: 'Myeloid cell dynamics in acute liver failure', journal: 'Hepatology', year: 2017 },
  { title: 'Complement activation in liver transplant rejection', journal: 'Transplantation', year: 2017 },
  { title: 'Dendritic cell subsets in hepatic granulomas', journal: 'J. Pathology', year: 2016 },
  { title: 'Regulatory T cells in liver allograft tolerance', journal: 'Am. J. Transplantation', year: 2016 },
  { title: 'TNF-alpha blockade in experimental cholestasis', journal: 'Gastroenterology', year: 2015 },
  { title: 'Neutrophil extracellular traps in liver ischemia', journal: 'Hepatology', year: 2015 },
];

export const demoExpertiseFields = [
  'Immunology',
  'Liver Disease',
  'Molecular Biology',
  'Chronic Disease',
];
