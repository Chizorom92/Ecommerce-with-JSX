import { useState } from "react";
import './Productcard.css'
import {useCart} from '../Context/CartContext.jsx'



const ProductCard = ({ product }) => {
    const [added, setAdded] = useState(false);
    const {dispatch, cart} = useCart()
    const exists = cart.find(i => i.id === product.id);
    const check = '\u2713';
    const handleAdd=()=>{
        dispatch({type: "ADD_ITEM", payload:product})
        setAdded(true)
        setTimeout(() => setAdded(false),1500)
        
    }
    return (
        
        <div className="card">
           {product.badge && (
            <span className="card_badge">{product.badge}</span>
            )}
            <div className="card_visual">
                <span className="card_emoji">{product.emoji}</span>
            </div>
            <div className="card_info">
                <h3 className="card_name">{product.name}</h3>
                <p className="card_category">{product.category}</p>
                <p className="card_description">{product.description}</p>
                
                <div className="card_rating-row">

                    <span className="card_stars">
                        {'\u2B50'.repeat(Math.round(product.rating))}
                        {'\u2B50'.repeat(5 - Math.floor(product.rating))}

                    </span>
                    <span className="card_reviews">({product.reviews} reviews)</span>
                </div>
                <div className="card_footer">
                    <span className="card_price">${product.price.toFixed(2)}</span>
                    <button className={`card_add-btn ${added  ? 
                    
                    'card_add-btn-added' : ''}`}
                    onClick={handleAdd}>
                        {added ? `${check}  Added`  : exists ?  `In Cart ${exists.quantity}`: 'Add to Cart' }
                    </button>
                </div>
            </div>
        </div>
    )
};

export default ProductCard;


                    // 'card_add-btn-added' : ''}`}
                    // onClick={handleAdd}>
                    //     {added ?  `${check} Added` : exists ? `In cart (${exists}) `  'Add to Cart'}