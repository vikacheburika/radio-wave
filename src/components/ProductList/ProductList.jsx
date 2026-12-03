import products from "../../data/products";
import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard.jsx";

function ProductList() {
  const [products, setProducts] = useState(data);

  function deleteProduct(id) {
    setProducts((prevProduct) =>
      prevProduct.filter((product) => product.id !== id),
    );
  }

  function addQuantity(id) {
    setProducts
  }

  return <>
  <div className="cards">
            
            {products.map((item)=> (
                <ProductCard
                product={item}
                onDelete={deleteProduct}
                onAdd={addQuantity}
                onBuy={}
                />
            ))}

        </div>
  </>;
}

export default ProductList;
