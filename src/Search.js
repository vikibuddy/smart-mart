import React, { useState } from "react";
import { TextField, Button, Grid, Typography, Box } from "@mui/material";
import axios from "axios";
import ProductCard from "./ProductCard";

function Search() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Please enter a search term.");
      return;
    }

    setLoading(true);
    setError("");
    setProducts([]);

    try {
      const res = await axios.get("https://world.openfoodfacts.org/cgi/search.pl", {
        params: {
          search_terms: trimmed,
          search_simple: 1,
          action: "process",
          json: 1,
          page_size: 20,
        },
        headers: {
          "Accept": "application/json",
          "User-Agent": "GroceryApp/1.0 (https://example.com)",
        },
      });

      const data = res?.data?.products || [];

      if (data.length === 0) {
        setError("No products found for that search.");
        setProducts([]);
        return;
      }

      const items = data.map((item, idx) => ({
        code: item.code || idx,
        name: item.product_name || "Unnamed Product",
        price: Math.floor(Math.random() * 100) + 10,
        image: item.image_front_small_url || "https://via.placeholder.com/300",
      }));

      setProducts(items);
    } catch (err) {
      console.error("Fetch failed:", err);
      setError("⚠️ Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ textAlign: "center", mt: 3 }}>
      {/* 🔍 Search Bar */}
      <TextField
        label="Search Products"
        variant="outlined"
        size="small"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        sx={{
          marginRight: 2,
          width: "300px",
          backgroundColor: "white",
          borderRadius: 1,
        }}
      />
      <Button variant="contained" color="success" onClick={handleSearch}>
        Search
      </Button>

      {/* 🔄 Loading & Error Messages */}
      {loading && <Typography sx={{ mt: 2, color: "white" }}>⏳ Loading products...</Typography>}
      {error && <Typography sx={{ mt: 2, color: "red" }}>{error}</Typography>}

      {/* 🏷️ Search Results Heading */}
      {products.length > 0 && !loading && !error && (
        <Typography
          variant="h5"
          sx={{
            mt: 4,
            mb: 2,
            fontWeight: "bold",
            color: "#f8f8f8",
            textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
          }}
        >
          🔎 Search Results for “{query}”
        </Typography>
      )}

      {/* 🛒 Product Grid */}
      <Grid container spacing={3} sx={{ mt: 1, px: 3 }}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.code}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Search;
