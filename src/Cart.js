  import React, { useContext } from "react";
import { CartContext } from "./contexts/CartContext";
import { Typography, Button, Box, Card, CardContent } from "@mui/material";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Your Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography>No items in the cart</Typography>
      ) : (
        <>
          {cart.map((item, index) => (
            <Card key={index} sx={{ mb: 2, borderRadius: "12px", boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h6">{item.product_name}</Typography>
                <Typography variant="body2">₹{item.price}</Typography>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => removeFromCart(item.code)}
                >
                  Remove
                </Button>
              </CardContent>
            </Card>
          ))}

          <Typography variant="h5" sx={{ mt: 2 }}>
            Total: ₹{totalPrice}
          </Typography>

          <Button
            variant="contained"
            color="success"
            sx={{ mt: 2, borderRadius: "12px" }}
          >
            Place Order
          </Button>
        </>
      )}
    </Box>
  );
};

export default Cart;
