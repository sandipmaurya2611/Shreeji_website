import { BrowserRouter, Routes, Route } from "react-router-dom";
import Aboutus from "./pages/Aboutus";
import Home from "./pages/Home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import Product from "./pages/Product";
import ScrollToTop from "./components/withScrollToTop";
import Float from "./components/FloatContaction";
function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
    <Float/>
      <Navbar />
      <Routes>
=        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/Product" element={<Product />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
