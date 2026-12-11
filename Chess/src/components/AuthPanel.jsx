import React, { useState, useEffect } from 'react'
import { loginUser, registerUser } from '../api/client';
const AuthPanel = ({ onLogin }) => {
    const [mode, setMode] = useState('login')
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setBusy(true);
        try {
            if (mode === 'login') {
                const data = await loginUser(email, password);
                localStorage.setItem('token', data.token);
                onLogin(data.user);
            } else {
                await registerUser(username, email, password);
                setMode('login');
            }

        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setBusy(false);
        }

    }

    return (
        <div>
            <form onSubmit={handleSubmit}>

                {mode === 'register' && <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder='Username' />}

                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
                <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' />
                <button type='submit' disabled={busy}>
                    {busy ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Register'}
                </button>
                <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                    {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
                </button>
                {error && <p className='error'>{error}</p>}
            </form>
        </div>
    )
}

export default AuthPanel