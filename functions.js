function rockPaperScissors(player1, player2) {
  let tie = "Tie";
  let one = "Player 1 wins";
  let two = "Player 2 wins";
  let valueToReturn = "";
  if(player1 == player2) {
    valueToReturn = tie;
  }
  return valueToReturn;
}

module.exports = {
    rockPaperScissors,
};