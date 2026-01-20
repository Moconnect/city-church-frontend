import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Events from "../components/sections/Events";
import Community from "../components/sections/Community";


const Home = () => {
  return (
    <div className="min-h-screen bg-[#faf8f7]">
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Events />
        <Community />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
