export const initialState = {
	currentPlayer: 'X',
	isGameEnded: false,
	isDraw: false,
	field: Array(9).fill(null),
	status: 'Ходит: X',
};

export const SET_CURRENT_PLAYER = 'SET_CURRENT_PLAYER';
export const SET_FIELD = 'SET_FIELD';
export const SET_GAME_ENDED = 'SET_GAME_ENDED';
export const SET_DRAW = 'SET_DRAW';
export const RESTART_GAME = 'RESTART_GAME';

export const setCurrentPlayer = (player) => ({
	type: SET_CURRENT_PLAYER,
	payload: player,
});

export const setField = (field) => ({
	type: SET_FIELD,
	payload: field,
});

export const setGameEnded = (ended) => ({
	type: SET_GAME_ENDED,
	payload: ended,
});

export const setDraw = (draw) => ({
	type: SET_DRAW,
	payload: draw,
});

export const restartGame = () => ({ type: RESTART_GAME });

export const gameReducer = (state = initialState, action) => {
	switch (action.type) {
		case SET_CURRENT_PLAYER: {
			const newPlayer = action.payload;
			return {
				...state,
				currentPlayer: newPlayer,
				status: `Ходит: ${newPlayer}`,
			};
		}
		case SET_FIELD: {
			const newField = action.payload;
			const WIN_PATTERNS = [
				[0, 1, 2],
				[3, 4, 5],
				[6, 7, 8],
				[0, 3, 6],
				[1, 4, 7],
				[2, 5, 8],
				[0, 4, 8],
				[2, 4, 6],
			];

			const checkWinner = (board) => {
				for (const pattern of WIN_PATTERNS) {
					const [a, b, c] = pattern;
					if (board[a] && board[a] === board[b] && board[a] === board[c]) {
						return board[a];
					}
				}
				return null;
			};

			const checkDraw = (board) => {
				return board.every((cell) => cell !== null);
			};

			const winner = checkWinner(newField);
			const isDraw = checkDraw(newField);

			let newState = { ...state, field: newField };

			if (isDraw) {
				newState = {
					...newState,
					status: 'Ничья!',
					isDraw: true,
					isGameEnded: true,
				};
			} else if (winner) {
				newState = {
					...newState,
					status: `Победил: ${winner}`,
					isGameEnded: true,
				};
			} else {
				const nextPlayer = state.currentPlayer === 'X' ? '0' : 'X';
				newState = {
					...newState,
					status: `Ходит: ${nextPlayer}`,
					currentPlayer: nextPlayer,
				};
			}
			return newState;
		}
		case SET_GAME_ENDED: {
			const isGameEnded = action.payload;
			return { ...state, isGameEnded: isGameEnded };
		}
		case SET_DRAW: {
			const isDraw = action.payload;
			return { ...state, isDraw: isDraw };
		}
		case RESTART_GAME: {
			return { ...initialState };
		}
		default:
			return state;
	}
};
