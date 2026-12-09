import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://iphone-store-backend-1qex.onrender.com/api/products"
        );

        if (!response.ok) {
          throw new Error("Products lama soo heli karin");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();

    return (
      product.name?.toLowerCase().includes(searchText) ||
      product.model?.toLowerCase().includes(searchText) ||
      product.storage?.toLowerCase().includes(searchText) ||
      product.color?.toLowerCase().includes(searchText)
    );
  });

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="products-page">

      <div className="products-header">
        <h1>Our iPhones</h1>
        <p>Find your perfect iPhone.</p>

        <div className="product-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search iPhone, model, storage or color..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>
      </div>

      <h2 className="products-count">
        {search
          ? `Search Results (${filteredProducts.length})`
          : `All Products (${products.length})`}
      </h2>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={addToCart}
            />
          ))
        ) : (
          <p className="no-products">
            No iPhones found. Try another search.
          </p>
        )}
      </div>

    </div>
  );
}

export default Products;