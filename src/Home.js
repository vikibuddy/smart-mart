import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, Box, Button } from "@mui/material";
import ProductCard from "./ProductCard";
import Search from "./Search";

function HomePage() {
  const [homeProducts, setHomeProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch featured (home) products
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

  // Show search results if they exist, else show featured
  const showingSearch = searchResults.length > 0;
  const productsToDisplay = showingSearch ? searchResults : homeProducts;

  return (
    <Container
      sx={{
        paddingY: 4,
        background: "linear-gradient(180deg, #f7f9fc 0%, #e3f2fd 100%)",
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      {/* 🔍 Search Bar */}
      <Search onSearchResults={setSearchResults} />

      {/* 🧹 Clear Search Button */}
      {showingSearch && (
        <Box sx={{ textAlign: "right", marginBottom: 2 }}>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setSearchResults([])}
          >
            Clear Search
          </Button>
        </Box>
      )}

      {/* 🏷️ Section Title */}
      <Typography
        variant="h5"
        sx={{
          marginBottom: 3,
          fontWeight: "bold",
          textAlign: "center",
          color: "#2e7d32",
        }}
      >
        {showingSearch ? "Search Results" : "Featured Products"}
      </Typography>

      {/* 💫 Product Display Area */}
      {loading ? (
        <Typography sx={{ color: "gray", textAlign: "center" }}>
          ⏳ Loading products...
        </Typography>
      ) : productsToDisplay.length === 0 ? (
        <Typography sx={{ color: "gray", textAlign: "center" }}>
          ❌ No products found. Please try again.
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {productsToDisplay.map((product) => (
            <Box key={product.code} sx={{ flex: "0 0 18%", minWidth: 200 }}>
              <ProductCard product={product} />
            </Box>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default HomePage;
