import { useState } from "react";
import { useCart } from "../Context/CartContext";
import "./Cart.css";

const Cart = ({ setPage }) => {
  // const naira = '\u20A6'

  const { cart, dispatch, totalItems, totalPrice } = useCart();

  const tax = totalPrice * 0.08;
  const shipping = totalPrice >= 100 ? 0 : 9;
  const shoppingBag = "\uD83D\uDED2";
  const succesicon = "\u2705";

  const [orderplaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    dispatch({ type: "CLEAR" });
    setOrderPlaced(true);
  };

  // _______For Succes cart order __________

  if (orderplaced) {
    return (
      <main className="cart">
        <div className="cart_success">
        <div className="cart_success-page">
          <span className="cart_success-icon">{succesicon}</span>
          <h2 className="cart_success-title">Order Confirmed</h2>
          <p className="cart_success-sub">
            Thank you for your purchase. You will receive a confirmation email
            shortly.
          </p>

          <button className="cart_success-continue"
            onClick={() => {
              setOrderPlaced(false);
              setPage("shop");
            }}
          >
            {" "}
            Continue Shopping{" "}
          </button>
          </div>
        </div>
      </main>
    );
  }

  // ______________________ Return for empty cart______________
  if (cart.length === 0) {
    return (
      <main>
        <div>
          <span>{shoppingBag}</span>

          <h2>Your Cart is Empty</h2>

          <p>Discover Something Worth Keeping </p>
          <button onClick={() => setPage("shop")}>Browse Collection</button>
        </div>
      </main>
    );
  }

  return (
    <main className="cart">
      <div className="cart_items">
        {cart.map((item) => (
          <div key={item.id} className="cart_item">
            <div className="cart_item-visual">{item.emoji} </div>

            <div className="cart_item-info">
              <p className="cart_item-category"> {item.category}</p>
              <p className="cart_item-name"> {item.name}</p>
              <p className="cart_item-price"> ${item.price.toFixed(2)}</p>
            </div>

            <div className="cart_item-controls">
              <button
                className="cart_qty-btn"
                onClick={() => dispatch({ type: "DECREMENT", payload: item })}
              >
                {/* {" "} */}-
              </button>
              <span className="cart_-qty"> {item.quantity}</span>
              <button
                className="cart_qty-btn"
                onClick={() => dispatch({ type: "INCREMENT", payload: item })}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* //Product Summary} */}
      <div className="cart_summary">
        <h3 className="cart_summary-title">Order Summary</h3>
        <div className="cart_summary-rows">
          <div className="cart_summary-row">
            <p className="cart_summary-label"> Subtotal</p>
            <p className="cart_summary-value">
              {`$${totalPrice.toFixed(2)}`}
            </p>{" "}
            <br />
            <div className="cart_summary-row">
              <p className="cart_summary-label"> shipping </p>
              <p className="cart_summarry-label">
                {shipping === 0 ? "free" : "$9.00"}
              </p>
            </div>
            <div className="cart_summary-row">
              <p className="cart_summarry-label"> Tax (2.5%) </p>
              <p className="cart_summarry-label">{` $${tax.toFixed(2)}`}</p>
            </div>
            <div className="cart_divider">
              <div className="cart_total-row">
                <p className="cart_total-label">Total </p>
                <p className="cart_total-label">
                  {`$${(totalPrice + shipping + tax).toFixed(2)}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="cart_free-shipping">
          {/* Add ${(totalPrice - 100).toFixed(2)} more for free shipping */}
          Add more than $100 worth of product to get free shipping
        </p>

        <button className="cart_checkout-btn" onClick={handleCheckout}>
          Place Order{" "}
        </button>
        <button
          className="CART_CONTINUE-SHOPPING-BTN"
          onClick={() => setPage("shop")}
        >
          Continue Shopping
        </button>
      </div>
    </main>
  );
};

export default Cart;

//     return (
//         <main className="cart">
//             <div className="cart__success">
//                 <span className="cart__success-icon">
//                     put an icon here</span>
// <h2 className="cart__success-title">Order Confirmed</h2>
// <p className="cart__success-sub">Thank you for your purchase.
//     You will receive a confirmation email shortly.
// </p>
// <button className="cart__success-btn"
// onClick={() => {}}>Continue Shopping</button>
//             </div>

//         </main>
//     )
