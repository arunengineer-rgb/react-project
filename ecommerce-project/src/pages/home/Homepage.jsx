import { Header } from '../../component/Header';
import { ProductsGrid } from './Productsgrid';
import axios from 'axios'
import { useEffect, useState } from 'react';
//import products from '../../starting-code/backend/products.json';
import './homepage.css';


export function HomePage({ cart }) {


    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('/api/products')
            .then((response) => {
                setProducts(response.data);
            });
    }, []);

    return (
        <>

            <title>Home Page</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} />
            </div>
        </>
    );
}