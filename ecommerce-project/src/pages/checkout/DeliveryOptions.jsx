import dayjs from "dayjs";
import axios from "axios";

export function DeliveryOptions({ fetchthedata,fetchCart,deliveryOptions,cart }) {

    async function updateItem(deliveryOptionId, productId) {
        await axios.put(`/api/cart-items/${productId}`, {
            deliveryOptionId: deliveryOptionId
        });
        await fetchCart();
        await fetchthedata();
    }

    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {

                let priceString = 'FREE SHIPPING';
                if (deliveryOption.priceCents > 0) {
                    priceString = `$${(deliveryOption.priceCents / 100).toFixed(2)}-Shipping`;
                }

                return (
                    <div onClick={() => { updateItem(deliveryOption.id, cart.productId) }}
 key={deliveryOption.id} className="delivery-option">
                        <input type="radio" checked={cart.deliveryOptionId === deliveryOption.id}
                            className="delivery-option-input"
                            name={`delivery-option-${cart.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {priceString}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}