import ArticlePage from '../../components/articles/ArticlePage';
import rows from '../../i18n/blogs/makemytrip.json';
import { useTranslations } from '../../i18n/LanguageContext';

export default function MakeMyTrip() {
  const t = useTranslations(rows);

  return (
    <ArticlePage
      path="/blogs/makemytrip"
      docTitle="MakeMyTrip vs MakeMyIndiaTrip: The Trade Mark War | Biswajit Sarkar"
      lead={t('When Reputation Travels Faster Than Innovation: Lessons from MakeMyTrip (India) (P) Ltd. v. MakeMyIndiaTrip')}
    >
      <p>
        {t(
          'In contemporary commerce, where digital visibility often comes before commercial credibility, a trademark is no longer just a legal identifier. It is a store of trust, memory and market power. Few recent disputes illustrate this better than MakeMyTrip (India) (P) Ltd. v. MakeMyIndiaTrip, a case that has again drawn judicial attention to how thin the line between inspiration and imitation can be in the digital economy.',
        )}
      </p>
      <p>
        {t(
          'For legal professionals and business leaders, the dispute is a timely reflection on a question that sounds simple but is not: how much similarity is too much?',
        )}
      </p>
      <h2>{t('The Dispute')}</h2>
      <p>
        {t(
          'The controversy began when MakeMyTrip, one of India\'s most recognisable travel platforms and a long-established player in online travel, approached the Delhi High Court. It accused a business using the mark "MakeMyIndiaTrip" of trademark infringement and passing off. The plaintiff\'s case was direct: the defendant had not arrived at a similar name by chance. It was, the plaintiff argued, an attempt to benefit from years of carefully built goodwill and consumer recognition, the kind of reputation that cannot be bought overnight.',
        )}
      </p>
      <p>
        {t(
          'At first glance, the difference might seem merely semantic: the defendant had added a geographical descriptor, "India". But trademark law rarely rewards cosmetic changes of that kind. Courts have repeatedly recognised that consumers do not make forensic comparisons when deciding what to book. They rely on imperfect recollection and on the overall commercial impression a mark leaves.',
        )}
      </p>
      <h2>{t("The Court's Approach")}</h2>
      <p>
        {t(
          'Against that commercial reality, the Delhi High Court took a firm position. Granting interim protection to MakeMyTrip, the Court restrained the use of "MakeMyIndiaTrip", along with associated trade names, domain names, logos and other business identifiers, in connection with travel services. The Court observed, prima facie, that adding the word "India" did not create enough distinctiveness to dispel the likelihood of confusion. In other words, the contested mark appeared capable of appropriating the reputation that the earlier, established proprietor had built over time.',
        )}
      </p>
      <p>
        {t(
          "The ruling's significance extends beyond the travel industry. Trademark law, under the framework of the Trade Marks Act, 1999, does not protect words or symbols in isolation; it protects a commercial identity. The rationale is straightforward: markets function only when customers can confidently tell one business from another. Where similarity causes confusion, the law steps in not merely to protect private rights but to preserve public trust.",
        )}
      </p>
      <h2>{t('Lessons for Lawyers and Businesses')}</h2>
      <p>
        {t(
          'For lawyers advising corporate clients, the case underlines a reality that is increasingly hard to ignore: trademark clearance cannot be treated as a procedural afterthought. In an era of algorithmic search, mobile interfaces and platform-led discovery, businesses are judged in seconds and remembered in fragments. Similarity in names, domains, colours or digital presentation can trigger legal action as well as gradual erosion of reputation.',
        )}
      </p>
      <p>
        {t(
          'The judgment also reflects growing judicial sensitivity to online brand architecture. Modern infringement rarely takes the form of identical shopfronts on neighbouring streets; it appears in domain names, search results, app listings and visual shorthand. The digital consumer seldom stops to check who owns what. Recognition itself becomes a form of currency.',
        )}
      </p>
      <p>
        {t(
          'For business leaders, the lesson is equally strategic. Sustainable competitive advantage cannot be built on resemblance. Imitating a famous company with small adjustments may look commercially attractive at first, but it is legally risky in the long run. Distinctiveness is not a regulatory burden; it is an economic asset.',
        )}
      </p>
      <p>
        {t(
          'The dispute also reflects a broader shift in intellectual property enforcement. Courts are looking not only at literal similarity but at commercial intent. Scrutiny becomes considerably stricter where branding appears designed to evoke an established market leader, and the inquiry moves from what a business says it intended to what customers are likely to perceive.',
        )}
      </p>
      <p>
        {t(
          'Perhaps the most lasting lesson of MakeMyTrip v. MakeMyIndiaTrip is that while brand equity builds slowly, vulnerability can grow quickly. Years of investment in advertising, customer experience and market positioning can be diluted by strategic copying unless legal protections are actively enforced, not merely held on paper.',
        )}
      </p>
      <p>
        {t(
          "In a market full of lookalikes and accelerated by digital commerce, originality is no longer just an aesthetic quality. It is both a legal necessity and a genuine commercial differentiator. The Court's intervention is therefore more than an injunction: it is a reminder that reputation now travels faster than the product itself, and that the law remains vigilant against anyone trying to trade under another's banner.",
        )}
      </p>
    </ArticlePage>
  );
}
