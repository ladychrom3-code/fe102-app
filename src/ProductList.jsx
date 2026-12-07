import { ProductCard } from "./ProductCard";

export function ProductList({ products }) {
  return (
    <section className="product-section">
      <h2 className="product-title">Our Products</h2>
      <p className="product-subtitle">
        Essentials for your workspace
      </p>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            inStock={product.inStock}
            featured={product.featured}
          />
        ))}
      </div>
    </section>
  );
}