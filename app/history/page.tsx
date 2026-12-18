import { BackToTop } from "@/components/BackToTop";
import { PageShell } from "@/components/PageShell";
import { ZoomableFigure } from "@/components/ZoomableFigure";

export default function HistoryPage() {
  return (
    <PageShell id="history-page-top">
      <main className="w-full max-w-[64rem] mx-auto pt-[clamp(2rem,5vw,4rem)] pb-40 compact:pt-8 compact:pb-16">
        <article className="grid gap-y-[clamp(2rem,5vw,4rem)] compact:gap-y-8">
          <div className="history-intro flow-root">
            <header className="mb-[clamp(2rem,5vw,4rem)] compact:mb-8">
              <h1 className="my-0 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-center text-balance">
                History and Medicalization
              </h1>
            </header>
            <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto space-y-[1.55em]">
              <p>
                First identified in 1976 by a Belgian doctor, Peter Piot, Ebola
                quickly became a deadly, fast moving disease that mainly affects
                the African continent.
              </p>
              <p>
                The first “sighting” of Ebola came when Dr. Piot was sent a blood
                sample in a flask from a fellow Belgian doctor working in Zaire
                (now DRC), who was treating patients with a mysterious and fast
                moving illness and needed help in determining how to treat it.
              </p>
              <p>
                At first, it was thought to be marburg virus, which was discovered
                in 1967 and displays similar symptoms to Ebola, but under closer
                examination it was found to be something completely new that no
                one had encountered before.
              </p>
            </section>
          </div>
          <ZoomableFigure
            src="/assets/history-outbreaks-1976-2016.avif"
            alt="Timeline of Ebolavirus outbreaks from 1976 to 2016 and a bar chart comparing survived and fatal cases, with a much higher case total in 2014–2016 than in 1976–2014."
            width={1479}
            height={973}
            credit="Image credit: CDC’s Division of Creative Services"
            dialogId="history-outbreaks-zoom-dialog"
            dialogLabel="Enlarged Ebolavirus outbreaks chart"
            figureClassName="w-full max-w-[36rem] min-w-0 mx-auto my-0"
          />

          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto space-y-[1.55em]">
            <p>
              Dr. Piot then traveled to Zaire in order to see this outbreak
              first hand and try to contain it.
            </p>
            <p>
              He successfully set up quarantine zones and taught doctors and
              nurses in the small rural villages proper medical hygiene
              practices that would hopefully slow the spread of this virus.
            </p>
          </section>

          <ZoomableFigure
            src="/assets/history-response-team.avif"
            alt="Group of Ebola response workers posing together outdoors."
            width={2000}
            height={1500}
            credit={
              <>
                Image credit:{" "}
                <a href="https://www.science.org/content/article/part-one-virologists-tale-africas-first-encounter-ebola?referrer=https%3A%2F%2Fwww.google.com%2F">
                  Science Insider
                </a>
              </>
            }
            dialogId="history-response-team-zoom-dialog"
            dialogLabel="Enlarged Ebola response team photo"
            figureClassName="w-full max-w-[48rem] min-w-0 mx-auto my-0"
          />

          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto">
            <p className="my-0">
              Piot was successful in containing the outbreak, though there were
              not many advancements in treatments of the disease until much
              later.
            </p>
          </section>

          <ZoomableFigure
            src="/assets/history-peter-piot.avif"
            alt="Portrait of Peter Piot"
            width={600}
            height={800}
            credit="Image credit: NYT"
            dialogId="history-peter-piot-zoom-dialog"
            dialogLabel="Enlarged portrait of Peter Piot"
            figureClassName="w-full max-w-[24rem] min-w-0 mx-auto my-0"
          />
        </article>
      </main>
      <BackToTop targetId="history-page-top" />
    </PageShell>
  );
}
