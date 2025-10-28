import React from "react";
import { SignIn, SignUp } from "@clerk/clerk-react";
import { Container, Box, Card, CardContent, Typography } from "@mui/material";

export default function AuthPage() {
  return (
    <Container maxWidth="sm">
      <Box mt={8}>
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h5" align="center" gutterBottom>
              Welcome to Grocery App
            </Typography>

            {/* 👇 Choose either SignIn or SignUp */}
            <SignIn routing="path" path="/sign-in" />
            {/* <SignUp routing="path" path="/sign-up" /> */}
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
