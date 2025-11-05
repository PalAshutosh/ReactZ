import React from 'react'
import { useStore } from '../store/store';

const ProductCard = ({product}) => {
  const addToCart = useStore((state) => state.addToCart);
  return (

    <div className='product-card'>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <strong>₹{product.price}</strong>
      <p>{product.description}</p>
      <button className='btn' onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;