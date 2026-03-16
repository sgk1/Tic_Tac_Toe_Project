// javascript

function gameBoard() {
    let board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];

    function getBoard() {
        return board;
    }

    function setCell(index, mark) {
        if (board[index] === " ") {
            board[index] = mark;
        }
    }

    function resetBoard() {
        board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
    }

    return {
        getBoard,
        setCell,
        resetBoard
    }
    

}

function playerDetails () {
    let playerName1 = document.getElementById("playerName1").value; 
    let playerName2 = document.getElementById("playerName2").value;
    let mark1 = document.getElementById("mark1").value;
    let mark2 = document.getElementById("mark2").value;

    return {
        playerName1,
        playerName2,
        mark1,
        mark2
    }  
}

const board = gameBoard();
const cells = document.querySelectorAll(".cell");
function resetPlayers() {
        document.getElementById("playerName1").value = "";
        document.getElementById("playerName2").value = "";
        document.getElementById("mark1").value = "";
        document.getElementById("mark2").value = "";
           
}

let currentPlayer;
let currentMark;
let gameOver = false;
let gameStarted = false;

let startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", function() {
    let details = playerDetails();
    if (!details.playerName1 || !details.playerName2 || !details.mark1 || !details.mark2) {
        alert("Please fill in all player details before starting the game.");
        return;
    }
    currentPlayer = details.playerName1;
    currentMark = details.mark1;
    gameStarted = true;
    console.log(details);
});

let resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click", function() {
    board.resetBoard();
    resetPlayers();
    cells.forEach((cell) => {
        cell.textContent = "";
    });
    gameOver = false;
    gameStarted = false;
        startBtn.disabled = false;
        cells.forEach((cell) => {
            cell.style.pointerEvents = "auto";
        });
    console.log("Game reset");
});



const displayController= (function () {

    gameOver = false;
    const winConditions = [
                    [0, 1, 2],
                    [3, 4, 5],
                    [6, 7, 8],
                    [0, 3, 6],
                    [1, 4, 7],
                    [2, 5, 8],
                    [0, 4, 8],
                    [2, 4, 6]
                ];

   
    cells.forEach((cell) => {
        cell.addEventListener("click", function() {
            if (!gameStarted) {
                alert("Please start the game by filling in player details and clicking the Start Game button.");
                return;
            }
            if (gameOver) return;
            let index = cell.dataset.index;
            
            
            if (board.getBoard()[index] !== " ") 
                return;
            board.setCell(index, currentMark);
            cell.textContent = currentMark;
            if (checkwin(board.getBoard(), currentMark)) {
                alert(currentPlayer + " wins!");
                gameOver = true;
                startBtn.disabled = true;
                cells.forEach((cell) => {
                    cell.style.pointerEvents = "none";
                });
                return;
            }
            if (!board.getBoard().includes(" ")) {
                alert("It's a draw!");
                gameOver = true;
                startBtn.disabled = true;
                cells.forEach((cell) => {
                    cell.style.pointerEvents = "none";
                });
                return;
            }   
            switchPlayer();

        });
        

    });

    function checkwin(board, mark) {
        return winConditions.some(condition => {
            const [a, b, c] = condition;
            return (
                board[a] === mark &&
                board[a] === board[b] &&
                board[a] === board[c]
            );  
        });
    }

    const switchPlayer = () => {
        const details = playerDetails();
    
       currentPlayer = currentPlayer === details.playerName1 ? details.playerName2 : details.playerName1;
       currentMark = currentMark === details.mark1 ? details.mark2 : details.mark1;
         
    }


})();



