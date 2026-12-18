import { HeroMap } from "@/components/HeroMap";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <div className="home">
      <SiteHeader variant="home" />
      <HeroMap />
    </div>
  );
}
