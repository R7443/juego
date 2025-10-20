// Variables de estado del juego
let gameBoard = ['', '', '', '', '', '', '', '', '']; 
let currentPlayer = 'X'; 
let gameActive = true; 

// Mensajes
const statusDisplay = document.getElementById('status');
const winningMessage = () => {
    if (currentPlayer === 'O') {
        return `¡ITSEC ha ganado! 😼🎉`;
    }
    return `¡El jugador ${currentPlayer} ha ganado! 🎉`;
};
const drawMessage = () => `¡El juego ha terminado en empate! 🤝`;
const currentPlayerTurn = () => `Es el turno de ${currentPlayer}`;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7],
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];


function handleCellPlayed(clickedCell, clickedCellIndex) {
    // 1. Verificar si el movimiento es válido
    if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // 2. Actualizar el estado interno del juego
    gameBoard[clickedCellIndex] = currentPlayer;

    // 3. Actualizar la vista de la celda
    if (currentPlayer === 'X') {
        clickedCell.innerHTML = currentPlayer;
    } else {
        clickedCell.innerHTML = ''; 
    }
    
    clickedCell.classList.add(currentPlayer); 

    handleResultValidation();
}

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];

        // Si alguna celda está vacía, seguir buscando
        if (a === '' || b === '' || c === '') {
            continue;
        }

        // Si los tres son iguales (X-X-X o O-O-O), hay ganador
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = winningMessage();
        gameActive = false;
        return;
    }

    let roundDraw = !gameBoard.includes('');
    if (roundDraw) {
        statusDisplay.innerHTML = drawMessage();
        gameActive = false;
        return;
    }

    // Si no hay ganador ni empate, cambiar de turno
    handlePlayerChange();
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.innerHTML = currentPlayerTurn();
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    statusDisplay.innerHTML = currentPlayerTurn();
    
    document.querySelectorAll('.cell').forEach(cell => {
        cell.innerHTML = '';
        cell.classList.remove('X', 'O');
    });
}

document.querySelectorAll('.cell').forEach((cell, index) => {
    cell.addEventListener('click', () => handleCellPlayed(cell, index));
});

document.getElementById('restart').addEventListener('click', handleRestartGame);

statusDisplay.innerHTML = currentPlayerTurn();