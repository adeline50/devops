import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartPopup from "./components/CartPopup";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Checkout from "./components/Checkout";

// Import local images from assets folder
import tshirtImg from "./assets/tshirt.jpg";
import shoesImg from "./assets/shoes.jpg";
import capImg from "./assets/cap.jpg";
import jacketImg from "./assets/jacket.jpg";
import sunglassesImg from "./assets/sunglasses.jpg";
import watchImg from "./assets/watch.jpg";

function App() {
  // State
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Product data
  const products = [
    { id: 1, name: "T-Shirt", price: 20, image: tshirtImg },
    { id: 2, name: "Shoes", price: 50, image: shoesImg },
    { id: 3, name: "Cap", price: 15, image: capImg },
    { id: 4, name: "Jacket", price: 80, image: jacketImg },
    { id: 5, name: "Sunglasses", price: 25, image: sunglassesImg },
    { id: 6, name: "Watch", price: 100, image: watchImg },
  ];

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar
        cartCount={cartItems.length}
        onCartOpen={() => setIsCartOpen(true)}
        onSignupOpen={() => setIsSignupOpen(true)}
        onLoginOpen={() => setIsLoginOpen(true)}
        onSearch={setSearchTerm}
      />

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-8">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            setCartCount={() => handleAddToCart(product)}
          />
        ))}
      </div>

      {/* Cart Popup */}
      {isCartOpen && (
        <CartPopup
          cartItems={cartItems}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {/* Modals */}
      {isSignupOpen && <Signup onClose={() => setIsSignupOpen(false)} />}
      {isLoginOpen && <Login onClose={() => setIsLoginOpen(false)} />}
      {isCheckoutOpen && (
        <Checkout
          cartItems={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}

    </div>
  );
}

export default App;
