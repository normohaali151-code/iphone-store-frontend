import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `https://iphone-store-backend-1qex.onrender.com/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product lama helin");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="products-message">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="products-message">{error}</h2>;
  }

  if (!product) {
    return <h2 className="products-message">Product not found</h2>;
  }

  return (
    <div className="product-details-page">
      <div className="details-container">
        <div className="details-image">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="details-real-image"
            />
          ) : (
            <>
              <span></span>
              <p>iPhone</p>
            </>
          )}
        </div>

        <div className="details-info">
          <span className="product-condition">
            {product.condition}
          </span>

          <h1>{product.name}</h1>

          <h2 className="product-price">
            ${product.price}
          </h2>

          <p>{product.description}</p>

          <p><strong>Model:</strong> {product.model}</p>
          <p><strong>Storage:</strong> {product.storage}</p>
          <p><strong>Color:</strong> {product.color}</p>
          <p><strong>Stock:</strong> {product.stock}</p>

          <button
            type="button"
            className="add-cart-btn"
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
          >
            {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>

          <Link to="/products" className="back-products-btn">
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;