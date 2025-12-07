// 井字棋核心逻辑
let tttBoard = Array(9).fill(null);
const winningCombos = [
    [0,1,2], [3,4,5], [6,7,8], // 横
    [0,3,6], [1,4,7], [2,5,8], // 竖
    [0,4,8], [2,4,6] // 斜
];

// 初始化棋盘
document.addEventListener('DOMContentLoaded', initTicTacToe);

function initTicTacToe() {
    const board = document.getElementById('ticTacToeBoard');
    board.innerHTML = '';
    tttBoard = Array(9).fill(null);

    // 生成9个格子
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('ttt-cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        board.appendChild(cell);
    }

    document.getElementById('tttStatus').textContent = '轮到 X 下棋';
}

// 点击格子处理
function handleCellClick(e) {
    const index = parseInt(e.target.dataset.index);

    // 检查格子是否已被占用或游戏已结束
    if (tttBoard[index] || checkWinner()) {
        return;
    }

    // 更新棋盘
    tttBoard[index] = isXTurn() ? 'X' : 'O';
    e.target.textContent = tttBoard[index];
    e.target.classList.add(tttBoard[index].toLowerCase());

    // 检查胜负
    const winner = checkWinner();
    if (winner) {
        document.getElementById('tttStatus').textContent = `${winner} 获胜！`;
        showToast(`${winner} 获胜！`);
    } else if (isBoardFull()) {
        document.getElementById('tttStatus').textContent = '平局！';
        showToast('平局！');
    } else {
        document.getElementById('tttStatus').textContent = `轮到 ${isXTurn() ? 'X' : 'O'} 下棋`;
    }
}

// 判断是否轮到X下棋
function isXTurn() {
    const xCount = tttBoard.filter(cell => cell === 'X').length;
    const oCount = tttBoard.filter(cell => cell === 'O').length;
    return xCount === oCount;
}

// 检查获胜者
function checkWinner() {
    for (const combo of winningCombos) {
        const [a, b, c] = combo;
        if (tttBoard[a] && tttBoard[a] === tttBoard[b] && tttBoard[a] === tttBoard[c]) {
            return tttBoard[a];
        }
    }
    return null;
}

// 检查棋盘是否满了
function isBoardFull() {
    return tttBoard.every(cell => cell !== null);
}

// 重新开始游戏
function resetTicTacToe() {
    initTicTacToe();
}

// 提示函数（复用common.js的逻辑，防止未加载）
function showToast(message) {
    if (window.showToast) {
        window.showToast(message);
    } else {
        alert(message);
    }
}