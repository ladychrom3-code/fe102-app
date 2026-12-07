export function ProductCard({ name, price, category, inStock, featured }) {
  return (
    <article className="product-card">
      <h3>{name}</h3>
      <p>Category: {category}</p>
      <p>Price: ${price}</p>

      <p className={inStock ? "in-stock" : "out-of-stock"}>
        {inStock ? "In stock" : "Out of stock"}
      </p>

      {featured && (
        <p className="featured-badge">
          ★ Featured
        </p>
      )}
    </article>
  );
}