import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Creative Developer | Portfolio",
  description: "A high-end scrollytelling personal portfolio website.",
};

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen relative">
      <Navbar />
      <div id="intro" className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <About />
    </main>
  );
}
