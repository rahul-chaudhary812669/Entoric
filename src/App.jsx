import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Products from "./components/Product.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";



function App() {
  return (<>

  <BrowserRouter>
  <ScrollToTop/>
  <Navbar/>

  <Routes>
    <Route path="/" element={
      <>
      <Home/>
      <About/>
      <Products/>
      <Contact/> 
      </>
  }   />
     
     <Route path="/about" element={ <>
      <About/>
      <Products/>
      <Contact/> 
     </> }/>
    <Route path="/products" element={ <Products/> } />
    <Route path="/products/:categorySlug/:productSlug" element={ <ProductDetails/> } /> 
    <Route path="/contact" element={ <Contact/> } />
  
  </Routes>
    <Footer/>
  </BrowserRouter>
   
  
  
  

 </>)
}

export default App