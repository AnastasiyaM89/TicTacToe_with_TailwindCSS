import React, { Component } from 'react';
import { connect } from 'react-redux';

class Information extends Component {
	render() {
		const { status, isGameEnded } = this.props;

		return (
			<div className="text-2xl font-bold mb-4">{isGameEnded ? status : status}</div>
		);
	}
}

const mapStateToProps = (state) => ({
	status: state.status,
	isGameEnded: state.isGameEnded,
});

export const ConnectedInformation = connect(mapStateToProps)(Information);
