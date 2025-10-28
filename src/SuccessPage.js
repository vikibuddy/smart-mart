import React from "react";
import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function SuccessPage() {
  const navigate = useNavigate();
  return (
    <Container sx={{ paddingY: 6, textAlign: "center" }}>
      <Typography variant="h4" sx={{ color: "white", mb: 2 }}>
        ✅ Order Placed Successfully!
      </Typography>
      <Typography sx={{ color: "white", mb: 3 }}>
        Thank you for shopping with us. Your order will be delivered soon.
      </Typography>
      <Button variant="contained" color="success" onClick={() => navigate("/")}>
        Back to Home
      </Button>
    </Container>
  );
}

export default SuccessPage;
