import { useEffect, useState } from 'react'
import Board from './components/Board'
import './App.css'
import AuthPanel from './components/AuthPanel'
import { getMe } from './api/client'


function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    async function restoreSession() {
      try {
        const profile = await getMe(token);
        setUser(profile);
      } catch (err) {
        localStorage.removeItem('token');
      }
    }

    restoreSession();
  }, []);
  function handleLogin(loggedInUser) {
    setUser(loggedInUser)
  }
  function handleLogout() {
    localStorage.removeItem('token');
    setUser(null)
  }

  return (
    <>
      <h1>Chess</h1>
      {user ? (
        <>
          <p>Logged in as {user.username}</p>
          <p><button onClick={handleLogout}>Logout</button></p></>) : (<AuthPanel onLogin={handleLogin} />)}
      <div className="home-board">
        <Board />
      </div>
    </>
  )
}

export default App
