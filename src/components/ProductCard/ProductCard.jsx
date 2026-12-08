import "./ProductCard.css";

function ProductCard({ product, onAdd, onDelete, onBuy }) {
  return (
    <>
      <div className="card">
        <img src={product.image} alt="product_promo" className="game_img" />
        <p>{product.name}</p>
        <h4>{product.price},00€</h4>
        <p>Liko: {product.quantity}</p>
        <div className="buttons">
          <button className="buy" onClick={() => onBuy(product.id)}>
            Pirkti
          </button>
          <button className="add" onClick={() => onAdd(product.id)}>
            Papildyti
          </button>
          <button
            className={product.quantity ? "delete" : "delete-inactive"}
            onClick={() => onDelete(product.id)}
          >
            Pašalinti
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductCard;
