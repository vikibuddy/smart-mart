import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import {
  Box,
  Typography,
  Button,
  Divider,
  Card,
  CardContent,
} from "@mui/material";

function CartDrawer({ closeDrawer }) {
  const { cart, addToCart, decreaseFromCart, removeFromCart, totalPrice } =
    useContext(CartContext);
  const navigate = useNavigate();

  const goToPayment = () => {
    if (closeDrawer) closeDrawer();
    navigate("/payment");
  };

  return (
    <Box sx={{ width: 350, p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Your Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography>No items in cart</Typography>
      ) : (
        <>
          {cart.map((item, idx) => (
            <Card
              key={idx}
              sx={{
                mb: 2,
                borderRadius: "12px",
                boxShadow: 2,
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <CardContent>
                <Typography variant="subtitle1">{item.name}</Typography>
                <Typography variant="body2">₹{item.price} each</Typography>

                <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    color="success"
                    onClick={() => decreaseFromCart(item)}
                  >
                    -
                  </Button>
                  <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                  <Button
                    variant="contained"
                    size="small"
                    color="success"
                    onClick={() => addToCart(item)}
                  >
                    +
                  </Button>
                </Box>

                <Button
                  variant="outlined"
                  color="error"
                  sx={{ mt: 1 }}
                  onClick={() => removeFromCart(item.code)}
                >
                  Remove
                </Button>
              </CardContent>
            </Card>
          ))}

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Total: ₹{totalPrice}</Typography>

          <Button
            variant="contained"
            color="success"
            sx={{ mt: 2, width: "100%" }}
            onClick={goToPayment}
          >
            Place Order
          </Button>
        </>
      )}
    </Box>
  );
}

export default CartDrawer;
