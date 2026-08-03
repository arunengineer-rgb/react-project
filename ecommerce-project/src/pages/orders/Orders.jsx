import { Header } from "../../component/Header";
import "./Orders.css";
import { Link } from "react-router";
import { useState, useEffect, Fragment } from "react";
import axios from "axios";
import { OrdersGrid } from "./OrdersGrid";

export function Orders({ cart }) {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        axios.get('/api/orders?expand=products')
            .then((response) => {
                setOrders(response.data);
            });
    }, []);


    return (
        <>
            <title>Orders</title>

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrdersGrid orders={orders} />

            </div>
        </>
    );
}