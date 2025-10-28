import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { Box, Container, Typography } from "@mui/material";
import axios from "axios";
import Navbar from "./Navbar";
import Search from "./Search";
import ProductCard from "./ProductCard";
import { CartProvider, CartContext } from "./CartContext";
import PaymentPage from "./PaymentPage";
import SuccessPage from "./SuccessPage";
import LoginPage from "./Login";
import ProductDetails from "./ProductDetails";

// ✅ Checkout Component
function Checkout() {
  const navigate = useNavigate();
  const { cart, setCart } = React.useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePlaceOrder = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }
    setCart([]);
    navigate("/success");
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <Container sx={{ paddingY: 4 }}>
      <Typography variant="h5" sx={{ color: "white", marginBottom: 2 }}>
        Checkout
      </Typography>

      <Typography sx={{ color: "white", marginBottom: 2 }}>
        Total Items: {cart.length}
      </Typography>

      <Typography sx={{ color: "white", marginBottom: 2 }}>
        Total Price: ₹{totalPrice}
      </Typography>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ color: "white", marginRight: "10px" }}>
          <input
            type="radio"
            name="payment"
            value="cod"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          Cash on Delivery
        </label>

        <label style={{ color: "white" }}>
          <input
            type="radio"
            name="payment"
            value="upi"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          UPI
        </label>
      </div>

      <button onClick={handlePlaceOrder}>Place Order</button>
    </Container>
  );
}

// ✅ Home Page Component
function HomePage() {
  const [homeProducts, setHomeProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeProducts = async () => {
      try {
        const res = await axios.get(
          "https://world.openfoodfacts.org/cgi/search.pl?search_terms=grocery&search_simple=1&action=process&json=1&page_size=20"
        );
        const data = res.data;

        const items = data.products
          .filter((item) => item.image_front_small_url)
          .map((item, idx) => ({
            code: item.code || idx,
            name: item.product_name || "Unnamed Product",
            price: Math.floor(Math.random() * 90) + 10,
            image: item.image_front_small_url,
          }));

        setHomeProducts(items);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeProducts();
  }, []);

  return (
    <Container sx={{ paddingY: 4 }}>
      <Search />
      <Typography
        variant="h5"
        sx={{ marginBottom: 2, fontWeight: "bold", color: "black" }}
      >
        Featured Products
      </Typography>

      {loading ? (
        <Typography sx={{ color: "white" }}>⏳ Loading products...</Typography>
      ) : homeProducts.length === 0 ? (
        <Typography sx={{ color: "white" }}>
          ❌ No products found. Please try again.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
          }}
        >
          {homeProducts.map((product) => (
            <Box key={product.code} sx={{ flex: "0 0 18%", minWidth: 200 }}>
              <ProductCard product={product} />
            </Box>
          ))}
        </Box>
      )}
    </Container>
  );
}

// ✅ Footer
function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={footerContainer}>
        <p style={footerTitle}>
          © 2025 Flipkart Grocery Clone. All rights reserved.
        </p>
        <p>📍 Address: 123 Market Street, Bengaluru, India</p>
        <p>
          📧 Email:{" "}
          <a href="mailto:support@flipkartgrocery.com" style={linkStyle}>
            support@flipkartgrocery.com
          </a>
        </p>
        <p>
          📞 Phone:{" "}
          <a href="tel:+919876543210" style={linkStyle}>
            +91 98765 43210
          </a>
        </p>
      </div>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: "rgba(40,44,52,0.9)",
  color: "white",
  textAlign: "center",
  padding: "25px 0",
  width: "100%",
  fontSize: "14px",
  lineHeight: "1.6",
  marginTop: "auto",
  backdropFilter: "blur(5px)", // subtle transparency
};

const footerContainer = {
  maxWidth: "800px",
  margin: "0 auto",
};

const linkStyle = {
  color: "#61dafb",
  textDecoration: "none",
};

const footerTitle = {
  fontWeight: "bold",
  marginBottom: "8px",
};

// ✅ Main App with Blurred Background
function App() {
  return (
    <CartProvider>
      <Router>
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            overflow: "hidden",
          }}
        >
          {/* 🔹 Blurred Background Layer */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url("/Background.jpg")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              filter: "blur(6px) brightness(0.8)",
              zIndex: 0,
            }}
          />

          {/* 🔹 Content Layer */}
          <Box sx={{ position: "relative", zIndex: 1, flex: 1 }}>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/product/:code" element={<ProductDetails />} />
            </Routes>
          </Box>

          <Footer />
        </Box>
      </Router>
    </CartProvider>
  );
}

export default App;
