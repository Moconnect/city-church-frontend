import Header from "./components/layout/Header";

import Home from "./pages/Home";
import Footer from "./components/layout/Footer";


const App = () => {
  return (
    <div className="min-h-screen bg-[#faf8f7] font-sans">
      <Header />
      <Home />
      <Footer />
    </div>
  );
};

export default App;
