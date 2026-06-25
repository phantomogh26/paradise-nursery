import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/CartSlice";

const plantsData = [
  // --- Succulents ---
  { id: 1, category: "Succulents", name: "Aloe Vera", price: 8.99, image: "https://images.unsplash.com/photo-1567748157439-651aca2ff064?w=300" },
  { id: 2, category: "Succulents", name: "Echeveria", price: 6.99, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300" },
  { id: 3, category: "Succulents", name: "Jade Plant", price: 9.99, image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300" },
  { id: 4, category: "Succulents", name: "Haworthia", price: 7.49, image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=300" },
  { id: 5, category: "Succulents", name: "Sedum", price: 5.99, image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=300" },
  { id: 6, category: "Succulents", name: "Agave", price: 11.99, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300" },

  // --- Tropical ---
  { id: 7, category: "Tropical", name: "Monstera", price: 24.99, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300" },
  { id: 8, category: "Tropical", name: "Bird of Paradise", price: 34.99, image: "https://images.unsplash.com/photo-1612363148978-e4c8eb83f57e?w=300" },
  { id: 9, category: "Tropical", name: "Peace Lily", price: 14.99, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=300" },
  { id: 10, category: "Tropical", name: "Pothos", price: 9.99, image: "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=300" },
  { id: 11, category: "Tropical", name: "Snake Plant", price: 16.99, image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=300" },
  { id: 12, category: "Tropical", name: "ZZ Plant", price: 19.99, image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=300" },

  // --- Flowering ---
  { id: 13, category: "Flowering", name: "Orchid", price: 22.99, image: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?w=300" },
  { id: 14, category: "Flowering", name: "African Violet", price: 11.99, image: "https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=300" },
  { id: 15, category: "Flowering", name: "Anthurium", price: 18.99, image: "https://images.unsplash.com/photo-1617791160588-241658c0f566?w=300" },
  { id: 16, category: "Flowering", name: "Bromeliad", price: 15.49, image: "https://images.unsplash.com/photo-1598880940371-c756e015faf0?w=300" },
  { id: 17, category: "Flowering", name: "Kalanchoe", price: 9.49, image: "https://images.unsplash.com/photo-1596131431290-579d8e16c4a8?w=300" },
  { id: 18, category: "Flowering", name: "Begonia", price: 12.99, image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300" },
];

const categories = [...new Set(plantsData.map((p) => p.category))];

function ProductList({ onNavigate, currentPage }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const isInCart = (id) => cartItems.some((i) => i.id === id);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <span className="logo">🌿 Paradise Nursery</span>
        <div className="navbar-links">
          <button onClick={() => onNavigate("landing")}>Home</button>
          <button onClick={() => onNavigate("products")}>Plants</button>
          <button onClick={() => onNavigate("about")}>About Us</button>
          <button className="cart-icon-btn" onClick={() => onNavigate("cart")}>
            🛒
            {totalCount > 0 && (
              <span className="cart-count">{totalCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Product listing */}
      {currentPage === "products" && (
        <div className="product-list-container">
          <h1>Our Plants</h1>
          {categories.map((cat) => (
            <div key={cat} className="category-section">
              <h2>{cat}</h2>
              <div className="plants-grid">
                {plantsData
                  .filter((p) => p.category === cat)
                  .map((plant) => (
                    <div key={plant.id} className="plant-card">
                      <img src={plant.image} alt={plant.name} />
                      <h3>{plant.name}</h3>
                      <p className="price">${plant.price.toFixed(2)}</p>
                      <button
                        className="add-to-cart-btn"
                        disabled={isInCart(plant.id)}
                        onClick={() => dispatch(addItem(plant))}
                      >
                        {isInCart(plant.id) ? "Added ✓" : "Add to Cart"}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default ProductList;