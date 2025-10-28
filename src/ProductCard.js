/*import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { CartContext } from "./CartContext";

function ProductCard({ product }) {
  const { cart, addToCart, decreaseFromCart } = React.useContext(CartContext);

  // Check if product is already in cart
  const cartItem = cart.find((item) => item.code === product.code);

  return (
    <Box
      sx={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: 2,
        backgroundColor: "#fff",
        textAlign: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px" }}
      />
      <Typography sx={{ fontWeight: "bold", mb: 1 }}>{product.name}</Typography>
      <Typography sx={{ mb: 1 }}>₹{product.price}</Typography>

      {cartItem ? (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}>
          <Button
            variant="contained"
            sx={{ backgroundColor: "green" }}
            onClick={() => decreaseFromCart(product)}
          >
            −
          </Button>
          <Typography>{cartItem.quantity}</Typography>
          <Button
            variant="contained"
            sx={{ backgroundColor: "green" }}
            onClick={() => addToCart(product)}
          >
            +
          </Button>
        </Box>
      ) : (
        <Button variant="contained" sx={{ backgroundColor: "green" }} onClick={() => addToCart(product)}>
          Add to Cart
        </Button>
      )}
    </Box>
  );
}

export default ProductCard;*/
/*import React, { useContext } from "react";
import { Box, Typography, Button, Card, CardMedia, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  return (
    <Card
      sx={{
        backgroundColor: "white",
        borderRadius: 2,
        cursor: "pointer",
        "&:hover": { boxShadow: 6 },
      }}
      onClick={() => navigate(`/product/${product.code}`)}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        height="180"
      />
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">
          {product.name}
        </Typography>
        <Typography color="green">₹{product.price}</Typography>
        <Button
          size="small"
          variant="contained"
          color="success"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
//export default ProductCard;*/
import React, { useContext } from "react";
import { Box, Typography, Button, Card, CardMedia, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  return (
    <Card
      sx={{
        width: 220, // Fixed width
        height: 320, // Fixed height
        backgroundColor: "white",
        borderRadius: 2,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        "&:hover": { boxShadow: 6 },
      }}
      onClick={() => navigate(`/product/${product.code}`)}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        sx={{
          height: 160,
          objectFit: "cover",
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
        }}
      />

      <CardContent sx={{ flexGrow: 1, textAlign: "center", padding: "10px" }}>
        <Typography
          variant="body2"
          fontWeight="bold"
          sx={{
            fontSize: "0.85rem", // smaller font
            lineHeight: 1.2,
            height: "2.4em", // ensures consistent height even with long names
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {product.name}
        </Typography>

        <Typography sx={{ color: "green", my: 1 }}>₹{product.price}</Typography>

        <Button
          size="small"
          variant="contained"
          color="success"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
