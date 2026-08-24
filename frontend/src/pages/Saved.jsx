import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Box, Button, Flex, Heading, HStack, Input, Table, Text } from "@chakra-ui/react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const Saved = () => {
  const [saved, setSaved] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [noteInput, setNoteInput] = useState("");
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  // load saved players when the page first loads
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/saved");
        setSaved(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSaved();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/saved/${id}`);
      // remove from state so UI updates without a page refresh
      setSaved(saved.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (s) => {
    setEditingId(s.id);
    setNoteInput(s.notes || "");
  };

  const handleSaveNote = async (id) => {
    try {
      const res = await api.patch(`/saved/${id}`, { notes: noteInput });
      setSaved(saved.map((s) => (s.id === id ? res.data : s)));
      setEditingId(null);
    } catch (err) {
      console.error(err);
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
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/players")}>
              Players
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
        <Heading size="lg" mb={1}>My Favorites</Heading>
        <Text color="gray.500" mb={4} fontSize="sm">{saved.length} saved player{saved.length !== 1 ? "s" : ""}</Text>

        {saved.length === 0 ? (
          <Box bg="white" rounded="xl" shadow="sm" p={10} textAlign="center">
            <Text color="gray.400" fontSize="lg">No saved players yet.</Text>
            <Button mt={4} colorPalette="blue" onClick={() => navigate("/players")}>Browse Players</Button>
          </Box>
        ) : (
          <Box bg="white" rounded="xl" shadow="sm" overflow="hidden">
            <Table.Root size="sm">
              <Table.Header>
                <Table.Row bg="gray.50">
                  <Table.ColumnHeader fontWeight="bold">Name</Table.ColumnHeader>
                  <Table.ColumnHeader>Pos</Table.ColumnHeader>
                  <Table.ColumnHeader>PTS</Table.ColumnHeader>
                  <Table.ColumnHeader>REB</Table.ColumnHeader>
                  <Table.ColumnHeader>AST</Table.ColumnHeader>
                  <Table.ColumnHeader>PER</Table.ColumnHeader>
                  <Table.ColumnHeader>WS</Table.ColumnHeader>
                  <Table.ColumnHeader>BPM</Table.ColumnHeader>
                  <Table.ColumnHeader>Notes</Table.ColumnHeader>
                  <Table.ColumnHeader></Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {saved.map((s) => (
                  <Table.Row key={s.id} _hover={{ bg: "gray.50" }}>
                    <Table.Cell fontWeight="semibold">{s.player.name}</Table.Cell>
                    <Table.Cell>
                      <Badge colorPalette="blue" variant="subtle">{s.player.position}</Badge>
                    </Table.Cell>
                    <Table.Cell>{s.player.points}</Table.Cell>
                    <Table.Cell>{s.player.rebounds}</Table.Cell>
                    <Table.Cell>{s.player.assists}</Table.Cell>
                    <Table.Cell>{s.player.per}</Table.Cell>
                    <Table.Cell>{s.player.ws}</Table.Cell>
                    <Table.Cell>{s.player.bpm}</Table.Cell>
                    <Table.Cell maxW="200px">
                      {editingId === s.id ? (
                        <HStack>
                          <Input
                            size="xs"
                            value={noteInput}
                            onChange={(e) => setNoteInput(e.target.value)}
                          />
                          <Button size="xs" colorPalette="green" onClick={() => handleSaveNote(s.id)}>Save</Button>
                          <Button size="xs" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                        </HStack>
                      ) : (
                        <Text fontSize="sm" color={s.notes ? "gray.700" : "gray.400"}>
                          {s.notes || "—"}
                        </Text>
                      )}
                    </Table.Cell>
                    <Table.Cell>
                      <HStack gap={1}>
                        <Button size="xs" variant="outline" onClick={() => handleEditClick(s)}>Edit Note</Button>
                        <Button size="xs" colorPalette="red" variant="outline" onClick={() => handleDelete(s.id)}>Remove</Button>
                      </HStack>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Saved;
