import React from 'react';
import { useStore } from "../store/store";

const Header = () => {

    const cartCount = useStore((state) =>
        state.cart.reduce((acc, item) => acc + item.quantity, 0)
    );
  return (
    <header className="header">
      <h1>🛍️ Product Store</h1>
      <p>Cart: {cartCount}</p>
    </header>
  )
}

export default Header