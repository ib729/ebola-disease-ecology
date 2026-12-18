import { BackToTop } from "@/components/BackToTop";
import { PageShell } from "@/components/PageShell";

export default function PolicyPage() {
  return (
    <PageShell id="policy-page-top">
      <main className="w-full max-w-[64rem] mx-auto pt-[clamp(2rem,5vw,4rem)] pb-40 compact:pt-8 compact:pb-16">
        <header className="mb-[clamp(2rem,5vw,4rem)] compact:mb-8">
          <h1 className="my-0 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-center text-balance compact:text-[clamp(1.5rem,10vw,2.25rem)]">
            Policy Recommendations
          </h1>
        </header>

        <article className="text-section w-full max-w-[38rem] min-w-0 mx-auto space-y-[1em]">
          <p className="my-0">
            Addressing Ebola requires more than responding to outbreaks after they happen. It needs long-term investment in healthcare infrastructure, disease prevention, and international cooperation. Governments should prioritize strengthening healthcare systems in vulnerable communities by investing in local medical facilities, training healthcare workers, and ensuring access to essential medical supplies and emergency response systems. Improving disease surveillance and early detection is equally important, allowing healthcare professionals to identify potential cases and coordinate with public health authorities before outbreaks can spread further.
          </p>
          <p className="my-0">
            Community education should also be a central part of Ebola prevention. Public health organizations should work alongside local leaders to provide accurate information about how Ebola spreads, how communities can protect themselves, and where individuals can access medical assistance. Finally, wealthier countries and international organizations must increase financial and logistical support to help lower-income countries develop sustainable healthcare systems. Organizations like Gavi, the Vaccine Alliance, demonstrate the role international partnerships play in expanding access to vaccines and supporting disease prevention.
          </p>
        </article>
      </main>
      <BackToTop targetId="policy-page-top" />
    </PageShell>
  );
}
