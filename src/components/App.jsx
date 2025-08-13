import React, { Component } from 'react';
import { ConnectedField as Field } from './Field';
import { ConnectedInformation as Information } from './Information';
import { ConnectedRestartButton as RestartButton } from './RestartButton';
import { Provider } from 'react-redux';
import { store } from '../store/store';

export class App extends Component {
	render() {
		return (
			<Provider store={store}>
				<div className="flex flex-col items-center justify-center h-screen bg-gray-100">
					<h1 className="text-3xl font-bold mb-4">Крестики-Нолики</h1>
					<Information />
					<Field />
					<RestartButton />
				</div>
			</Provider>
		);
	}
}
