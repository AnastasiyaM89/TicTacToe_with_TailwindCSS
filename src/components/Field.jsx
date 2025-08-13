import React, { Component } from 'react';
import { connect } from 'react-redux';
import { setField } from '../store/reducer';

class Field extends Component {
	handleCellClick = (index) => {
		const { isGameEnded, field, currentPlayer, setField } = this.props;

		if (isGameEnded || field[index]) {
			return;
		}

		const newField = [...field];
		newField[index] = currentPlayer;
		setField(newField);
	};

	render() {
		const { field, isGameEnded } = this.props;

		return (
			<div className="grid grid-cols-3 gap-1 w-[244px]">
				{field.map((cell, index) => (
					<button
						key={index}
						className={`bg-gray-200 hover:bg-gray-300 text-4xl font-bold rounded focus:outline-none w-[80px] h-[80px] flex items-center justify-center font-mono box-border ${
							cell ? 'cursor-not-allowed' : 'cursor-pointer'
						}`}
						onClick={() => this.handleCellClick(index)}
						disabled={isGameEnded || cell}
					>
						{cell}
					</button>
				))}
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	field: state.field,
	currentPlayer: state.currentPlayer,
	isGameEnded: state.isGameEnded,
});

const mapDispatchToProps = {
	setField,
};

export const ConnectedField = connect(mapStateToProps, mapDispatchToProps)(Field);
