import { BackToTop } from "@/components/BackToTop";
import { PageShell } from "@/components/PageShell";
import { ZoomableFigure } from "@/components/ZoomableFigure";

export default function LivingWithEbolaPage() {
  return (
    <PageShell id="living-with-ebola-page-top">
      <main className="w-full max-w-[64rem] mx-auto pt-[clamp(2rem,5vw,4rem)] pb-40 compact:pt-8 compact:pb-16">
        <header className="mb-[clamp(2rem,5vw,4rem)] compact:mb-8">
          <h1 className="my-0 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-center text-balance compact:text-[clamp(1.5rem,10vw,2.25rem)]">
            Living with Ebola
          </h1>
        </header>

        <article className="grid gap-y-[clamp(2rem,5vw,4rem)] compact:gap-y-8">
          <ZoomableFigure
            src="/assets/living-with-ebola-zayzay-mulba.avif"
            alt="Ebola survivor Zayzay Mulba standing in green scrubs at MSF's ELWA-3 Ebola treatment center in Monrovia, Liberia."
            width={1000}
            height={669}
            credit="Image credit: Malin Lager / MSF"
            dialogId="living-with-ebola-zayzay-mulba-zoom-dialog"
            dialogLabel="Enlarged portrait of Zayzay Mulba"
            figureClassName="w-full max-w-[48rem] min-w-0 mx-auto my-0"
          />

          <section className="text-section w-full max-w-[38rem] min-w-0 mx-auto">
            <p className="my-0">
              Zayzay Mulba’s story highlights the confusion and uncertainty
              surrounding Ebola during the early days of the outbreak. Many people
              struggled to discern Ebola from other illnesses, while rumors and
              distrust of the government and international organizations made it
              difficult to know what to believe. Even after recovery, survivors like
              Mulba and Rebecca Jonson faced lasting health challenges and social
              stigma. Their experiences eventually helped bring survivors together
              through organizations like the Sierra Leone Association of Ebola
              Survivors, giving them a collective voice to advocate for support and
              recognition.
            </p>
          </section>
        </article>
      </main>
      <BackToTop targetId="living-with-ebola-page-top" />
    </PageShell>
  );
}
