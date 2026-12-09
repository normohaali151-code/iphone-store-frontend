import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-placeholder">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-real-image"
          />
        ) : (
          <>
            <span></span>
            <p>iPhone</p>
          </>
        )}
      </div>

      <div className="product-info">
        <span className="product-condition">
          {product.condition}
        </span>

        <h3>{product.name}</h3>

        <p>{product.model} · {product.storage}</p>
        <p>Color: {product.color}</p>

        <h3 className="product-price">
          ${product.price}
        </h3>

        <p>Stock: {product.stock}</p>

        <div className="product-card-buttons">
          <Link
            to={`/products/${product._id}`}
            className="view-product-btn"
          >
            View Details
          </Link>

          <button
            type="button"
            className="add-cart-btn"
            onClick={() => onAddToCart?.(product)}
            disabled={product.stock <= 0}
          >
            {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;