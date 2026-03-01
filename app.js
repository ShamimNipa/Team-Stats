const team = {
  _players: [
    { firstName: "Nipa", lastName: "Rahman", age: 22 },
    { firstName: "Arif", lastName: "Hossain", age: 24 },
    { firstName: "Tania", lastName: "Islam", age: 21 }
  ],
  _games: [
    { opponent: "Eagles", teamPoints: 98, opponentPoints: 90 },
    { opponent: "Tigers", teamPoints: 87, opponentPoints: 95 },
    { opponent: "Sharks", teamPoints: 102, opponentPoints: 100 }
  ],

  get players() {
    return this._players;
  },

  get games() {
    return this._games;
  },

  addPlayer(newFirstName, newLastName, newAge) {
    const player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };

    this._players.push(player);
  },

  addGame(newOpponent, newTeamPoints, newOpponentPoints) {
    const game = {
      opponent: newOpponent,
      teamPoints: newTeamPoints,
      opponentPoints: newOpponentPoints
    };

    this._games.push(game);
  }

};
  team.addGame("Titans", 100, 98);

console.log(team._games);
