import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext"; 
import {
  Container,
  Typography,
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
} from "@mui/material";

function CheckOut() {
  const navigate = useNavigate();
  const { cart, setCart, addToCart, decreaseFromCart, removeFromCart } =
    useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePlaceOrder = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    setCart([]); // Clear cart
    navigate("/success"); // Go to success page
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <Container sx={{ paddingY: 4 }}>
      <Typography variant="h5" sx={{ color: "white", mb: 2 }}>
        Checkout
      </Typography>

      {cart.map((item) => (
        <Box
          key={item.code}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "10px",
            padding: "10px",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <img
              src={item.image}
              alt={item.name}
              width={60}
              height={60}
              style={{ borderRadius: "5px", marginRight: "10px" }}
            />
            <Typography sx={{ color: "white" }}>
              {item.name} - ₹{item.price} x {item.quantity}
            </Typography>
          </Box>

          {/* Quantity Controls */}
          <Box>
            <Button
              variant="contained"
              color="success"
              size="small"
              onClick={() => decreaseFromCart(item)}
              sx={{ mx: 1 }}
            >
              -
            </Button>
            <Button
              variant="contained"
              color="success"
              size="small"
              onClick={() => addToCart(item)}
              sx={{ mx: 1 }}
            >
              +
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => removeFromCart(item)}
              sx={{ ml: 1 }}
            >
              Remove
            </Button>
          </Box>
        </Box>
      ))}

      {/* Total Price */}
      <Typography variant="h6" sx={{ color: "white", mt: 2 }}>
        Total Price: ₹{totalPrice}
      </Typography>

      {/* Payment Method */}
      <RadioGroup
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        sx={{ color: "white", mt: 2 }}
      >
        <FormControlLabel
          value="cod"
          control={<Radio sx={{ color: "white" }} />}
          label="Cash on Delivery"
        />
        <FormControlLabel
          value="upi"
          control={<Radio sx={{ color: "white" }} />}
          label="UPI"
        />
      </RadioGroup>

      {/* Place Order Button */}
      <Button
        variant="contained"
        color="success"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handlePlaceOrder}
      >
        Place Order
      </Button>
    </Container>
  );
}

export default CheckOut;
