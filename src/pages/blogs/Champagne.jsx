import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/blogs/champagne.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function Champagne() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/blogs/champagne"
      docTitle="Champagne and Cultural Heritage Law | Biswajit Sarkar"
      lead={t('Geographical Indications, Terroir, and the Protection of a Name')}
    >
      <h2>{t('Introduction')}</h2>
      <p>
        {t(
          "Few words in the global commercial lexicon carry the combined weight of legal complexity, cultural meaning, and economic consequence that 'Champagne' does. Long before it became a term of art in intellectual property law, it was a French region, a medieval trading hub, and eventually the birthplace of the world's most celebrated sparkling wine. Today, the lawful use of that name sits at the convergence of geographical indication law, cultural heritage protection, and international trade regulation, and the disputes surrounding it have shaped some of the most consequential developments in modern intellectual property law.",
        )}
      </p>
      <p>
        {t(
          'This article examines the multi-layered legal framework governing the Champagne designation, tracing its evolution from French domestic appellation law through the TRIPS Agreement and EU Protected Designation of Origin regime, before considering its UNESCO cultural heritage dimensions, the doctrine of genericism, enforcement mechanisms, and unresolved contemporary challenges.',
        )}
      </p>
      <h2>{t('Historical and Domestic Legal Foundations')}</h2>
      <p>
        {t(
          'The legal identity of Champagne as a geographically bounded product was not the product of a single legislative act. It was built up through successive French statutes aimed at countering the widespread misrepresentation and fraud that permeated the wine trade. The Law of 1 August 1905 first prohibited fraudulent use of geographic trade names. The Law of 5 August 1908 allowed the government to delimit viticultural areas by decree. When Champagne growers rioted in 1911 in protest at the use of grapes from outside the delimited region, the political urgency of geographic delimitation became impossible to ignore.',
        )}
      </p>
      <p>
        {t(
          "This modern conception culminated in the Decree-Law of 30 July 1935, which established the Comité National des Appellations d'Origine and the Appellation d'Origine Contrôlée (AOC) system. Under this regime, a Champagne AOC designation signified not merely geographic origin but also compliance with a codified cahier des charges governing permitted grape varieties, yield limits, pressing methods, fermentation standards, and minimum ageing on the lees. This dual character, origin fused with production method, was the defining doctrinal innovation of the French appellation model and would later be transposed into European and international frameworks.",
        )}
      </p>
      <p>
        {t(
          'The Comité Interprofessionnel du Vin de Champagne (CIVC), established in 1941, serves as the institutional custodian of these norms, coordinating between growers and houses, policing misuse domestically and internationally, and acting as the legal voice of the Champagne industry in litigation worldwide. The delimited area consists of selected communes within the departments of Marne, Aube, Aisne, Haute-Marne and Seine-et-Marne, with permitted grape varieties dominated by Pinot Noir, Pinot Meunier and Chardonnay.',
        )}
      </p>
      <h2>{t('The International Legal Framework')}</h2>
      <p>
        {t(
          'The Paris Convention for the Protection of Industrial Property (1883) was the first multilateral treaty to address geographical indications, requiring members to act against goods bearing a false indication of their source. The Madrid Agreement of 1891 strengthened protection against false and deceptive indications of source. The Lisbon Agreement of 1958, administered by WIPO, established an international registration system for appellations of origin, and Champagne was among the early registrations. However, the absence of major consumer markets, most critically the United States, from the Lisbon system substantially limited its practical reach.',
        )}
      </p>
      <p>
        {t(
          "The Agreement on Trade-Related Aspects of Intellectual Property Rights (TRIPS), which entered into force on 1 January 1995 as an annex to the Marrakesh Agreement, represented a watershed moment in international GI law. Article 22(1) defines a geographical indication as one identifying a good originating in a territory where a given quality, reputation or other characteristic is essentially attributable to its geographical origin. Article 22(2) requires all WTO members to provide legal means to prevent the misleading use of geographical indications. For wines and spirits, Article 23 establishes a heightened standard: use of a geographical indication for wines or spirits not originating in the place it names is prohibited even where the true origin is disclosed, or where the name is accompanied by expressions such as 'kind', 'type' or 'style'. A label reading 'Australian-style Champagne' is therefore impermissible under Article 23, without any need to show that consumers are actually misled.",
        )}
      </p>
      <p>
        {t(
          "This stronger protection is, however, subject to exceptions set out in Article 24 of TRIPS. Under the grandfathering exception in Article 24(4), a member need not prevent continued use of a wine or spirit GI by its nationals or residents who had used it continuously for the same goods for at least ten years before 15 April 1994, or in good faith before that date. The genericness exception in Article 24(6) further provides that no member needs to protect a GI identical to a term that has become customary in common language as the common name for goods in its territory. These provisions have enabled the United States to maintain that 'Champagne' is, within American domestic commerce, a semi-generic term, a position that has been a persistent source of diplomatic friction with the European Union.",
        )}
      </p>
      <p>
        {t(
          "Within the EU, Regulation 1308/2013 and its predecessor instruments, now supplemented by Regulation (EU) 2024/1143, protect Champagne as a Protected Designation of Origin, providing automatic protection across all member states without the need for separate national registration. The concept of evocation is particularly potent: protection extends beyond literal use of the protected name to any labelling or presentation that brings the designation to mind for the average consumer, even without a false statement. In its 2021 'Champanillo' ruling, the Court of Justice of the EU confirmed that evocation can arise even where the name is used for services rather than wine. The 2006 EU-US Agreement on Trade in Wine partially addressed the transatlantic impasse by prohibiting new American label approvals using the Champagne name, while grandfathering pre-existing approvals indefinitely, a compromise that remains imperfect from the European perspective.",
        )}
      </p>
      <h2>{t('Champagne as Cultural Heritage')}</h2>
      <p>
        {t(
          "In July 2015, UNESCO inscribed 'Champagne Hillsides, Houses and Cellars' on the World Heritage List, recognising the outstanding universal value of the historic hillsides of Hautvillers, Aÿ and Mareuil-sur-Aÿ, the Avenue de Champagne in Épernay, and the chalk cellars of Saint-Nicaise Hill in Reims. The inscription acknowledged the development of the méthode champenoise as a landmark technical achievement, and the Champagne landscape as an outstanding example of a cultural landscape shaped by centuries of viticulture.",
        )}
      </p>
      <p>
        {t(
          'UNESCO World Heritage status does not, of itself, confer intellectual property rights or create an enforceable cause of action against misuse of the Champagne name. It operates in a distinct legal register, imposing heritage conservation obligations on the French state and establishing international recognition of outstanding universal value. Yet the inscription carries significant normative weight. It places Champagne in the category of collective cultural heritage rather than mere merchandise, an argument that supports the case for strong GI protection and lends moral weight to enforcement in export markets.',
        )}
      </p>
      <p>
        {t(
          'The 2003 UNESCO Convention for the Safeguarding of the Intangible Cultural Heritage, ratified by France in 2006, offers a complementary lens. The traditional knowledge embedded in Champagne production, spanning the pruning techniques of vignerons, the riddling and disgorgement processes perfected over generations, and the oral transmission of cellar practices, falls squarely within intangible cultural heritage as defined in Article 2 of that Convention. GI law thus functions, in practical effect, as one of the few available legal instruments for protecting traditional knowledge, by reserving the right to use a product name to those who possess and apply that knowledge. The protection of Champagne is, on this analysis, not merely a trade regulation exercise but an act of cultural property protection.',
        )}
      </p>
      <h2>{t('Genericism, Enforcement, and Outstanding Challenges')}</h2>
      <p>
        {t(
          'The doctrine of genericity represents the most persistent structural threat to exclusive GI protection. Under the United States Lanham Act, a term becomes generic, and therefore incapable of serving as an exclusive indicator of source, when it comes to denote a category of product rather than a specific origin in the minds of the relevant consuming public. The US has historically classified Champagne, along with Burgundy, Chablis, and Sherry, as semi-generic wine names, justifying continued domestic use. The EU regards this classification as an unjustified appropriation of a name belonging, by virtue of culture and law, exclusively to the producers of a specific French region. This philosophical divide, between a use-based, consumer-perception model and an origin-protection model that treats geographic provenance as intrinsic to product identity, has resisted full resolution at either the bilateral or the multilateral level.',
        )}
      </p>
      <p>
        {t(
          "Enforcement of the Champagne designation falls primarily to the CIVC, acting in coordination with the Institut National de l'Origine et de la Qualité (INAO) and the DGCCRF. Misuse of the AOC designation is a criminal offence under French law. The CIVC maintains a dedicated legal team that monitors global markets, has secured recognition of Champagne as a geographical indication in China and other major emerging markets, and deploys both GI law and trademark law as complementary enforcement tools. At the international level, the WTO dispute settlement mechanism is available in principle for systemic failures of GI protection, though it is slow, costly, and inaccessible to private parties. Negotiations on a multilateral register for wine and spirit GIs, mandated by TRIPS Article 23(4), remain stalled: the EU has sought a register with legal effect in all WTO members, while the US, Australia, Canada and others favour a voluntary database. International protection therefore still depends on a fragmented patchwork of bilateral agreements and domestic registrations.",
        )}
      </p>
      <p>
        {t(
          "Looking ahead, two challenges deserve particular attention. Climate change is altering the environmental conditions that constitute Champagne's terroir, raising questions about whether the geographic delimitation will continue to function as a reliable proxy for qualitative distinctiveness as temperatures rise and harvest phenology shifts. And the growth of digital commerce has introduced new vectors for infringement through domain names, online advertising, and digital marketplaces that existing GI frameworks address only partially. The UDRP administered by WIPO offers some relief for abusive domain name registrations, but its trademark-based logic is a poor fit for GI-based complaints.",
        )}
      </p>
      <h2>{t('Conclusion')}</h2>
      <p>
        {t(
          'Champagne illustrates, with exceptional clarity, the tensions inherent in using legal instruments to protect a product whose identity is rooted in place, tradition, and community. The legal architecture that has evolved around it represents a genuine achievement: it has established, at least in principle, that the Champagne name carries legal significance beyond mere branding. Yet the framework remains incomplete. The genericness doctrine retains potency in key markets, the multilateral register has not materialised, and emerging challenges from climate change and digital commerce remain incompletely addressed. The most productive direction for reform lies in a more explicit recognition that GI protection, at its core, is an instrument of cultural heritage preservation as much as trade regulation. If the law can be anchored to that understanding, the case for strong and coherent protection of names like Champagne becomes not merely defensible but compelling.',
        )}
      </p>
      <h2>{t('Selected References')}</h2>
      <ul className="article-sources">
        <li>
          Agreement on Trade-Related Aspects of Intellectual Property Rights, Annex 1C to the Marrakesh
          Agreement, 15 April 1994, 1869 UNTS 299, Arts 22–24.
        </li>
        <li>
          Convention for the Safeguarding of the Intangible Cultural Heritage, Paris, 17 October 2003,
          2368 UNTS 3, Art 2.
        </li>
        <li>
          Regulation (EU) No 1308/2013 of the European Parliament and of the Council of 17 December
          2013, OJ L347/671.
        </li>
        <li>
          Regulation (EU) 2024/1143 of the European Parliament and of the Council of 11 April 2024 on
          geographical indications for wine, spirit drinks and agricultural products.
        </li>
        <li>
          Case C-783/19, Comité Interprofessionnel du Vin de Champagne v GB ('Champanillo'),
          EU:C:2021:713.
        </li>
        <li>
          Lisbon Agreement for the Protection of Appellations of Origin and their International
          Registration, 31 October 1958, 923 UNTS 205.
        </li>
        <li>
          Agreement between the European Community and the United States of America on trade in wine,
          [2006] OJ L87/2, Art 6.
        </li>
        <li>UNESCO, 'Champagne Hillsides, Houses and Cellars', World Heritage List No 1465 (2015).</li>
        <li>
          Gangjee, D., Relocating the Law of Geographical Indications (Cambridge University Press,
          2012).
        </li>
        <li>O'Connor, B., The Law of Geographical Indications (Cameron May, 2004).</li>
        <li>
          Addor, F. and Grazioli, A., 'Geographical Indications beyond Wines and Spirits' (2002) 5
          Journal of World Intellectual Property 865.
        </li>
        <li>
          Creditt, E., 'Terroir vs. Trademarks' (2009) 11 Vanderbilt Journal of Entertainment and
          Technology Law 425.
        </li>
      </ul>
    </ArticlePage>
  );
}
