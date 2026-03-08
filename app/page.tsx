import { Hero } from "@/components/main/Hero";
import Skills  from "@/components/main/Skills";
import ProjectsNew  from "@/components/main/ProjectsNew";
import Blog from "@/components/main/Blog";
import Contact from "@/components/main/Contact";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <Skills />
        <ProjectsNew />
        <Blog />
        <Contact />
      </div>
    </main>
  );
}
