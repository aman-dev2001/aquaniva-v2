import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { heroImages } from "@/data/hero-images";

export default function NotFound() {
  return (
    <PageHero align="center" eyebrow="Error 404" title="This page swam away" lead="The page you are looking for may have moved or no longer exists." images={heroImages.notFound}>
      <HeroActions>
        <ButtonLink href="/" size="lg">Back to home<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
        <ButtonLink href="/contact" variant="ghost-light" size="lg">Contact Us</ButtonLink>
      </HeroActions>
    </PageHero>
  );
}
