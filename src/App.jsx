import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Header from "./Components/Header";
import Productlist from "./pages/Productlist";
// import Menu from "./Components/menu";
import {CartProvider} from './Context/CartContext';
import Cart from "./Components/Cart";
       



const AboutPage = () => (
  <main className="about-main">
    <div className="about-container">
      <p className="about_Me"> Our Story </p>

      <h2 className="about-title">
        Made with <em>intention</em>
      </h2>

      <p className="about-body">
        Shopping Cart was founded on a simple belief this shopping online should
        be easy and fun.
      </p>
    </div>
  </main>
);

const renderPage = (page, setPage) => {
  switch (page) {
    case "home":
      return (
      
       <Header setPage = {setPage}/>
        
      );

    case "about":   
      return (
      <>
            <AboutPage />
           {/* <Productlist/> */}
      </>
      );

    case "shop":
      return <Productlist />;
                         
    case "cart":
      return   <Cart setPage={setPage} />;

    default:
      return (
        <>
          <Header setPage={setPage} />
          <Productlist /> 
        </>
      );
  }
};

// ecma 6
// setpage sets the page

const App = () => {
  const [page, setPage] = useState("home");

  return (
     <CartProvider>

    <div>
      <Navbar page={page} setPage={setPage} />

      <div className="content">{renderPage(page, 
      setPage)}</div>
      
      {/* <Menu setPage = { setPage}/> */}

      <Footer setPage={setPage} />
    </div>
    
    </CartProvider>
  );
};

export default App;

// module.export.App;
