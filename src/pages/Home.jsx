import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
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
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const featuredProducts = products.slice(0, 3);
  const heroProduct = products.find((product) => product.image);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO IPHONE STORE</p>

          <h1>
            Discover Your
            <span> Perfect iPhone</span>
          </h1>

          <p>
            Explore our collection of premium iPhones.
            Find the model that matches your style and needs.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="shop-btn">
              Shop Now
            </Link>

            <Link to="/products" className="explore-btn">
              Explore Products
            </Link>
          </div>
        </div>

        <div className="hero-image">
          {heroProduct ? (
            <img
              src={heroProduct.image}
              alt={heroProduct.name}
              className="home-hero-image"
            />
          ) : (
            <div className="phone-placeholder">
              <span></span>
              <p>iPhone Store</p>
            </div>
          )}
        </div>
      </section>

      <section className="home-features">
        <div>
          <h3>Premium Quality</h3>
          <p>Quality iPhones you can trust.</p>
        </div>

        <div>
          <h3>Great Prices</h3>
          <p>Find the right iPhone for your budget.</p>
        </div>

        <div>
          <h3>Easy Shopping</h3>
          <p>A simple and smooth shopping experience.</p>
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured iPhones</h2>
        <p>Discover some of our latest products.</p>

        {loading ? (
          <h3 className="products-message">Loading products...</h3>
        ) : featuredProducts.length > 0 ? (
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <p>No products available yet.</p>
        )}

        <Link to="/products" className="shop-btn">
          View All Products
        </Link>
      </section>

      <section className="home-cta">
        <h2>Find Your Next iPhone</h2>
        <p>Browse our collection and choose your favorite model.</p>

        <Link to="/products" className="shop-btn">
          View Products
        </Link>
      </section>
    </div>
  );
}

export default Home;