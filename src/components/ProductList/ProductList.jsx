import products from "../../data/products";
import { useState } from "react";

function ProductList() {
  const [products, setProducts] = useState(data);

  function deleteProduct(id) {
    setProducts((prevProduct) =>
      prevProduct.filter((product) => product.id !== id),
    );
  }

  function addQuantity() {
    
  }

  return <></>;
}

export default ProductList;
