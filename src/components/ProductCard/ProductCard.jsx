import "./ProductCard.css";

function ProductCard({ product, onAdd, onDelete, onBuy }) {
  return (
    <>
      <div className={product.quantity ? "card" : "card-inactive"}>
        <div className="img-card">
    <img src={product.image} alt="product_promo" className="game_img" />
        </div>
        <div className="card-all">
    <p>{product.name}</p>
        <h4>{product.price.toFixed(2)}€</h4>
        {product.quantity?<p className="liko">Liko: {product.quantity}</p>:<p>Išparduota</p>}
        <div className="buttons">
          <button className={product.quantity ? "buy" : "buy-inactive"} onClick={() => onBuy(product.id)}>
            Pirkti
          </button>
          <button className="add" onClick={() => onAdd(product.id)}>
            Papildyti
          </button>
          <button
            className="delete"
            onClick={() => onDelete(product.id)}
          >
            Pašalinti
          </button>
        </div>
        </div>
        
      </div>
    </>
  );
}

export default ProductCard;
