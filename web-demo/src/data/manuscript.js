export const MANUSCRIPT = {
  title: 'Role of Kupffer cells in hepatic inflammation during cholestatic liver disease',
  authors: 'Sarah Chen¹, Michael Torres², Aisha Patel¹, James O\'Brien³, Yuki Tanaka¹',
  affiliations: [
    '¹ Department of Immunology, University of California San Francisco',
    '² Division of Gastroenterology, Johns Hopkins University',
    '³ Liver Research Centre, King\'s College London',
  ],
  journal: 'Nature Immunology',
  submitted: 'Feb 12, 2024',
  wordCount: 6200,
  figures: 7,
  sections: [
    {
      title: 'Abstract',
      paragraphs: [
        'Cholestatic liver diseases are characterized by impaired bile flow, leading to hepatic accumulation of bile acids and subsequent inflammation. Kupffer cells, the resident macrophages of the liver, play a central role in mediating this inflammatory response. This study investigates the molecular mechanisms by which Kupffer cells sense bile acid accumulation and initiate pro-inflammatory signaling cascades involving TNF-α, IL-6, and IL-1β.',
        'Using single-cell RNA sequencing of murine liver tissue, we identify a previously uncharacterized subpopulation of Kupffer cells that are particularly responsive to cholestatic stress. Our findings reveal novel therapeutic targets for managing inflammation in primary biliary cholangitis and primary sclerosing cholangitis.',
      ],
    },
    {
      title: 'Introduction',
      paragraphs: [
        'Cholestatic liver diseases encompass a spectrum of disorders characterized by impaired bile formation or flow, resulting in the accumulation of bile acids and other potentially toxic biliary constituents within the liver parenchyma. These conditions, including primary biliary cholangitis (PBC) and primary sclerosing cholangitis (PSC), affect approximately 1 in 1,000 individuals worldwide and represent a significant cause of liver-related morbidity and mortality.',
        'The hepatic immune system plays a critical role in the pathogenesis of cholestatic injury. Among the various immune cell populations resident in the liver, Kupffer cells — the tissue-resident macrophages of the liver — have emerged as key orchestrators of the inflammatory response to cholestatic stress. These cells, which constitute approximately 80-90% of all tissue macrophages in the body, are strategically positioned within the hepatic sinusoids where they continuously sample the portal blood for pathogens and danger signals.',
        'Despite decades of research into Kupffer cell biology, the precise mechanisms by which these cells detect and respond to elevated bile acid concentrations remain incompletely understood. Previous studies have implicated Toll-like receptor (TLR) signaling and the inflammasome pathway in Kupffer cell activation during cholestasis, but the upstream sensors and the heterogeneity of Kupffer cell responses have not been fully characterized.',
        'In this study, we employ single-cell RNA sequencing (scRNA-seq) to comprehensively profile the transcriptomic landscape of Kupffer cells during experimental cholestasis in mice. We identify a novel subpopulation of Kupffer cells, which we term "cholestasis-associated Kupffer cells" (CA-KCs), that exhibit a distinct transcriptional program characterized by the upregulation of bile acid sensing receptors and pro-inflammatory mediators.',
      ],
    },
    {
      title: 'Methods',
      paragraphs: [
        'Male C57BL/6J mice (8-10 weeks old) were obtained from Jackson Laboratory. Experimental cholestasis was induced by bile duct ligation (BDL) performed under isoflurane anesthesia. Sham-operated mice served as controls. All procedures were approved by the Institutional Animal Care and Use Committee (Protocol #2023-0156) and were conducted in accordance with NIH guidelines.',
        'Liver tissue was harvested at days 3, 7, and 14 post-BDL. Single-cell suspensions were prepared using a two-step collagenase perfusion technique. Kupffer cells were enriched by magnetic-activated cell sorting (MACS) using F4/80 microbeads (Miltenyi Biotec). Cell viability was confirmed to be >90% by trypan blue exclusion.',
        'Libraries were prepared using the 10x Genomics Chromium Single Cell 3\' v3.1 chemistry and sequenced on an Illumina NovaSeq 6000 platform. Raw sequencing data were processed using Cell Ranger (v7.0), and downstream analysis was performed using Seurat (v4.3) in R. Quality control filters removed cells with fewer than 200 detected genes, more than 5,000 detected genes, or more than 10% mitochondrial gene content.',
        'For functional validation, we performed in vitro experiments using primary mouse Kupffer cells isolated from naive C57BL/6J mice. Cells were treated with taurocholic acid (TCA, 100 μM) or glycochenodeoxycholic acid (GCDCA, 50 μM) for 6, 12, and 24 hours. Cytokine production was measured by ELISA (R&D Systems) and gene expression was quantified by qRT-PCR.',
      ],
    },
    {
      title: 'Results',
      paragraphs: [
        'Single-cell RNA sequencing of liver tissue from BDL and sham-operated mice yielded a total of 47,832 high-quality single-cell transcriptomes after quality control filtering. Unbiased clustering analysis revealed 14 distinct cell populations, including hepatocytes, cholangiocytes, endothelial cells, hepatic stellate cells, and multiple immune cell subsets.',
        'Focused re-clustering of the F4/80+ Kupffer cell population (n = 8,246 cells) identified five transcriptionally distinct subpopulations. Notably, a previously undescribed cluster of 1,847 cells (22.4% of all Kupffer cells) was present almost exclusively in BDL mice (day 7 and 14) and was virtually absent in sham controls. We designated this population as cholestasis-associated Kupffer cells (CA-KCs).',
        'Differential gene expression analysis revealed that CA-KCs were characterized by marked upregulation of TGR5 (Gpbar1), FXR (Nr1h4), and S1PR2 — receptors known to mediate cellular responses to bile acids. Additionally, CA-KCs showed significantly elevated expression of pro-inflammatory cytokines including Tnf (log₂FC = 3.2, p < 10⁻⁴⁵), Il6 (log₂FC = 2.8, p < 10⁻³⁸), and Il1b (log₂FC = 4.1, p < 10⁻⁵²) compared to homeostatic Kupffer cell populations.',
        'Trajectory analysis using Monocle3 suggested that CA-KCs derive from a transitional Kupffer cell state characterized by intermediate expression of inflammatory markers and bile acid receptors. This differentiation trajectory was associated with progressive upregulation of NF-κB pathway components and NLRP3 inflammasome genes.',
        'In vitro validation experiments confirmed that treatment of primary Kupffer cells with bile acids (TCA and GCDCA) induced a transcriptional program closely resembling the CA-KC signature observed in vivo. TCA treatment resulted in a dose-dependent increase in TNF-α secretion (2.4-fold at 50 μM, 5.1-fold at 100 μM; p < 0.001), while GCDCA preferentially induced IL-1β release through an NLRP3-dependent mechanism.',
      ],
    },
    {
      title: 'Discussion',
      paragraphs: [
        'Our study provides the first comprehensive single-cell transcriptomic atlas of Kupffer cells during experimental cholestasis, revealing previously unappreciated heterogeneity in the macrophage response to cholestatic injury. The identification of cholestasis-associated Kupffer cells (CA-KCs) as a distinct, functionally specialized subpopulation represents a significant advance in our understanding of hepatic immunopathology.',
        'The finding that CA-KCs express elevated levels of bile acid receptors, particularly TGR5 and FXR, suggests a direct mechanism by which these cells sense and respond to the accumulation of bile acids in the hepatic microenvironment. This is consistent with recent reports demonstrating TGR5-mediated inflammatory signaling in other macrophage populations, but extends these observations by identifying the specific cell subset responsible.',
        'Several limitations of our study should be acknowledged. First, the BDL model, while widely used, represents an acute obstructive cholestasis that may not fully recapitulate the chronic, progressive nature of human cholestatic diseases such as PBC and PSC. Second, our scRNA-seq analysis was performed at selected time points and may not capture the full temporal dynamics of Kupffer cell reprogramming. Third, the in vitro validation experiments used isolated primary Kupffer cells, which may behave differently from cells in their native hepatic niche.',
        'In conclusion, our identification of CA-KCs as key mediators of cholestatic inflammation opens new avenues for therapeutic intervention. Targeting the TGR5-NF-κB axis specifically in CA-KCs could provide a more precise approach to managing hepatic inflammation while preserving the beneficial homeostatic functions of other Kupffer cell subsets. Future studies should explore the translational relevance of these findings in human cholestatic liver diseases.',
      ],
    },
  ],
}
