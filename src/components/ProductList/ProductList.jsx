import data from "../../data/products";
import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard.jsx";
import "./ProductList.css"

function ProductList() {
  const [products, setProducts] = useState(data);

  let stock = products.filter((product) => product.quantity>0).length
  
  function deleteProduct(id) {
    setProducts((prevProduct) =>
      prevProduct.filter((product) => product.id !== id),
    );
  }

  function addQuantity(id) {
    
    setProducts((prevProduct) =>
      prevProduct.map((product)=>product.id==id?{...product, quantity: product.quantity + 1}:product)
    )
    
  }

  function reduceQuantity(id) {
    
    setProducts((prevProduct) => 
      prevProduct.map((product)=> (product.id==id&&product.quantity)?{...product, quantity: product.quantity-1}:product)
    )
  }

  return <>
  <h2>Žaidimų katalogas</h2>
  <p>Prekių kataloge: {products.length} Turimų prekių: {stock}</p>
  <div className="cards">
    
            
            {products.map((item)=> (
                <ProductCard
                key={item.id}
                product={item}
                onDelete={deleteProduct}
                onAdd={addQuantity}
                onBuy={reduceQuantity}
                />
            ))}

        </div>
  </>;
}

export default ProductList;
