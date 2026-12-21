function ProductCard({ product, onAddToCart }) {

  return (
    <div className="product-card">

      <div className="product-image">
        {product.icon}
      </div>

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h4>₹{product.price}</h4>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;