import React from 'react'
import { useStore } from "../store/store";
const Cart = () => {

    const { cart, removeFromCart, increaseQty, decreaseQty, clearCart } = useStore();
    
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    return (
    <div className='cart'>
        <h2>Cart ({totalItems} items)</h2>
        
        {cart.length === 0 ? (
            <p>Your cart is empty.</p>
        ): (
            <>
                {cart.map((item) => (
                    <div key={item.id} className='cart-item'>
                        <h4>{item.name}</h4>
                        <p>₹{item.price}</p>
                        <div>
                            <button onClick={() => decreaseQty(item.id)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => increaseQty(item.id)}>+</button>
                        </div>
                         <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                ))}
                <hr />
                <h3>Total: ₹{totalPrice}</h3>
                <button onClick={clearCart}>Clear Cart</button>

            </>   
        )}
    </div>
  );
};

export default Cart