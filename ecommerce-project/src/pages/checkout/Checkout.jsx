import './checkout-header.css';
import './Checkout.css';
import { CheckoutHeader } from './Checkout-header';
import { useState,useEffect } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { OrderSummary } from './Ordersummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckOut({cart,fetchCart,fetchPaymentSummary}) { 

    const [deliveryOptions,setDeliveryOptions]=useState([])
    const [paymentSummary,setPaymentSummary]=useState(null)

    /*useEffect(()=>{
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
    },[]);*/
    async function fetchthedata() {
        let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
        setDeliveryOptions(response.data);

        response = await axios.get('/api/payment-summary')
        setPaymentSummary(response.data);
    }
    useEffect(()=>{
        fetchthedata();
    },[]);


  return (
    <>
        <title>Checkout</title>

        <CheckoutHeader paymentSummary={paymentSummary} />

        <div className="checkout-page">
            <div className="page-title">Review your order</div>

            <div className="checkout-grid">
                {console.log(fetchPaymentSummary,paymentSummary)}
                <OrderSummary fetchthedata={fetchthedata} fetchCart={fetchCart} deliveryOptions={deliveryOptions} cart={cart} />
                <PaymentSummary paymentSummary={paymentSummary} />
            </div>
        </div>
    </>
  );
}