import { Header } from "../../component/Header";
import './Tracking.css';
import { OrderTracking } from "./OrderTracking";

export function Tracking({ cart }) {
    return (
        <>
            <title>Tracking</title>

            <Header cart={cart} />

            <div className="tracking-page">
                <OrderTracking />
            </div>
        </>
    );
}