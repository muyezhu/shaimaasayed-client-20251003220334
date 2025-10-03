import { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [backendMessage, setBackendMessage] = useState('');
  const [error, setError] = useState('');

  const fetchMessageFromBackend = async () => {
    setBackendMessage('');
    setError('');

    const endpoints = ['/api/message', '/api'];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint);

        if (!response.ok) {
          continue;
        }

        const contentType = response.headers.get('content-type') || '';

        if (contentType.includes('application/json')) {
          const data = await response.json();

          if (data) {
            const message =
              typeof data.message === 'string'
                ? data.message
                : JSON.stringify(data);
            setBackendMessage(message);
            return;
          }
        } else {
          const text = await response.text();

          if (text) {
            setBackendMessage(text);
            return;
          }
        }
      } catch (err) {
        // Continue trying remaining endpoints
      }
    }

    setError('Unable to fetch message from the backend.');
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Press the button to load a message from the backend.</p>
        <button type="button" className="App-link" onClick={fetchMessageFromBackend}>
          Show Backend Message
        </button>
        {backendMessage && <p>{backendMessage}</p>}
        {error && <p role="alert">{error}</p>}
      </header>
    </div>
  );
}

export default App;
