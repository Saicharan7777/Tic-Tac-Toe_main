const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
let board = Array(9).fill(null);
let isGameOver = false;

function renderBoard() {
  boardElement.innerHTML = '';
  board.forEach((value, i) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.textContent = value;
    cell.addEventListener('click', () => playerMove(i));
    boardElement.appendChild(cell);
  });
}

function playerMove(index) {
  if (board[index] || isGameOver) return;
  board[index] = 'X';
  renderBoard();
  if (checkWinner('X')) {
    statusElement.textContent = 'You Win! 🎉';
    isGameOver = true;
    return;
  }
  if (board.every(cell => cell)) {
    statusElement.textContent = "It's a Draw!";
    isGameOver = true;
    return;
  }
  statusElement.textContent = "Computer's Turn (O)";
  setTimeout(computerMove, 500);
}

function computerMove() {
  const best = findBestMove(board);
  board[best] = 'O';
  renderBoard();
  if (checkWinner('O')) {
    statusElement.textContent = 'Computer Wins! 🤖';
    isGameOver = true;
    return;
  }
  if (board.every(cell => cell)) {
    statusElement.textContent = "It's a Draw!";
    isGameOver = true;
    return;
  }
  statusElement.textContent = 'Your Turn (X)';
}

function checkWinner(player) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );
}

function findBestMove(newBoard) {
  let bestScore = -Infinity;
  let move = -1;
  newBoard.forEach((cell, i) => {
    if (!cell) {
      newBoard[i] = 'O';
      let score = minimax(newBoard, 0, false);
      newBoard[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  });
  return move;
}

function minimax(newBoard, depth, isMaximizing) {
  if (checkWinner('O')) return 10 - depth;
  if (checkWinner('X')) return depth - 10;
  if (newBoard.every(cell => cell)) return 0;

  if (isMaximizing) {
    let maxEval = -Infinity;
    newBoard.forEach((cell, i) => {
      if (!cell) {
        newBoard[i] = 'O';
        let eval = minimax(newBoard, depth + 1, false);
        newBoard[i] = null;
        maxEval = Math.max(maxEval, eval);
      }
    });
    return maxEval;
  } else {
    let minEval = Infinity;
    newBoard.forEach((cell, i) => {
      if (!cell) {
        newBoard[i] = 'X';
        let eval = minimax(newBoard, depth + 1, true);
        newBoard[i] = null;
        minEval = Math.min(minEval, eval);
      }
    });
    return minEval;
  }
}

function resetGame() {
  board = Array(9).fill(null);
  isGameOver = false;
  statusElement.textContent = 'Your Turn (X)';
  renderBoard();
}

renderBoard();