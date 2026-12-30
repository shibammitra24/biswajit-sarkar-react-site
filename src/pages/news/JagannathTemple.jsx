import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/news/jagannath-temple.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function JagannathTemple() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/news/jagannath-temple"
      docTitle="Can a Temple Own a Name? Jagannath Temple Says Yes | Biswajit Sarkar"
      description="The Shree Jagannath Temple Administration (SJTA) of the 12th-century Puri shrine has secured trademarks for sacred keywords and a logomark for its official logo, laying down a mechanism for the preservation of cultural identity and ethical business."
      lead={t(
        "Puri Jagannath Temple Secures IP Protection for 'Sacred' Words: A Move in the Right Direction for Heritage, Culture, and Business",
      )}
    >
      <p>
        {t(
          "In a rare move for an Indian place of worship, a shrine management has registered trademarks for keywords and a logomark associated with its name. The Shree Jagannath Temple Administration (SJTA) has filed for trademark registration of keywords associated with the 12th-century Puri Jagannath Temple, and of its official logo. By seeking legal protection for intangible heritage that carries both spiritual significance and commercial value in today's marketplace, the temple administration can help safeguard sanctity while opening avenues for economically viable business activity.",
        )}
      </p>
      <p>
        {t(
          'The initial reason was purely practical: the growing sale of souvenirs, apparel and online listings using sacred terms and symbols had begun to blur the line between devotional and commercial use. Grievances from priests, artisans and devotees, combined with the administrative difficulty of policing misuse in regional and online marketplaces, were key factors in the decision. The recent controversy over the use of the term "Dham" for the Digha project in West Bengal, where political backing for a new Jagannath temple sparked a dispute with Odisha over the historicity and sanctity of the term, only added fuel to the fire.',
        )}
      </p>
      <p>
        {t(
          "SJTA's filings are targeted and pragmatic. The administration has secured wordmarks for 'Patitapabana' (saviour of the fallen) and 'Ananda Bazaar' (the precinct where devotees partake of Mahaprasad), and obtained registration for the 'Neelachakra' logomark, the eight-spoked disc that crowns the main spire and now serves as the SJTA's official logo. Beyond these approvals, SJTA has filed applications to protect 26 additional items, including terms such as 'Srimandir', 'Jagannath Dham', 'Purusottam Kshetra', 'Shreekshetra', 'Bada Danda' and 'Mahaprasad', plus designs and other identifiers, aiming to prevent misrepresentation and preserve authenticity. These protections take the form of trademarks and certification marks: wordmarks protect text irrespective of font, logomarks protect the visual symbol, and certification marks enable the Temple to endorse authentic, temple-approved goods produced by registered artisans.",
        )}
      </p>
      <p>
        {t(
          'In law, these tools give SJTA grounds to contest unauthorised commercialisation within the registered classes of goods and services, including garments, souvenirs, printed material, digital reproductions and travel services. In practical terms, they create a mechanism that encourages legitimate commerce: certified artisans and traders may use the authentic brand label, command premium prices, and assure consumers that they are buying genuine, licensed products. They also preserve the line between legitimate academic and devotional use on the one hand and unauthorised commercialisation on the other.',
        )}
      </p>
      <p>
        {t(
          'To make the process work and achieve its intended goal, governance and oversight are essential. SJTA has published its identification criteria for pending applications and consulted legal experts and local stakeholders to inform its policy. Enforcement will depend on monitoring the market for infringement, taking down infringing listings online where applicable, and using effective dispute resolution mechanisms. The aim is not to punish infringers but to resolve disputes constructively. Licensing fees can then provide much-needed funds for temple maintenance and restoration, and for the benefit of artisans.',
        )}
      </p>
      <p>
        {t(
          "Similar instances show what cultural IP looks like in practice. In 2009, the Tirumala Tirupati Devasthanams obtained a Geographical Indication for the Tirupati Laddu and has used that protection to stop unauthorised sellers. Similarly, Palani's Panchamirtham received a GI tag in 2019, ensuring that the name is associated with authorised temple production. Beyond India, Māori communities in New Zealand have combined their cultural protocols with trademark mechanisms to protect taonga and cultural expressions. These examples show that intellectual property can do more than block misuse: used wisely, it can serve as a tool of stewardship.",
        )}
      </p>
      <p>
        {t(
          'The SJTA initiative also carries practical lessons for companies and policymakers. Companies and marketplace operators would be wise to extend their due diligence and engage with custodians from the outset. Legal departments will need to update clearance procedures to account for certification regimes in the cultural sector. To ease the transition, policymakers need to clarify the position on sacred terminology, certification marks and revenue governance.',
        )}
      </p>
      <p>
        {t(
          "The Puri Temple's step is both protective and generative: it shields centuries of ritual meaning from casual commercialisation while opening verified channels for communities to benefit. The lesson for institutional leaders and commercial partners is that protecting sacred words need not restrict access. It can create trusted markets, fund preservation, and ensure that traditions endure with dignity.",
        )}
      </p>
    </ArticlePage>
  );
}
