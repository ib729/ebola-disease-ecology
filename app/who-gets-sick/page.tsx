import { BackToTop } from "@/components/BackToTop";
import { PageShell } from "@/components/PageShell";
import { ZoomableFigure } from "@/components/ZoomableFigure";

export default function WhoGetsSickPage() {
  return (
    <PageShell id="who-gets-sick-page-top">
      <main className="w-full max-w-[64rem] mx-auto pt-[clamp(2rem,5vw,4rem)] pb-40 compact:pt-8 compact:pb-16">
        <header className="mb-[clamp(2rem,5vw,4rem)] compact:mb-8">
          <h1 className="my-0 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-center text-balance compact:text-[clamp(1.5rem,10vw,2.25rem)]">
            Who Gets Sick?
          </h1>
        </header>

        <article className="grid gap-y-[clamp(2rem,5vw,4rem)] compact:gap-y-8">
          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto">
            <p className="my-0">
              The ebola virus family includes a family of viruses called
              orthoebolaviruses. The four strains that cause illness in humans are
              the Orthoebolavirus zairense (ZEBOV), Orthoebolavirus sudanense
              SEBOV), Orthoebolavirus taiense (TAFV), and Orthoebolavirus
              bundibugyoense (BDBV). There are two other notable strains that
              cause diseases in non-human primates, such as apes and chimpanzees,
              but often have asymptomatic to minimal human infections (Weyer et
              al. 21). Ebolaviruses are generally considered to have been
              introduced to human hosts through infected organisms like fruit bats
              and porcupines. Ebola can also only be passed from person to person
              through contact with infected fluids, and is notably not airborne.
              It’s largely found in Sub-Saharan Africa, predominantly in central
              Africa (Sudan, DRC, Uganda) and the coastal region of West Africa
              (Guinea, Sierra Leone, and Cote d’Ivoire).
            </p>
          </section>

          <ZoomableFigure
            src="/assets/who-gets-sick-ppe.avif"
            alt="Healthcare workers prepare personal protective equipment before entering an Ebola treatment unit in Liberia."
            width={2000}
            height={1333}
            credit={
              <>
                Image credit: Athalia Christie /{" "}
                <a href="https://www.flickr.com/photos/cdcglobal/15107688156/">
                  CDC Global
                </a>
                ,{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Preparing_to_enter_Ebola_treatment_unit_(5).jpg">
                  source
                </a>
                ,{" "}
                <a href="https://creativecommons.org/licenses/by/2.0/">
                  CC BY 2.0
                </a>
              </>
            }
            dialogId="who-gets-sick-ppe-zoom-dialog"
            dialogLabel="Enlarged PPE preparation photo"
            figureClassName="w-full max-w-[48rem] min-w-0 mx-auto my-0"
          />

          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto space-y-[1em]">
            <p className="my-0">
              Both the lack of sanitation and the circumstances leading the people
              of these regions to infection can be attributed to the political and
              economic turmoil coinciding with the largest ebola outbreaks.
            </p>
            <p className="my-0">
              The healthcare system structure in many of these countries also
              struggle to accommodate the levels of illness present in these
              societies. Because of the underfunded medical programs, physicians
              lack the monetary motivation to travel to countries with demand for
              medical professionals, preventing these places from gaining
              physicians with international training. Furthermore, as of 2022, it’s
              said that only 31% of the population of the African Union have access
              to safely managed sanitation (UNICEF 2022). When trying to counter
              the spread of ebola, sanitation is one of the most important factors
              to consider.
            </p>
          </section>

          <ZoomableFigure
            src="/assets/who-gets-sick-fruit-bat.avif"
            alt="A close-up of a fruit bat at the Royal Ontario Museum."
            width={2000}
            height={1333}
            credit={
              <>
                Image credit: Thomas Quine /{" "}
                <a href="https://www.flickr.com/photos/quinet/27885290777/">
                  Flickr
                </a>
                ,{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Face_of_a_fruit_bat_(27885290777).jpg">
                  source
                </a>
                ,{" "}
                <a href="https://creativecommons.org/licenses/by/2.0/">
                  CC BY 2.0
                </a>
              </>
            }
            dialogId="who-gets-sick-fruit-bat-zoom-dialog"
            dialogLabel="Enlarged fruit bat photo"
            figureClassName="w-full max-w-[48rem] min-w-0 mx-auto my-0"
          />

          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto">
            <p className="my-0">
              These ebola outbreaks overlap with immense conflict in the
              sub-Saharan region. During the 2013-2016 epidemic, the countries most
              affected included those in the southwestern portion of West Africa,
              including Guinea, Sierra Leone, and Liberia. During this time, there
              were a series of conflicts and coups in neighboring countries
              (Kousoulis et al. 2023), leading to immense political uncertainty.
              During these conflicts, basic necessities become harder to gain
              access to, such as food, water, and medicine. Families may have to
              move from their communities to escape violence, dampening their
              existing care networks. By abandoning the places in which they have
              made their home, it introduces additional stressors into their lives,
              weakening their livelihood. Then, the focus that would have been on
              improving their family’s health is diverted to simply surviving the
              shift to a new home. Many of these refugees suffer starvation,
              weakening their immune system and increasing infection rates for many
              diseases, including ebola.
            </p>
          </section>
        </article>
      </main>
      <BackToTop targetId="who-gets-sick-page-top" />
    </PageShell>
  );
}
