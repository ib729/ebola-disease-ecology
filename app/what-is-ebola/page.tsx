import { BackToTop } from "@/components/BackToTop";
import { SiteHeader } from "@/components/SiteHeader";
import { ZoomableFigure } from "@/components/ZoomableFigure";

export default function WhatIsEbolaPage() {
  return (
    <div className="ebola-page" id="ebola-page-top">
      <SiteHeader variant="ebola" />

      <header className="hero relative isolate box-border flex min-h-[80svh] w-full items-center justify-center overflow-hidden py-[clamp(2rem,5vw,4rem)] px-[var(--page-gutter)] compact:min-h-[60svh] compact:py-16">
        <h1
          className="hero-title relative w-full max-w-[38rem] min-w-0 mx-auto my-0 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] text-center text-balance compact:text-[clamp(2.25rem,12vw,4rem)]"
        >
          What is Ebola?
        </h1>
        <div className="pointer-events-none absolute inset-y-0 left-[clamp(1rem,6vw,6rem)] right-[clamp(1rem,6vw,6rem)] mx-auto max-w-[72rem] px-2 compact:px-0 -z-10">
          <img
            src="/assets/ebola-virus.avif"
            alt=""
            aria-hidden="true"
            width={550}
            height={367}
            fetchPriority="high"
            className="pointer-events-none block h-full w-full object-cover opacity-20"
          />
          <small className="absolute bottom-3 right-2 compact:right-0 text-[0.8rem] leading-[1.3] text-[#aaa]">
            Image credit: Boston University
          </small>
        </div>
      </header>

      <main className="article grid grid-cols-[minmax(1rem,1fr)_minmax(0,38rem)_minmax(1rem,1fr)] items-start gap-y-[clamp(2rem,5vw,4rem)] w-full max-w-none mx-0 pt-8 pb-40 compact:grid-cols-[minmax(var(--page-gutter),1fr)_minmax(0,38rem)_minmax(var(--page-gutter),1fr)] compact:gap-y-4 compact:pt-0 compact:pb-16">
        <section className="text-section col-start-2 min-w-0">
          <p className="my-[1em] compact:mt-4 compact:mb-4 compact:text-justify">
            Ebola causes the overall function of the cardiovascular system and
            various organ systems to diminish, demonstrating through both
            “dry” and “wet” symptoms. “Dry” symptoms include fever, aches, and
            fatigue, while “wet” symptoms include diarrhea, vomiting, and
            bleeding. Ebola is also known to cause hemorrhaging, hence its
            denotation as a viral hemorrhagic fever.
          </p>
        </section>

        <section className="visual-section col-span-full box-border w-full min-w-0 px-[var(--page-gutter)]">
          <ZoomableFigure
            src="/assets/ebola-outbreak-map.avif"
            alt="Map of reported Ebola outbreaks in Africa since 1976; circle size shows case count and color shows virus species, with outbreaks concentrated in West and Central Africa."
            width={1600}
            height={2000}
            credit="Image credit: CDC Ebola Outbreaks"
            creditAsSmall
            dialogId="map-zoom-dialog"
            dialogLabel="Enlarged Ebola outbreak map"
            figureClassName="map-figure w-full max-w-[48rem] min-w-0 mx-auto my-0"
          />
        </section>

        <section className="text-section col-start-2 min-w-0">
          <p className="my-[1em] compact:mt-0 compact:mb-4 compact:text-justify">
            As a zoonotic disease, it is generally considered to have been
            introduced to human hosts through infected organisms like fruit bats
            and porcupines. Ebola can also only be passed from person to person
            through contact with infected fluids, and is notably not airborne.
            This leads to a much lower infection rate than diseases like
            COVID-19. According to the CDC, in the past 50 years, ebola has
            caused 35,000 cases compared to COVID-19’s hundreds of millions
            since 2020 (“Ebola Disease Basics” 2026). While this is true, it’s
            also important to note that case reports from West and Central
            Africa are generally underreported because of conflict in the region
            interfering with proper data being collected, as well as a lack of
            healthcare professionals to document as such.
          </p>
        </section>
      </main>

      <BackToTop />
    </div>
  );
}
