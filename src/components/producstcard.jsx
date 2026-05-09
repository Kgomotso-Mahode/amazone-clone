function ProductCard({
  id,
  title,
  price,
  image,
  cart,
  addToCart,
  removeFromCart,
}) {
  const item = cart.find((p) => p.id === id);
  const qty = item ? item.qty : 0;

  return (
    <div className="product">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>R{price}</p>

      {/* WHEN NOT IN CART */}
      {qty === 0 ? (
        <button onClick={() => addToCart({ id, title, price, image })}>
          Add to Cart
        </button>
      ) : (
        /* QUANTITY CONTROLS */
        <div className="qty-controls">
          <button onClick={() => removeFromCart({ id })}>-</button>
          <span>{qty}</span>
          <button onClick={() => addToCart({ id, title, price, image })}>
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
