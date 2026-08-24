import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Box, Button, Flex, Heading, HStack, Input, Table, Text } from "@chakra-ui/react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  // load all players when the page first loads
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await api.get("/players");
        setPlayers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPlayers();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await api.get(`/players${search ? `?search=${search}` : ""}`);
      setPlayers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClear = async () => {
    setSearch("");
    try {
      const res = await api.get("/players");
      setPlayers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // save player to favorites and show a quick success/error message
  const handleSave = async (playerId) => {
    try {
      await api.post("/saved", { playerId });
      setMessageType("success");
      setMessage("Player saved to favorites!");
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setMessageType("error");
      setMessage(err.response?.data?.error || "Could not save player");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Box bg="blue.600" px={6} py={3} shadow="sm">
        <Flex justify="space-between" align="center">
          <Heading size="md" color="white">🏀 NBA Tracker</Heading>
          <HStack gap={3}>
            <Text color="blue.100" fontSize="sm">Welcome, {username}</Text>
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/saved")}>
              My Favorites
            </Button>
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/compare")}>
              Compare
            </Button>
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/draft")}>
              Draft Challenge
            </Button>
            <Button size="sm" variant="ghost" color="white" onClick={handleLogout}>
              Logout
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Box px={6} py={6} maxW="1200px" mx="auto">
        <Heading size="lg" mb={1}>NBA Players (2024-25)</Heading>
        <Text color="gray.500" mb={4} fontSize="sm">408 players · Search by name · Save to favorites</Text>

        {message && (
          <Box
            bg={messageType === "success" ? "green.50" : "red.50"}
            border="1px solid"
            borderColor={messageType === "success" ? "green.200" : "red.200"}
            color={messageType === "success" ? "green.700" : "red.700"}
            px={4} py={2} rounded="md" mb={4} fontSize="sm"
          >
            {message}
          </Box>
        )}

        <form onSubmit={handleSearch}>
          <HStack mb={5} maxW="500px">
            <Input
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              bg="white"
            />
            <Button type="submit" colorPalette="blue">Search</Button>
            <Button type="button" variant="outline" onClick={handleClear}>Clear</Button>
          </HStack>
        </form>

        <Box bg="white" rounded="xl" shadow="sm" overflow="hidden">
          <Table.Root size="sm">
            <Table.Header>
              <Table.Row bg="gray.50">
                <Table.ColumnHeader fontWeight="bold">Name</Table.ColumnHeader>
                <Table.ColumnHeader>Pos</Table.ColumnHeader>
                <Table.ColumnHeader>PTS</Table.ColumnHeader>
                <Table.ColumnHeader>REB</Table.ColumnHeader>
                <Table.ColumnHeader>AST</Table.ColumnHeader>
                <Table.ColumnHeader>GP</Table.ColumnHeader>
                <Table.ColumnHeader>MIN</Table.ColumnHeader>
                <Table.ColumnHeader>PER</Table.ColumnHeader>
                <Table.ColumnHeader>WS</Table.ColumnHeader>
                <Table.ColumnHeader>BPM</Table.ColumnHeader>
                <Table.ColumnHeader></Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {players.map((p) => (
                <Table.Row key={p.id} _hover={{ bg: "gray.50" }}>
                  <Table.Cell fontWeight="semibold">{p.name}</Table.Cell>
                  <Table.Cell>
                    <Badge colorPalette="blue" variant="subtle">{p.position}</Badge>
                  </Table.Cell>
                  <Table.Cell>{p.points}</Table.Cell>
                  <Table.Cell>{p.rebounds}</Table.Cell>
                  <Table.Cell>{p.assists}</Table.Cell>
                  <Table.Cell>{p.games}</Table.Cell>
                  <Table.Cell>{p.minutes}</Table.Cell>
                  <Table.Cell>{p.per}</Table.Cell>
                  <Table.Cell>{p.ws}</Table.Cell>
                  <Table.Cell>{p.bpm}</Table.Cell>
                  <Table.Cell>
                    <Button size="xs" colorPalette="green" onClick={() => handleSave(p.id)}>
                      + Save
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Box>
    </Box>
  );
};

export default Players;
