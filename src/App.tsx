import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Activity from './components/Activity';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Background />
      <Nav />
      <Hero />
      <main id="conteudo" className="mx-auto flex max-w-6xl flex-col gap-20 px-5 pb-20 sm:px-8 sm:gap-24">
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Activity />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
