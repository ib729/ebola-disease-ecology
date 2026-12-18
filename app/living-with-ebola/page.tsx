import { PageShell } from "@/components/PageShell";

export default function LivingWithEbolaPage() {
  return (
    <PageShell>
      <main className="w-full max-w-[64rem] mx-auto pt-[clamp(2rem,5vw,4rem)] pb-40 compact:pt-8 compact:pb-16">
        <header className="mb-[clamp(2rem,5vw,4rem)] compact:mb-8">
          <h1 className="my-0 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-center text-balance compact:text-[clamp(1.5rem,10vw,2.25rem)]">
            Living with Ebola
          </h1>
        </header>

        <article className="text-section w-full max-w-[38rem] min-w-0 mx-auto space-y-[1em]">
          <p>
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
        </article>
      </main>
    </PageShell>
  );
}
