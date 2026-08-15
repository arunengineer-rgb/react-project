import dayjs from "dayjs";
import axios from "axios";
import { DeliveryOptions } from './DeliveryOptions';

export function OrderSummary({ fetchthedata, deliveryOptions, cart, fetchCart }) {


    async function deleteItem(productId) {
        await axios.delete(`/api/cart-items/${productId}`)
        fetchCart();
        fetchthedata();
    }

    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map(cart => {

                let selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cart.deliveryOptionId;
                })

                return (
                    <div key={cart.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                        </div>
                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cart.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cart.product.name}
                                </div>
                                <div className="product-price">
                                    ${(cart.product.priceCents / 100).toFixed(2)}
                                </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity: <span className="quantity-label">{cart.product.quantity}</span>
                                    </span>
                                    <span className="update-quantity-link link-primary">
                                        Update
                                    </span>
                                    <span onClick={() => deleteItem(cart.productId)} className="delete-quantity-link link-primary">
                                        Delete
                                    </span>
                                </div>      
                            </div>
                            <DeliveryOptions cart={cart} fetchCart={fetchCart} fetchthedata={fetchthedata} deliveryOptions={deliveryOptions} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}