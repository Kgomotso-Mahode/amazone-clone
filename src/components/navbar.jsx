function Navbar({
  cartCount,
  cartTotal,
  onCartClick,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  products,
}) {
  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="nav-left">
          <a
            href="/ref=nav_logo"
            id="nav-logo-sprites"
            className="nav-logo-link nav-progressive-attribute"
            aria-label="Amazon.co.za"
            lang="en"
          >
            <span className="nav-sprite nav-logo-base"></span>
            <span
              id="logo-ext"
              className="nav-sprite nav-logo-ext nav-progressive-content"
            ></span>
            <span className="nav-logo-locale">.co.za</span>
          </a>

          {/* Delivery */}
          <div className="location">
            <span className="nav-line-1">Deliver to Kgomotso</span>
            <span className="nav-line-2">Vereeniging 1939</span>
          </div>
        </div>

        {/* Search */}
        <div className="search-container">
          {/* CATEGORY FILTER */}
          <select
            className="search-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="beauty">Beauty</option>
            <option value="health">Health</option>
            <option value="fashion">Fashion</option>
          </select>

          {/* SEARCH INPUT */}
          <input
            type="text"
            className="search-input"
            placeholder="Search Amazon.co.za"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button className="search-button">Search</button>

          {/* 🔍 SUGGESTIONS DROPDOWN */}
          {searchTerm && (
            <div className="search-suggestions">
              {products
                .filter((p) =>
                  p.title.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .slice(0, 5)
                .map((p) => (
                  <div
                    key={p.id}
                    className="suggestion-item"
                    onClick={() => setSearchTerm(p.title)}
                  >
                    {p.title}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Right section */}
        <div className="nav-right">
          <div className="nav-item">
            <span className="nav-line-1">Hello, sign in</span>
            <span className="nav-line-2">Account & Lists</span>
          </div>

          <div className="nav-item">
            <span className="nav-line-1">Returns</span>
            <span className="nav-line-2">& Orders</span>
          </div>

          {/* CART */}
          <div className="cart" onClick={onCartClick}>
            <span className="nav-cart-icon nav-sprite"></span>
            <span className="cart-count">{cartCount}</span>
            <span className="nav-line-2">Cart</span>
          </div>
        </div>
      </nav>

      {/* Bottom nav */}
      <div className="sub-navbar">
        <span>All</span>
        <span>Customer Service</span>
        <span>Today's Deals</span>
        <span>Keep Shopping for</span>
        <span>Everyday Essentials</span>
        <span>Best Sellers</span>
        <span>Shop Mzansi</span>
        <span>Gift Cards</span>
      </div>
    </>
  );
}

export default Navbar;
