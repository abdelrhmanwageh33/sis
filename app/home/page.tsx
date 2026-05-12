import CTA from "./_components/CTA";
import Features from "./_components/Features";
import Hero from "./_components/Hero";
import Education from "./_components/Education";
import SolutionPreview from "./_components/SolutionPreview";
import Feature from "../_components/Feature";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Feature srcbg="/img/hero.png" srcsm="/img/herosmal.png" alt="Dental implant system reference image" h1="A new generation of restorative design" p="Offering a premium range of dental implants designed for high performance and reliability, backed by groundbreaking scientific innovation." rout="/product" />
           <Feature srcsm="/img/Ssmal.webp" srcbg="/img/S series homepage banner 02_0.png (1).webp" alt="Dental implant system reference image" h1="S series implants" p="One powerful connection that delivers more than simplicity." rout="/product" />
      <Education />
      <CTA />
    </>
  );
}
