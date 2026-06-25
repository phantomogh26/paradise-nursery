import React, { useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");

  return (
    <Provider store={store}>
      {page === "landing" ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <h1>🌿 Paradise Nursery</h1>
            <p>
              Bring nature indoors. Browse our curated collection of beautiful
              houseplants and find the perfect green companion for your home.
            </p>
            <button
              className="get-started-btn"
              onClick={() => setPage("products")}
            >
              Get Started
            </button>
          </div>
        </div>
      ) : (
        <>
          <ProductList onNavigate={setPage} currentPage={page} />
          {page === "cart" && <CartItem onNavigate={setPage} />}
          {page === "about" && <AboutUs />}
        </>
      )}
    </Provider>
  );
}

export default App;