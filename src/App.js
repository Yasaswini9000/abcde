import React, { useState } from 'react';
import Login from './Login';
import ItemList from './ItemList';

function App() {
  // localStorage nundi token check chesthunnam
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  const handleLoginSuccess = (newToken, uid) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('userId', uid);
    setToken(newToken);
    setUserId(uid);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUserId(null);
  };

  return (
    <div className="App">
      {!token ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <ItemList token={token} userId={userId} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;