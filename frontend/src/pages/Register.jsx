import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Box, Button, Field, Heading, Input, Stack, Text } from "@chakra-ui/react";
import api from "../api";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // validate before sending to the backend
    if (!username || !password) return setError("All fields required");
    if (password.length < 6) return setError("Password must be at least 6 characters");
    try {
      await api.post("/auth/register", { username, password });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <Box minH="100vh" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
      <Box bg="white" p={8} rounded="xl" shadow="md" w="full" maxW="400px">
        <Heading size="xl" mb={2} textAlign="center">🏀 NBA Tracker</Heading>
        <Text color="gray.500" textAlign="center" mb={6}>Create an account</Text>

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
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </Field.Root>
            <Field.Root>
              <Field.Label>Password</Field.Label>
              <Input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field.Root>
            <Button type="submit" colorPalette="blue" w="full" mt={2}>
              Register
            </Button>
          </Stack>
        </form>

        <Text mt={4} textAlign="center" fontSize="sm" color="gray.600">
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#3182ce", fontWeight: 600 }}>
            Login
          </Link>
        </Text>
      </Box>
    </Box>
  );
};

export default Register;
