import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './components/App';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ConnectedField } from './components/Field';
import { ConnectedInformation } from './components/Information';
import { ConnectedRestartButton } from './components/RestartButton';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
		,
	</React.StrictMode>,
);
