import React, { useState } from 'react';
import { View, Button, Text, StyleSheet, TouchableOpacity } from 'react-native';

const GameScreen = () => {
  const numberOfPlayers = 2; // Set this to 2, 3, or 4 based on your requirement
  const [playerTurn, setPlayerTurn] = useState(0);
  const [diceRoll, setDiceRoll] = useState(1);
  const [positions, setPositions] = useState({
    player1: [0, 0, 0, 0], // Starting positions of tokens (null could mean at base)
    player2: [0, 0, 0, 0],
  });
  const [homeReached, setHomeReached] = useState({
    player1: 0,
    player2: 0,
  });

  // Roll dice to get a number between 1 and 6
  const rollDice = () => {
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceRoll(roll);
    if (roll !== 6) {
      nextTurn();
    }
  };

  // Move a token by updating its position based on dice roll
  const moveToken = (player, tokenIndex) => {
    const currentPos = positions[player][tokenIndex];
    let newPos = currentPos + diceRoll;

    // Check if the token is at home position
    if (newPos >= 100) { // Assuming 100 as the final position for simplicity
      newPos = 100;
      setHomeReached((prevHomeReached) => ({
        ...prevHomeReached,
        [player]: prevHomeReached[player] + 1,
      }));
    }

    // Update token position
    setPositions((prevPositions) => ({
      ...prevPositions,
      [player]: prevPositions[player].map((pos, idx) =>
        idx === tokenIndex ? newPos : pos
      ),
    }));

    // Check for win
    if (homeReached[player] === 3) {
      alert(`${player} wins!`);
    }

    // Pass turn if not a 6
    if (diceRoll !== 6) {
      nextTurn();
    }
  };

  // Switch turn to the next player
  const nextTurn = () => {
    setPlayerTurn((prevTurn) => (prevTurn + 1) % numberOfPlayers);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Player {playerTurn + 1}'s Turn</Text>
      <Button title="Roll Dice" onPress={rollDice} />
      <Text style={styles.text}>Dice Roll: {diceRoll}</Text>

      {/* Display tokens and let the player move them */}
      <View style={styles.tokenContainer}>
        {Object.keys(positions).map((player, idx) => (
          <View key={player} style={styles.playerContainer}>
            <Text>{player}</Text>
            {positions[player].map((pos, tokenIndex) => (
              <TouchableOpacity
                key={tokenIndex}
                style={styles.token}
                onPress={() => moveToken(player, tokenIndex)}
              >
                <Text style={styles.tokenText}>{pos}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 10,
  },
  tokenContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  playerContainer: {
    alignItems: 'center',
  },
  token: {
    backgroundColor: '#ccc',
    padding: 10,
    margin: 5,
    borderRadius: 5,
  },
  tokenText: {
    fontSize: 16,
    color: '#000',
  },
});

export default GameScreen;
