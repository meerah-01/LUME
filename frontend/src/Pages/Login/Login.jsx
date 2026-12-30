import './Login.css'
import API_URL from '../../config/api'
import {Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

export function Login ({ active, setActive }) {

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();

  setError('');

  if (!email || !password) {
    setError('Please fill in all fields');
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message);
      return;
    }

    navigate('/home');

  } catch (error) {
    console.error('Login error:', error);
    setError('Unable to connect to the server. Please try again.');

  } finally {
    setLoading(false);
  }
};

  const showPassword = () => {
    if(active) {
       setActive(false)
    } else {
     setActive(true)
    }
  }
  return (
    <>
      <div className='loginContainer'>
        <div className='mainForm'>
            <h2>Welcome Back</h2>
            <p>We're glad to have you here. Login to continue.</p>
            <p className='loginError'>{error}</p>
            <form onSubmit={handleLogin}>
              <div className='loginForm'>
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className='loginForm'>
                <div className='loginPasswordLabel'>
                  <label htmlFor="password">Password:</label>
                  <button type="button" onClick={showPassword}>{active ? <FontAwesomeIcon icon="fa-solid fa-eye"/> : <FontAwesomeIcon icon="fa-solid fa-eye-slash"/>}
                  </button>
                </div>
                <input
                  type={active ? "password" : "text"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" disabled={loading} className='loginBtn'>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className='createAccount'>
              Don't have an account?
              <Link to="/"> Sign up</Link>
            </p>

        </div>
      </div>
    </>
  )
}