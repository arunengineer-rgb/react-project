import './checkout-header.css';
import './Checkout.css';
import { useState,useEffect } from 'react';
import { Link } from 'react-router';
import dayjs from 'dayjs';
import axios from 'axios';

export function CheckOut({cart}) { 

    const [deliveryOptions,setDeliveryOptions]=useState([])
    const [paymentSummary,setPaymentSummary]=useState(null)

    useEffect(()=>{
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
        .then((response)=>{
            setDeliveryOptions(response.data);
        });
    },[]);

    useEffect(()=>{
        axios.get('/api/payment-summary')
        .then((response)=>{
            setPaymentSummary(response.data);
        });
    },[]);


  return (
    <>
        <title>Checkout</title>

        <div className="checkout-header">
            <div className="header-content">
                <div className="checkout-header-left-section">
                    <Link to="/">
                        <img className="logo" src="/images/logo.png" />
                        <img className="mobile-logo" src="/images/mobile-logo.png" />
                    </Link>
                </div>

                <div className="checkout-header-middle-section">
                    Checkout (<Link className="return-to-home-link"
                        to="/">{paymentSummary?.totalItems || 0 } items</Link>)
                </div>

                <div className="checkout-header-right-section">
                    <img src="/images/icons/checkout-lock-icon.png" />
                </div>
            </div>
        </div>

        <div className="checkout-page">
            <div className="page-title">Review your order</div>

            <div className="checkout-grid">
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
                                            <span className="delete-quantity-link link-primary">
                                                Delete
                                            </span>
                                        </div>
                                    </div>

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
                                                <div key={deliveryOption.id} className="delivery-option">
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
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="payment-summary">
                    <div className="payment-summary-title">
                        Payment Summary
                    </div>

                    <div className="payment-summary-row">
                        <div>Items ({paymentSummary?.totalItems || 0}):</div>
                        <div className="payment-summary-money">${(paymentSummary?.productCostCents / 100).toFixed(2) || '0.00'}</div>
                    </div>

                    <div className="payment-summary-row">
                        <div>Shipping &amp; handling:</div>
                        <div className="payment-summary-money">${(paymentSummary?.shippingCostCents / 100).toFixed(2) || '0.00'}</div>
                    </div>

                    <div className="payment-summary-row subtotal-row">
                        <div>Total before tax:</div>
                        <div className="payment-summary-money">${(paymentSummary?.totalCostBeforeTaxCents / 100).toFixed(2) || '0.00'}</div>
                    </div>

                    <div className="payment-summary-row">
                        <div>Estimated tax (10%):</div>
                        <div className="payment-summary-money">${(paymentSummary?.taxCents / 100).toFixed(2) || '0.00'}</div>
                    </div>

                    <div className="payment-summary-row total-row">
                        <div>Order total:</div>
                        <div className="payment-summary-money">${(paymentSummary?.totalCostCents / 100).toFixed(2) || '0.00'}</div>
                    </div>

                    <button className="place-order-button button-primary">
                        Place your order
                    </button>
                </div>
            </div>
        </div>
    </>
  );
}