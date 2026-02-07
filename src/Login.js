import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLoginSuccess }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');

  const submit = async () => {
    try {
      const res = await axios.post('http://localhost:8080/users/login', { username: u, password: p });
      onLoginSuccess(res.data.token, res.data.user_id);
    } catch (e) {
      window.alert("Invalid username/password");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Shopping Login</h1>
      <input placeholder="Username" onChange={e => setU(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" onChange={e => setP(e.target.value)} /><br/><br/>
      <button onClick={submit}>Login</button>
    </div>
  );
}

export default Login;