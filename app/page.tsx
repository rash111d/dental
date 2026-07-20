import { About } from "@/components/sections/About";
import { AppointmentForm } from "@/components/sections/AppointmentForm";
import { BackToTop } from "@/components/layout/BackToTop";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Benefits } from "@/components/sections/Benefits";
import { Contacts } from "@/components/sections/Contacts";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { Doctors } from "@/components/sections/Doctors";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TreatmentTimeline } from "@/components/sections/TreatmentTimeline";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Services />
        <Doctors />
        <BeforeAfter />
        <Testimonials />
        <TreatmentTimeline />
        <FAQ />
        <AppointmentForm />
        <Contacts />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
