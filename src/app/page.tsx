import Nav from "@/components/nav";
import Hero from "@/components/hero";
import RevGeni from "@/components/revgeni";
import Applications from "@/components/applications";
import Experience from "@/components/experience";
import Business from "@/components/business";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import Chat from "@/components/chat";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="relative z-10">
        <Hero />
        <RevGeni />
        <Applications />
        <Experience />
        <Business />
        <Skills />
        <Contact />
      </main>
      <Chat />
    </>
  );
}
