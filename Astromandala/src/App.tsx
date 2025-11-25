import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Courses } from "./components/Courses";
import { Community } from "./components/Community";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MagicalCursor } from "./components/MagicalCursor";

export default function App() {
  return (
    <div className="min-h-screen">
      <MagicalCursor />
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Community />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}