import React from 'react';
import ProductList from './components/ProductList';
import "./index.css"
import Header from './components/Header';
import Cart from './components/Cart';

function App() {

  return (
    <>
      <Header />
      <ProductList />
      <Cart />
    </>
  );
}

export default App;
