import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Container, CircularProgress } from "@mui/material";
import axios from "axios";

export default function ProductDetails() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const res = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${code}.json`);
        setProduct(res.data.product);
      } catch (err) {
        console.error("Error fetching product details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [code]);

  if (loading)
    return (
      <Container sx={{ color: "white", textAlign: "center", mt: 6 }}>
        <CircularProgress color="success" />
        <Typography mt={2}>Loading product details...</Typography>
      </Container>
    );

  if (!product)
    return (
      <Container sx={{ color: "white", textAlign: "center", mt: 6 }}>
        <Typography>❌ Product not found!</Typography>
        <Button variant="contained" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Container>
    );

  return (
    <Container sx={{ py: 4, color: "white" }}>
      <Button variant="contained" color="success" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        ⬅ Back
      </Button>

      <Box display="flex" gap={4} flexWrap="wrap">
        <img
          src={product.image_front_url || product.image_url}
          alt={product.product_name}
          style={{ width: "300px", borderRadius: "12px" }}
        />

        <Box>
          <Typography variant="h4" fontWeight="bold" mb={2}>
            {product.product_name || "Unnamed Product"}
          </Typography>

          <Typography variant="h6" color="lime">
            Brand: {product.brands || "Unknown"}
          </Typography>

          <Typography variant="body1" mt={2}>
            <strong>Ingredients:</strong>{" "}
            {product.ingredients_text || "No ingredient info available"}
          </Typography>

          <Typography variant="body1" mt={2}>
            <strong>Categories:</strong>{" "}
            {product.categories || "Not specified"}
          </Typography>

          {product.nutriments && (
            <Box mt={2}>
              <Typography variant="h6">Nutrition (per 100g):</Typography>
              <ul>
                <li>Energy: {product.nutriments["energy-kcal_100g"] || "N/A"} kcal</li>
                <li>Fat: {product.nutriments.fat_100g || "N/A"} g</li>
                <li>Carbohydrates: {product.nutriments.carbohydrates_100g || "N/A"} g</li>
                <li>Proteins: {product.nutriments.proteins_100g || "N/A"} g</li>
                <li>Sugars: {product.nutriments.sugars_100g || "N/A"} g</li>
              </ul>
            </Box>
          )}
        </Box>
      </Box>
    </Container>
  );
}
