import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import styles from './Landing.module.css';
import { API_URL } from '../../api';

function Landing() {
  const navigate = useNavigate();
  const { login, error, isAuthenticated } = useAuth();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [registering, setRegistering] = useState(false);
  const [registerError, setRegisterError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (registering) {
      try {
        const response = await fetch(`${API_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, password }),
        });
        if (!response.ok) {
          setRegisterError((await response.json()).message);
          return;
        }
      } catch {
        setRegisterError('Could not connect to server');
        return;
      }
    }
    const success = await login(name, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.leftColumn}>
        <h1 className={styles.title}>
          <span className={styles.logoAccent}>Solid</span>Habit.
          <br />
          Discipline is your currency.
        </h1>
        <p className={styles.description}>
          Prove your daily progress to your friends, earn internal currency, and
          unlock their hidden posts, curated playlists, and anonymous secrets.
          Stop faking your routines.
        </p>
      </div>

      <div className={styles.rightColumn}>
        <Card className={styles.loginCard}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label}>Name</label>
            <input
              className={styles.input}
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label className={styles.label}>Password</label>
            <input
              className={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {(registering ? registerError : error) && <p className={styles.errorMessage}>{registering ? registerError : error}</p>}

            <Button type="submit" className={styles.submitBtn}>
              {registering ? 'Create Account' : 'Sign In'}
            </Button>
            <button type="button" onClick={() => { setRegistering(!registering); setRegisterError(''); }}>
              {registering ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Landing;
