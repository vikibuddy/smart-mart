import React, { useContext, useState } from "react";
import {
  Container,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

function PaymentPage() {
  const [method, setMethod] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [password, setPassword] = useState("");

  const { totalPrice, totalQuantity, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePay = () => {
    if (!method) {
      alert("Please select a payment method");
      return;
    }

    if (method === "card" && (!cardNumber || !cardName || !expiry || !cvv)) {
      alert("Please fill all card details");
      return;
    }

    if (method === "upi" && (!upiId || !password)) {
      alert("Please enter your UPI ID and password");
      return;
    }

    if (method === "cod") {
      alert("Cash on Delivery selected. Please pay upon delivery.");
    } else {
      alert("Payment successful!");
    }

    clearCart();
    navigate("/success");
  };

  return (
    <Container
      sx={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          backdropFilter: "blur(12px)",
          background: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}
        >
          Payment Details
        </Typography>

        <Box sx={{ mb: 3, textAlign: "center" }}>
          <Typography variant="body1" sx={{ fontWeight: "bold" }}>
            Items: {totalQuantity}
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold", color: "green" }}
          >
            Total: ₹{totalPrice}
          </Typography>
        </Box>

        {/* Payment Method Selection */}
        <RadioGroup
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          sx={{ mb: 3 }}
        >
          <FormControlLabel
            value="card"
            control={<Radio />}
            label="Credit / Debit Card"
          />
          <FormControlLabel
            value="upi"
            control={<Radio />}
            label="UPI Payment"
          />
          <FormControlLabel
            value="cod"
            control={<Radio />}
            label="Cash on Delivery"
          />
        </RadioGroup>

        {/* Card Payment Fields */}
        {method === "card" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
            <TextField
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CreditCardIcon color="action" />
                  </InputAdornment>
                ),
              }}
              fullWidth
            />
            <TextField
              label="Cardholder Name"
              placeholder="John Doe"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              fullWidth
            />
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label="Expiry (MM/YY)"
                placeholder="12/27"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                fullWidth
              />
              <TextField
                label="CVV"
                placeholder="123"
                type="password"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                fullWidth
              />
            </Box>
          </Box>
        )}

        {/* UPI Payment Fields */}
        {method === "upi" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
            <TextField
              label="UPI ID"
              placeholder="username@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountBalanceWalletIcon color="action" />
                  </InputAdornment>
                ),
              }}
              fullWidth
            />
            <TextField
              label="UPI PIN"
              type="password"
              placeholder="****"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
            />
          </Box>
        )}

        {/* Pay Button */}
        <Button
          variant="contained"
          color="success"
          sx={{ width: "100%", py: 1.2, fontWeight: "bold" }}
          onClick={handlePay}
        >
          Confirm & Pay
        </Button>
      </Paper>
    </Container>
  );
}

export default PaymentPage;
