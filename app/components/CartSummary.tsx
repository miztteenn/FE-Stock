"use client";

import { useCart } from "../context/CartContext";

export default function CartSummary() {
    const { cart, removeFromCart, decreaseQty, addToCart, clearCart, checkoutCart } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.pricePerUnit * item.qty,
        0
    );

    return (
        <div style={{ marginTop: 40 }}>
            <h2>Shopping Cart</h2>

            {cart.length === 0 && <p>No items</p>}

            {cart.map((item) => (
                <div key={item.productId} style={{ marginBottom: 10 }}>
                    <strong>{item.productName}</strong>

                    <div>
                        <button onClick={() => decreaseQty(item.productId)}>-</button>

                        <span style={{ margin: "0 10px" }}>{item.qty}</span>

                        <button onClick={() => addToCart(item)}>+</button>

                        <span style={{ marginLeft: 20 }}>
                            {(item.qty * item.pricePerUnit).toLocaleString()} บาท
                        </span>

                        <button
                            style={{ marginLeft: 20 }}
                            onClick={() => removeFromCart(item.productId)}
                        >
                            Remove
                        </button>
                    </div>
                </div>
            ))}

            {cart.length > 0 && (
                <>
                    <hr />
                    <strong>Total: {total.toLocaleString()} บาท</strong>
                    <div style={{ marginTop: 10 }}>
                        <button onClick={() => checkoutCart(cart)} style={{ background: "green", color: "white" }}>
                            Check Out
                        </button>
                    </div>
                    <div style={{ marginTop: 10 }}>
                        <button onClick={clearCart} style={{ background: "red", color: "white" }}>
                            Clear Cart
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}