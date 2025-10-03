import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [backendMessage, setBackendMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchBackendMessage = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBackendMessage('Hello from Express backend!');
    } catch (error) {
      setBackendMessage('Error fetching message from backend');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        
        <div style={{ margin: '20px 0' }}>
          <button 
            onClick={fetchBackendMessage}
            disabled={isLoading}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#61dafb',
              color: '#282c34',
              border: 'none',
              borderRadius: '5px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1
            }}
          >
            {isLoading ? 'Loading...' : 'Get Backend Message'}
          </button>
        </div>

        {backendMessage && (
          <div style={{
            margin: '20px 0',
            padding: '15px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>
              {backendMessage}
            </p>
          </div>
        )}

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
