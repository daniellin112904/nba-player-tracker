import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Box, Button, Flex, Heading, HStack, Input, Text } from "@chakra-ui/react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const STATS = [
  { key: "points", label: "PTS" },
  { key: "rebounds", label: "REB" },
  { key: "assists", label: "AST" },
  { key: "games", label: "GP" },
  { key: "minutes", label: "MIN" },
  { key: "per", label: "PER" },
  { key: "ts", label: "TS%" },
  { key: "usg", label: "USG%" },
  { key: "ws", label: "WS" },
  { key: "bpm", label: "BPM" },
  { key: "vorp", label: "VORP" },
  { key: "salary", label: "Salary" },
];

const SearchBox = ({ label, selected, onSelect }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const val = e.target.value;
    setQuery(val);
    // wait until at least 2 characters before searching
    if (val.length < 2) {
      setResults([]);
      return;
    }
    try {
      const res = await api.get(`/players?search=${val}`);
      setResults(res.data.slice(0, 6));
    } catch {
      setResults([]);
    }
  };

  const handleSelect = (player) => {
    onSelect(player);
    setQuery(player.name);
    setResults([]);
  };

  return (
    <Box flex={1} position="relative">
      <Text fontWeight="semibold" mb={2} color="gray.600">{label}</Text>
      <Input
        placeholder="Type a player name..."
        value={selected ? selected.name : query}
        onChange={selected ? undefined : handleSearch}
        onClick={() => { if (selected) { onSelect(null); setQuery(""); } }}
        bg="white"
        readOnly={!!selected}
        cursor={selected ? "pointer" : "text"}
      />
      {selected && (
        <Text fontSize="xs" color="gray.400" mt={1}>Click to change</Text>
      )}
      {results.length > 0 && (
        <Box
          position="absolute"
          top="100%"
          left={0}
          right={0}
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          rounded="md"
          shadow="md"
          zIndex={10}
          mt={1}
        >
          {results.map((p) => (
            <Box
              key={p.id}
              px={3}
              py={2}
              _hover={{ bg: "blue.50", cursor: "pointer" }}
              onClick={() => handleSelect(p)}
              fontSize="sm"
            >
              <Text fontWeight="semibold">{p.name}</Text>
              <Text color="gray.400" fontSize="xs">{p.position} · {p.points} PTS · {p.rebounds} REB · {p.assists} AST</Text>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

const StatRow = ({ stat, p1, p2 }) => {
  const v1 = p1[stat.key];
  const v2 = p2[stat.key];
  // whoever has the higher value gets highlighted green
  const p1Wins = v1 > v2;
  const p2Wins = v2 > v1;

  const formatVal = (v) =>
    stat.key === "salary" ? `$${Number(v).toLocaleString()}` : v;

  return (
    <Flex align="center" py={2} borderBottom="1px solid" borderColor="gray.100">
      <Box flex={1} textAlign="right">
        <Text fontWeight={p1Wins ? "bold" : "normal"} color={p1Wins ? "green.600" : "gray.700"} fontSize="sm">
          {formatVal(v1)}
        </Text>
      </Box>
      <Box w="100px" textAlign="center" px={2}>
        <Badge variant="outline" colorPalette="gray" fontSize="xs">{stat.label}</Badge>
      </Box>
      <Box flex={1} textAlign="left">
        <Text fontWeight={p2Wins ? "bold" : "normal"} color={p2Wins ? "green.600" : "gray.700"} fontSize="sm">
          {formatVal(v2)}
        </Text>
      </Box>
    </Flex>
  );
};

const Compare = () => {
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const { username, logout } = useAuth();
  const navigate = useNavigate();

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
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/saved")}>
              My Favorites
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

      <Box px={6} py={6} maxW="800px" mx="auto">
        <Heading size="lg" mb={1}>Compare Players</Heading>
        <Text color="gray.500" mb={6} fontSize="sm">Search and select two players to compare their stats head-to-head</Text>

        <HStack gap={6} mb={8} align="flex-start">
          <SearchBox label="Player 1" selected={player1} onSelect={setPlayer1} />
          <Box pt={8}>
            <Text fontWeight="bold" color="gray.400" fontSize="lg">VS</Text>
          </Box>
          <SearchBox label="Player 2" selected={player2} onSelect={setPlayer2} />
        </HStack>

        {player1 && player2 ? (
          <Box bg="white" rounded="xl" shadow="sm" overflow="hidden">
            <Flex bg="blue.600" px={6} py={4}>
              <Box flex={1} textAlign="right">
                <Text color="white" fontWeight="bold" fontSize="lg">{player1.name}</Text>
                <Badge colorPalette="blue" variant="subtle" mt={1}>{player1.position}</Badge>
              </Box>
              <Box w="100px" />
              <Box flex={1} textAlign="left">
                <Text color="white" fontWeight="bold" fontSize="lg">{player2.name}</Text>
                <Badge colorPalette="blue" variant="subtle" mt={1}>{player2.position}</Badge>
              </Box>
            </Flex>
            <Box px={6} py={2}>
              {STATS.map((stat) => (
                <StatRow key={stat.key} stat={stat} p1={player1} p2={player2} />
              ))}
            </Box>
            <Box px={6} py={3} bg="gray.50" textAlign="center">
              <Text fontSize="xs" color="gray.400">Green + bold = higher value in that stat</Text>
            </Box>
          </Box>
        ) : (
          <Box bg="white" rounded="xl" shadow="sm" p={10} textAlign="center">
            <Text color="gray.400">Select two players above to see the comparison</Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Compare;
