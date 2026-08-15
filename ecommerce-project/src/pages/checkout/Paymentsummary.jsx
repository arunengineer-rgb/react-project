import { useNavigate } from "react-router";
import axios from "axios";
            
export function PaymentSummary({ fetchthedata,paymentSummary }) {
    const navigate = useNavigate();

    const redirectToOrders = async() => {
        await axios.post('/api/orders');
        await fetchthedata();
        navigate('/orders');
    }
    
    return (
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

            <button onClick={redirectToOrders} className="place-order-button button-primary">
                Place your order
            </button>
        </div>
    );
}