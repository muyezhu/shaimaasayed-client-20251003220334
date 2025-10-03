import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  const fetchMessage = () => {
    // This is where you would typically make an API call to your backend.
    // For now, we'll just simulate it with a timeout.
    setTimeout(() => {
      setMessage("Hello from Express backend!");
    }, 500);
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <button onClick={fetchMessage}>Show Message</button>
        {message && <p>{message}</p>}
      </header>
    </div>
  );
}

export default App;
