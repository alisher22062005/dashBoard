import ProductCard from "../../../../shared/ProductCard/ProductCard";
import { products } from "../../../../data/products";
export default function Products() {
  return (
    <>
      {products.map((item, index) => {
        return (
          <ProductCard
            key={index}
            productName={item.productName}
            number={item.number}
            image={item.image}
          ></ProductCard>
        );
      })}
    </>
  );
}
