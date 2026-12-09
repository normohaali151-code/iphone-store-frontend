import { useEffect, useState } from "react";
import { upload } from "@imagekit/javascript";
import { useAuth } from "../context/AuthContext";

const API = "https://iphone-store-backend-1qex.onrender.com/api/products";
const IMAGEKIT_AUTH = "https://iphone-store-backend-1qex.onrender.com/api/imagekit/auth";

function AdminProducts() {
  const { token } = useAuth();

  const emptyForm = {
    name: "",
    description: "",
    model: "",
    storage: "",
    color: "",
    condition: "New",
    price: "",
    stock: "",
    image: "",
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Products lama soo heli karin");
      }

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Select image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Fadlan dooro image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Sawirku waa inuu ka yaraadaa 5MB.");
      return;
    }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  // Upload image to ImageKit
  const uploadImage = async () => {
    if (!selectedImage) return form.image;

    setUploading(true);

    try {
      // Get authentication from backend
      const authResponse = await fetch(IMAGEKIT_AUTH, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const authData = await authResponse.json();

      if (!authResponse.ok) {
        throw new Error(
          authData.message || "ImageKit authentication failed"
        );
      }

      // Upload image
      const result = await upload({
        file: selectedImage,
        fileName: `${Date.now()}-${selectedImage.name}`,
        token: authData.token,
        signature: authData.signature,
        expire: authData.expire,
        publicKey: authData.publicKey,
        folder: "/iphone-store/products",
        useUniqueFileName: true,
      });

      return result.url;
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setSelectedImage(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      let imageUrl = form.image;

      if (selectedImage) {
        imageUrl = await uploadImage();
      }

      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
          ...form,
          image: imageUrl,
          price: Number(form.price),
          stock: Number(form.stock),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product lama kaydin");
      }

      setMessage(
        editingId ? "Product updated!" : "Product added!"
      );

      resetForm();
      fetchProducts();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      model: product.model || "",
      storage: product.storage || "",
      color: product.color || "",
      condition: product.condition || "New",
      price: product.price ?? "",
      stock: product.stock ?? "",
      image: product.image || "",
    });

    setSelectedImage(null);
    setPreview(product.image || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Ma hubtaa inaad tirtirayso product-kan?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product lama tirtirin");
      }

      setMessage("Product deleted!");
      fetchProducts();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="admin-page">
      <h1>Manage Products</h1>

      <p>{message}</p>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          name="model"
          placeholder="Model"
          value={form.model}
          onChange={handleChange}
          required
        />

        <input
          name="storage"
          placeholder="Storage (e.g. 128GB)"
          value={form.storage}
          onChange={handleChange}
          required
        />

        <input
          name="color"
          placeholder="Color"
          value={form.color}
          onChange={handleChange}
          required
        />

        <select
          name="condition"
          value={form.condition}
          onChange={handleChange}
        >
          <option value="New">New</option>
          <option value="Used">Used</option>
        </select>

        <input
          name="price"
          type="number"
          min="0"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="stock"
          type="number"
          min="0"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          required
        />

        <label>Choose Product Image</label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {preview && (
          <div style={{ margin: "15px 0" }}>
            <p>Image Preview:</p>

            <img
              src={preview}
              alt="Product preview"
              style={{
                width: "180px",
                height: "180px",
                objectFit: "contain",
                borderRadius: "10px",
              }}
            />
          </div>
        )}

        <button type="submit" disabled={uploading}>
          {uploading
            ? "Uploading Image..."
            : editingId
            ? "Update Product"
            : "Add Product"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h2>All Products ({products.length})</h2>

      <div className="admin-list">
        {products.map((product) => (
          <div className="admin-item" key={product._id}>
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
            )}

            <div>
              <h3>{product.name}</h3>
              <p>
                {product.model} · {product.storage}
              </p>
              <p>
                ${product.price} | Stock: {product.stock}
              </p>
            </div>

            <button onClick={() => handleEdit(product)}>
              Edit
            </button>

            <button onClick={() => handleDelete(product._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProducts;