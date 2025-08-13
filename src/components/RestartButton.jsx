import React, { Component } from 'react';
import { connect } from 'react-redux';
import { restartGame } from '../store/reducer';

class RestartButton extends Component {
	render() {
		const { restartGame } = this.props;

		return (
			<button
				className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none mt-4"
				onClick={restartGame}
			>
				Начать заново
			</button>
		);
	}
}

const mapDispatchToProps = {
	restartGame,
};

export const ConnectedRestartButton = connect(null, mapDispatchToProps)(RestartButton);
