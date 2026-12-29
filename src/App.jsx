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
      <Contact/> 
      </>
  }   />
     
     <Route path="/about" element={ <>
      <About/>
      <ProductCategories/>
      <BestSellingProducts/>
      <Contact/> 
     </> }/>
    <Route path="/products" element={ <Products/> } />
    <Route path="/products/:categorySlug/:productSlug" element={ <ProductDetails/> } /> 
    <Route path="/products/:categorySlug" element={ <ProductCategoryPage/> } />
    <Route path="/contact" element={ <Contact/> } />
  
  </Routes>
    <Footer/>
  </BrowserRouter>
   
  
  
  

 </>)
}

export default App