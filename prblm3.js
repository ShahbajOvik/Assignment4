function bestTeam(player1, player2) {
    // You have to write your code here
    if (typeof player1 !== "object" || typeof player2 !== "object") {
        return "Invalid";
    }
    let bestPlayer1 = player1.foul + player1.cardY + player1.cardR
    let bestPlayer2 = player2.foul + player2.cardY + player2.cardR

    if (bestPlayer1 < bestPlayer2) {
        return player1.name;
    }
    else if (bestPlayer2 < bestPlayer1) {
        return player2.name;
    }
}

const a = { name: "Brazil", foul: 5, cardY: 1, cardR: 0 };
const b = { name: "Argentina", foul: 7, cardY: 0, cardR: 0 };

console.log(bestTeam(a, b));