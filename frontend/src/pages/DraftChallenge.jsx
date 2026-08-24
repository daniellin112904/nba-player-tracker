import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Box, Button, Flex, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = [
  { key: "points", label: "Most Combined Points", direction: "most" },
  { key: "rebounds", label: "Most Combined Rebounds", direction: "most" },
  { key: "assists", label: "Most Combined Assists", direction: "most" },
  { key: "ws", label: "Most Combined Win Shares", direction: "most" },
  { key: "bpm", label: "Highest Combined BPM", direction: "most" },
  { key: "per", label: "Highest Combined PER", direction: "most" },
  { key: "minutes", label: "Fewest Combined Minutes", direction: "least" },
];

const PICKS_PER_TEAM = 5;

// Snake draft order for 10 picks: 1,2,2,1,1,2,2,1,1,2
const getPickTeam = (pickIndex) => {
  const round = Math.floor(pickIndex / 2);
  const posInRound = pickIndex % 2;
  if (round % 2 === 0) return posInRound === 0 ? 1 : 2;
  return posInRound === 0 ? 2 : 1;
};

const SNAKE_ORDER = Array.from({ length: PICKS_PER_TEAM * 2 }, (_, i) => getPickTeam(i));

const DraftChallenge = () => {
  const [phase, setPhase] = useState("setup");
  const [category, setCategory] = useState(null);
  const [pool, setPool] = useState([]);
  const [team1, setTeam1] = useState([]);
  const [team2, setTeam2] = useState([]);
  const [pickIndex, setPickIndex] = useState(0);
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  const currentTeam = SNAKE_ORDER[pickIndex];
  const totalPicks = PICKS_PER_TEAM * 2;

  // fetch a random pool of 20 players and pick a random stat category to start
  const startGame = async () => {
    try {
      const res = await api.get("/players/draft-pool");
      const randomCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
      setCategory(randomCategory);
      setPool(res.data);
      setTeam1([]);
      setTeam2([]);
      setPickIndex(0);
      setPhase("drafting");
    } catch (err) {
      console.error(err);
    }
  };

  // add player to the current team and advance to the next pick
  const handlePick = (player) => {
    if (currentTeam === 1) {
      setTeam1((prev) => [...prev, player]);
    } else {
      setTeam2((prev) => [...prev, player]);
    }
    setPool((prev) => prev.filter((p) => p.id !== player.id));

    const nextPick = pickIndex + 1;
    if (nextPick >= totalPicks) {
      setPhase("results");
    } else {
      setPickIndex(nextPick);
    }
  };

  const calcTotal = (team) => team.reduce((sum, p) => sum + p[category.key], 0);

  // lower total wins for 'least' categories, higher wins for everything else
  const getWinner = () => {
    const t1 = calcTotal(team1);
    const t2 = calcTotal(team2);
    if (t1 === t2) return "tie";
    if (category.direction === "most") return t1 > t2 ? "team1" : "team2";
    return t1 < t2 ? "team1" : "team2";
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
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/players")}>Players</Button>
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/saved")}>My Favorites</Button>
            <Button size="sm" variant="outline" color="white" borderColor="white" onClick={() => navigate("/compare")}>Compare</Button>
            <Button size="sm" variant="ghost" color="white" onClick={handleLogout}>Logout</Button>
          </HStack>
        </Flex>
      </Box>

      <Box px={6} py={6} maxW="1100px" mx="auto">

        {phase === "setup" && (
          <Box textAlign="center" py={16}>
            <Heading size="2xl" mb={4}>🏀 Draft Challenge</Heading>
            <Text color="gray.500" mb={2} fontSize="lg">
              A random stat category is secretly selected. Draft 5 NBA players each.
            </Text>
            <Text color="gray.400" mb={2} fontSize="sm">Stats are hidden during the draft — use your basketball knowledge!</Text>
            <Text color="gray.400" mb={8} fontSize="sm">Snake draft order: Player 1 picks first, then fair alternating rounds.</Text>
            <Button colorPalette="blue" size="lg" onClick={startGame}>Start Game</Button>
          </Box>
        )}

        {phase === "drafting" && (
          <>
            <Box textAlign="center" mb={5}>
              <Badge colorPalette="orange" fontSize="md" px={4} py={2} rounded="full" mb={3}>
                {category.label}
              </Badge>
              <Heading size="md" color={currentTeam === 1 ? "blue.600" : "red.500"} mb={1}>
                Player {currentTeam}&apos;s Turn
              </Heading>
              <Text color="gray.400" fontSize="sm">
                Pick {pickIndex + 1} of {totalPicks} · {PICKS_PER_TEAM - (currentTeam === 1 ? team1.length : team2.length)} picks remaining for Player {currentTeam}
              </Text>
            </Box>

            {/* Snake draft tracker */}
            <Flex justify="center" gap={1} mb={6}>
              {SNAKE_ORDER.map((team, i) => (
                <Box
                  key={i}
                  w="28px" h="28px"
                  rounded="full"
                  fontSize="xs"
                  fontWeight="bold"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  bg={i < pickIndex ? "gray.200" : i === pickIndex ? (team === 1 ? "blue.500" : "red.500") : (team === 1 ? "blue.100" : "red.100")}
                  color={i < pickIndex ? "gray.400" : i === pickIndex ? "white" : (team === 1 ? "blue.600" : "red.600")}
                >
                  {team}
                </Box>
              ))}
            </Flex>

            <Flex gap={4} align="flex-start">
              <Box flex={1} bg="blue.50" rounded="xl" p={4} border="2px solid" borderColor={currentTeam === 1 ? "blue.400" : "blue.100"}>
                <Text fontWeight="bold" color="blue.700" mb={3}>🟦 Player 1 ({team1.length}/{PICKS_PER_TEAM})</Text>
                {team1.length === 0 && <Text color="blue.300" fontSize="sm">No picks yet</Text>}
                <Stack gap={2}>
                  {team1.map((p) => (
                    <Box key={p.id} bg="white" rounded="md" px={3} py={2}>
                      <Text fontWeight="semibold" fontSize="sm">{p.name}</Text>
                      <Badge colorPalette="blue" variant="subtle" fontSize="xs">{p.position}</Badge>
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Box flex={2} bg="white" rounded="xl" p={4} shadow="sm">
                <Text fontWeight="bold" color="gray.700" mb={1}>Available Players ({pool.length} left)</Text>
                <Text color="gray.400" fontSize="xs" mb={3}>Stats hidden — draft by memory!</Text>
                <Stack gap={2}>
                  {pool.map((p) => (
                    <Flex key={p.id} justify="space-between" align="center" px={3} py={2} bg="gray.50" rounded="md" _hover={{ bg: "gray.100" }}>
                      <HStack gap={3}>
                        <Text fontWeight="semibold" fontSize="sm">{p.name}</Text>
                        <Badge colorPalette="gray" variant="subtle" fontSize="xs">{p.position}</Badge>
                      </HStack>
                      <Button size="xs" colorPalette={currentTeam === 1 ? "blue" : "red"} onClick={() => handlePick(p)}>
                        Draft
                      </Button>
                    </Flex>
                  ))}
                </Stack>
              </Box>

              <Box flex={1} bg="red.50" rounded="xl" p={4} border="2px solid" borderColor={currentTeam === 2 ? "red.400" : "red.100"}>
                <Text fontWeight="bold" color="red.700" mb={3}>🟥 Player 2 ({team2.length}/{PICKS_PER_TEAM})</Text>
                {team2.length === 0 && <Text color="red.300" fontSize="sm">No picks yet</Text>}
                <Stack gap={2}>
                  {team2.map((p) => (
                    <Box key={p.id} bg="white" rounded="md" px={3} py={2}>
                      <Text fontWeight="semibold" fontSize="sm">{p.name}</Text>
                      <Badge colorPalette="red" variant="subtle" fontSize="xs">{p.position}</Badge>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Flex>
          </>
        )}

        {phase === "results" && (
          <>
            <Box textAlign="center" mb={8}>
              <Text color="gray.500" fontSize="sm" mb={2}>Category revealed:</Text>
              <Badge colorPalette="orange" fontSize="md" px={4} py={2} rounded="full" mb={4}>
                {category.label}
              </Badge>
              <Heading size="xl">
                {getWinner() === "tie" ? "🤝 It's a Tie!" : getWinner() === "team1" ? "🟦 Player 1 Wins!" : "🟥 Player 2 Wins!"}
              </Heading>
              {category.direction === "least" && (
                <Text color="gray.400" fontSize="sm" mt={2}>Lower total wins this category</Text>
              )}
            </Box>

            <Flex gap={6} mb={8}>
              <Box flex={1} bg="blue.50" rounded="xl" p={6} border="2px solid" borderColor={getWinner() === "team1" ? "blue.500" : "blue.100"}>
                <Text fontWeight="bold" color="blue.700" fontSize="lg" mb={1}>🟦 Player 1</Text>
                <Text fontSize="2xl" fontWeight="bold" color="blue.600" mb={4}>Total: {calcTotal(team1).toFixed(1)}</Text>
                <Stack gap={2}>
                  {team1.map((p) => (
                    <Flex key={p.id} justify="space-between" bg="white" rounded="md" px={3} py={2} fontSize="sm">
                      <Box>
                        <Text fontWeight="semibold">{p.name}</Text>
                        <Badge colorPalette="blue" variant="subtle" fontSize="xs">{p.position}</Badge>
                      </Box>
                      <Text color="blue.600" fontWeight="bold">{p[category.key]}</Text>
                    </Flex>
                  ))}
                </Stack>
              </Box>

              <Box flex={1} bg="red.50" rounded="xl" p={6} border="2px solid" borderColor={getWinner() === "team2" ? "red.500" : "red.100"}>
                <Text fontWeight="bold" color="red.700" fontSize="lg" mb={1}>🟥 Player 2</Text>
                <Text fontSize="2xl" fontWeight="bold" color="red.600" mb={4}>Total: {calcTotal(team2).toFixed(1)}</Text>
                <Stack gap={2}>
                  {team2.map((p) => (
                    <Flex key={p.id} justify="space-between" bg="white" rounded="md" px={3} py={2} fontSize="sm">
                      <Box>
                        <Text fontWeight="semibold">{p.name}</Text>
                        <Badge colorPalette="red" variant="subtle" fontSize="xs">{p.position}</Badge>
                      </Box>
                      <Text color="red.600" fontWeight="bold">{p[category.key]}</Text>
                    </Flex>
                  ))}
                </Stack>
              </Box>
            </Flex>

            <Flex justify="center" gap={4}>
              <Button colorPalette="blue" onClick={startGame}>Play Again</Button>
              <Button variant="outline" onClick={() => navigate("/players")}>Back to Players</Button>
            </Flex>
          </>
        )}

      </Box>
    </Box>
  );
};

export default DraftChallenge;
