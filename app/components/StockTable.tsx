"use client";

import { Istock } from "../model/stock";
import { useCart } from "../context/CartContext";

export default function StockTable({ products }: { products: Istock[] }) {
    const { addToCart } = useCart();

    return (
        <table style={{ width: "100%", marginTop: 20 }}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th></th>
                </tr>
            </thead>

            <tbody>
                {products.map((item) => (
                    <tr key={item.productId}>
                        <td>{item.productName}</td>
                        <td>{item.pricePerUnit.toLocaleString()} บาท</td>
                        <td>{item.quantity}</td>
                        <td>
                            {item.quantity > 0 && (
                                <button onClick={() => addToCart(item)}>
                                    Add to Cart
                                </button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}