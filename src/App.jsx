import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Products from "./components/Product.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ProductCategories from "./components/ProductCategories.jsx";
import BestSellingProducts from "./components/BestSellingProducts.jsx";
import ProductCategoryPage from "./pages/ProductCategoryPage.jsx";
import OurMfgUnits from "./pages/OurMfgUnits.jsx";
import OurVision from "./pages/OurVision.jsx";
import OurRofcs from "./pages/OurROFCs.jsx";
import OurTeam from "./pages/OurTeam.jsx";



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
                            <ProductCategories/>
                            <BestSellingProducts/>
                            <Footer/>
                            </>
                            }   />
     
     <Route path="/about" element={ <>
                                  <About/>
                                  <ProductCategories/>
                                  <BestSellingProducts/>
                                  <About/>
                                  </> }/>
          
    

    <Route path="/products/:categorySlug" element={ <ProductCategoryPage/> } />
    <Route path="/products/:categorySlug/:productSlug" element={ <ProductDetails/> } /> 
    <Route path="/contact" element={ <Contact/> } />
    <Route path="/about/our-missions" element={<OurVision />}/>
    <Route path="/about/our-team" element={<OurTeam />}/>
   <Route  path="/about/our-rofcs" element={<OurRofcs />}/>
   <Route path="/about/our-mfg-units/:slug" element={ <OurMfgUnits/>} />
  

  </Routes>
    
  </BrowserRouter>
   
  
  
  

 </>)
}

export default App