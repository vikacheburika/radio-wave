

function ProductCard({product, onAdd, onDelete, onBuy}) {
  return (
    <>
      <div className="card">
        <img src={product.image} alt="product_promo" />
        <p>{product.name}</p>
        <h4>{product.price}</h4>
        <p>Liko: {product.quantity}</p>
        <button className="buy" onClick={()=>onBuy()}>Pirkti</button>
        <button className="add" onClick={()=>onAdd(product.id)}>Papildyti</button>
        <button className={product.quantity?"delete":"delete-inactive"} onClick={()=>onDelete(product.id)}>Pašalinti</button>
      </div>
    </>
  );
}

export default ProductCard;