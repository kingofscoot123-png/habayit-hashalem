import { Hero } from "@/components/sections/Hero";
import { MeetMichael } from "@/components/sections/MeetMichael";
import { Pain } from "@/components/sections/Pain";
import { Treat } from "@/components/sections/Treat";
import { Methods } from "@/components/sections/Methods";
import { About } from "@/components/sections/About";
import { Credentials } from "@/components/sections/Credentials";
import { Why } from "@/components/sections/Why";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { BackToTop } from "@/components/BackToTop";
import { Quotes } from "@/components/sections/Quotes";
import { Posts } from "@/components/sections/Posts";
import { Faq } from "@/components/sections/Faq";
import { AssessmentWidget } from "@/components/sections/AssessmentWidget";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Page() {
  return (
    <main id="top" className="studio-main relative z-10 min-h-screen">
      <ScrollProgress />
      <Nav />
      <Hero />
      <MeetMichael />
      <Pain />
      <Treat />
      <Methods />
      <About />
      <Credentials />
      <Why />
      <ImpactStats />
      <Quotes />
      <Posts />
      <AssessmentWidget />
      <Faq />
      <Footer />
      <WhatsAppFab />
      <BackToTop />
    </main>
  );
}
