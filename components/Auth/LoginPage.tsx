
import React, { useState } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../../types';
import { loginUser } from '../../services/authService';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await loginUser(username, password);
      onLogin(user);
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <h2 className="login-heading">Welcome Back!</h2>
        <p className="login-subheading">Login to nurture your growth.</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Username or Email"
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="e.g., student or student@example.com"
            autoComplete="username"
            className="bg-gray-800 text-white placeholder-gray-400"
          />
          <Input
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Your password"
            autoComplete="current-password"
            className="bg-gray-800 text-white placeholder-gray-400"
          />
          {error && <p className="login-error text-sm">{error}</p>}
          <Button type="submit" fullWidth color="primary" disabled={loading} className="login-button">
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
            Register here
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
