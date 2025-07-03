import axios from 'axios';
import Product from '../types/product';

const instance = axios.create({
    baseURL: 'https://fakestoreapi.com',
    timeout: 60000
});

export function getProducts(){
    return instance.get<Product[]>('/products')
}