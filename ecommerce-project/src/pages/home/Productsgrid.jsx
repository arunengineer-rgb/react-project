import axios from 'axios';
import { useState } from 'react';



export function ProductsGrid({products,fetchCart}) {

    const [selectedQuantities, setSelectedQuantities] = useState(1);

    

    return (
        <div className="products-grid">
            {products.map(product => (
                <div key={product.id} className="product-container">
                    <div className="product-image-container">
                        <img className="product-image"
                            src={product.image} />
                    </div>

                    <div className="product-name limit-text-to-2-lines">
                        {product.name}
                    </div>

                    <div className="product-rating-container">
                        <img className="product-rating-stars"
                            src="/images/ratings/rating-45.png" />
                        <div className="product-rating-count link-primary">
                            {product.rating.stars}
                        </div>
                    </div>

                    <div className="product-price">
                        ${(product.priceCents / 100).toFixed(2)}
                    </div>

                    <div onChange={(event)=>{
                        setSelectedQuantities(Number(event.target.value))
                    }} className="product-quantity-container">
                        <select>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                        </select>
                    </div>

                    <div className="product-spacer"></div>

                    <div className="added-to-cart">
                        <img src="/images/icons/checkmark.png" />
                        Added
                    </div>

                    <button onClick={async() => {
                        await axios.post('/api/cart-items', {
                            productId: product.id,
                            quantity: selectedQuantities
                        });
                        fetchCart();
                    }} className="add-to-cart-button button-primary">
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}