import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Divider,
  Box,
  Link,
  Container,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Google,
  Facebook,
  Person,
  Email,
  Lock,
} from "@mui/icons-material";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
  }, [navigate]);

  // Handle input changes
  const handleInputChange = (field) => (e) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: "",
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (isSignUp) {
      if (!formData.fullName) {
        newErrors.fullName = "Full name is required";
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle form submission (connected to backend)
  const handleSubmit = async () => {
    setMessage("");
    if (!validateForm()) return;
    setLoading(true);

    try {
      const endpoint = isSignUp
        ? "http://localhost:5000/api/auth/signup"
        : "http://localhost:5000/api/auth/login";

      const payload = isSignUp
        ? {
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
          }
        : {
            email: formData.email,
            password: formData.password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Something went wrong");

      // Success message
      setMessage(
        isSignUp
          ? "Account created successfully! Please log in."
          : "Login successful! Redirecting..."
      );

      // Save token if login success
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // Redirect after login
      if (!isSignUp) {
        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        // Switch to login mode after signup
        setTimeout(() => {
          setIsSignUp(false);
          setMessage("");
        }, 1500);
      }
    } catch (err) {
      console.error("❌ Error:", err);
      setMessage(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle social login
  const handleSocialLogin = (provider) => {
    console.log(`Initiating ${provider} OAuth flow`);
    setMessage(`Redirecting to ${provider} login...`);
    setTimeout(() => setMessage(""), 2000);
  };

  // Handle forgot password
  const handleForgotPassword = () => {
    if (!formData.email) {
      setErrors({ email: "Please enter your email first" });
      return;
    }
    console.log("Forgot password for:", formData.email);
    setMessage("Password reset link sent to your email!");
    setTimeout(() => setMessage(""), 3000);
  };

  const togglePasswordVisibility = (field) => () => {
    if (field === "password") setShowPassword(!showPassword);
    else setShowConfirmPassword(!showConfirmPassword);
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      fullName: "",
    });
    setErrors({});
    setMessage("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #4CAF50 0%, #81C784 50%, #A5D6A7 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            maxWidth: 450,
            mx: "auto",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <CardHeader
            sx={{
              textAlign: "center",
              background: "linear-gradient(135deg, #4CAF50, #2E7D32)",
              color: "white",
              padding: "32px 24px 24px",
            }}
            avatar={
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Person sx={{ fontSize: 28 }} />
              </Box>
            }
            title={
              <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 1 }}>
                Super Mart
              </Typography>
            }
            subheader={
              <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)" }}>
                {isSignUp ? "Create your account" : "Welcome back"}
              </Typography>
            }
          />

          <CardContent sx={{ padding: "32px 24px" }}>
            {message && (
              <Alert
                severity={
                  message.toLowerCase().includes("error") ? "error" : "success"
                }
                sx={{ mb: 3 }}
              >
                {message}
              </Alert>
            )}

            <Stack spacing={3}>
              {isSignUp && (
                <TextField
                  label="Full Name"
                  variant="outlined"
                  fullWidth
                  value={formData.fullName}
                  onChange={handleInputChange("fullName")}
                  placeholder="Enter your full name"
                  error={!!errors.fullName}
                  helperText={errors.fullName}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              )}

              <TextField
                label="Email Address"
                type="email"
                variant="outlined"
                fullWidth
                value={formData.email}
                onChange={handleInputChange("email")}
                placeholder="Enter your email address"
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                fullWidth
                value={formData.password}
                onChange={handleInputChange("password")}
                placeholder="Enter your password"
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={togglePasswordVisibility("password")}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {isSignUp && (
                <TextField
                  label="Confirm Password"
                  type={showConfirmPassword ? "text" : "password"}
                  variant="outlined"
                  fullWidth
                  value={formData.confirmPassword}
                  onChange={handleInputChange("confirmPassword")}
                  placeholder="Confirm your password"
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={togglePasswordVisibility("confirm")}
                          edge="end"
                        >
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}

              {!isSignUp && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        color="success"
                      />
                    }
                    label="Remember me"
                  />
                  <Link
                    component="button"
                    variant="body2"
                    onClick={handleForgotPassword}
                    sx={{
                      color: "#4CAF50",
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    Forgot password?
                  </Link>
                </Box>
              )}

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleSubmit}
                disabled={loading}
                sx={{
                  background: "linear-gradient(135deg, #4CAF50, #2E7D32)",
                  padding: "12px 0",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  borderRadius: 2,
                  "&:hover": {
                    background: "linear-gradient(135deg, #2E7D32, #1B5E20)",
                  },
                }}
              >
                {loading ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CircularProgress size={20} color="inherit" />
                    {isSignUp ? "Creating Account..." : "Signing In..."}
                  </Box>
                ) : isSignUp ? (
                  "Create Account"
                ) : (
                  "Sign In"
                )}
              </Button>

              <Divider sx={{ my: 2 }}>
                <Typography variant="body2" color="textSecondary">
                  OR
                </Typography>
              </Divider>

              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Google />}
                  onClick={() => handleSocialLogin("Google")}
                  sx={{
                    textTransform: "none",
                    borderColor: "#e0e0e0",
                    color: "#757575",
                    "&:hover": {
                      borderColor: "#4CAF50",
                      backgroundColor: "rgba(76, 175, 80, 0.04)",
                    },
                  }}
                >
                  Google
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Facebook />}
                  onClick={() => handleSocialLogin("Facebook")}
                  sx={{
                    textTransform: "none",
                    borderColor: "#e0e0e0",
                    color: "#757575",
                    "&:hover": {
                      borderColor: "#4CAF50",
                      backgroundColor: "rgba(76, 175, 80, 0.04)",
                    },
                  }}
                >
                  Facebook
                </Button>
              </Stack>

              <Box
                sx={{
                  textAlign: "center",
                  paddingTop: 2,
                  borderTop: "1px solid #e0e0e0",
                }}
              >
                <Typography variant="body2" color="textSecondary">
                  {isSignUp
                    ? "Already have an account?"
                    : "Don't have an account?"}{" "}
                  <Link
                    component="button"
                    onClick={toggleMode}
                    sx={{
                      color: "#4CAF50",
                      textDecoration: "none",
                      fontWeight: 600,
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {isSignUp ? "Sign In" : "Sign Up"}
                  </Link>
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default LoginPage;
