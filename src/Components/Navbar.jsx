import "./Navbar.css";   
import { useCart } from '../Context/CartContext';




// const Cart  = () => {

//   return (

//     <div>
       
//       <span>Cart:  {totalItems}</span>
                     
//     </div>        
//   );
    
// };



const Navbar = ({ page, setPage }) => {
  const links = ["Home", "About", "Shop"] ;
  const shoppingBag = "\uD83D\uDED2";  
  
    const {cart} = useCart();
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

                             
  return (
    <nav className="navbar">
       <div className="navbar_inner">
        <button className="navbar_logo" onClick={() => setPage("home")}>
          KONGA<span className="navbar-logo-ACCENT"> SHOP</span>
        </button>

        <div className="navbar_links">
          {links.map((linka) => (
            <button
              key={linka}
              className={`navbar_link ${
                page === linka.toLowerCase() ? "navbar_link-active" : ""
              }`}
              onClick={() => setPage (linka.toLowerCase())}>
              {linka}

            </button>
          ))}
        </div>

        <button className="navbar_cart-btn" onClick={() => setPage("cart")}>
          <span className="navbar_cart-icon">{shoppingBag}</span>
          <span className="navbar_cart-label">Cart</span>
          <span className="navbar_badge"> {totalItems}</span>

          {/* use resource sharing to update the cart from add to cart */}
          
        </button>
      </div>
    </nav>
  );
};
export default Navbar;
