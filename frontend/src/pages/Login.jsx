import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Box, Button, Field, Heading, Input, Stack, Text } from "@chakra-ui/react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // basic validation before hitting the api
    if (!username || !password) return setError("All fields required");
    try {
      const res = await api.post("/auth/login", { username, password });
      login(res.data.token, res.data.username);
      navigate("/players");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <Box minH="100vh" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
      <Box bg="white" p={8} rounded="xl" shadow="md" w="full" maxW="400px">
        <Heading size="xl" mb={2} textAlign="center">🏀 NBA Tracker</Heading>
        <Text color="gray.500" textAlign="center" mb={6}>Sign in to your account</Text>

        {error && (
          <Box bg="red.50" border="1px solid" borderColor="red.200" color="red.600" px={4} py={2} rounded="md" mb={4} fontSize="sm">
            {error}
          </Box>
        )}

        <form onSubmit={handleSubmit}>
          <Stack gap={4}>
            <Field.Root>
              <Field.Label>Username</Field.Label>
              <Input
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </Field.Root>
            <Field.Root>
              <Field.Label>Password</Field.Label>
              <Input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field.Root>
            <Button type="submit" colorPalette="blue" w="full" mt={2}>
              Login
            </Button>
          </Stack>
        </form>

        <Text mt={4} textAlign="center" fontSize="sm" color="gray.600">
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#3182ce", fontWeight: 600 }}>
            Register
          </Link>
        </Text>
      </Box>
    </Box>
  );
};

export default Login;
