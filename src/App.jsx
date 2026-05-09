import "./App.css";
import Navbar from "./components/navbar";
import ProductCard from "./components/producstcard";
import products from "./features/products";
import Cart from "./components/cart";
import BestSellers from "./components/bestsellers";
import Footer from "./components/footer";
import { useState, useEffect } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // 🔍 SEARCH STATE
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // ⏱️ debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // ➖ REMOVE FROM CART
  const removeFromCart = (product) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === product.id ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  // 📊 CART VALUES
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // 🎯 FILTERED PRODUCTS (SEARCH + CATEGORY)
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const banners = [
    {
      src: "https://m.media-amazon.com/images/I/71SRLXG7lbL._SX3000_.jpg",
      alt: "Banner 1",
    },
    {
      src: "https://m.media-amazon.com/images/I/71hrRtYZWIL._SX3000_.jpg",
      alt: "Banner 2",
    },
    {
      src: "https://m.media-amazon.com/images/I/71zaz5lwxhL._SX3000_.jpg",
      alt: "Banner 3",
    },
  ];

  const [currentBanner, setCurrentBanner] = useState(0);

  const nextBanner = () =>
    setCurrentBanner((prev) => (prev + 1) % banners.length);

  const prevBanner = () =>
    setCurrentBanner((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <div className="app">
      {/* NAVBAR */}
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onCartClick={() => setShowCart(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        products={products}
      />

      {/* CART VIEW */}
      {showCart ? (
        <div className="cart-view">
          <button className="back-btn" onClick={() => setShowCart(false)}>
            ← Back to Shop
          </button>

          <Cart cart={cart} setCart={setCart} />
        </div>
      ) : (
        <>
          {/* BANNER */}
          <div className="banner">
            <button className="arrow left" onClick={prevBanner}>
              &#10094;
            </button>

            <img
              src={banners[currentBanner].src}
              alt={banners[currentBanner].alt}
            />

            <button className="arrow right" onClick={nextBanner}>
              &#10095;
            </button>
          </div>

          {/* PRODUCTS */}
          <div className="products">
            {filteredProducts.length === 0 ? (
              <div className="no-results">Oops! No products found </div>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  cart={cart}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                />
              ))
            )}
          </div>
        </>
      )}

      <BestSellers />
      <Footer />
    </div>
  );
}

export default App;
