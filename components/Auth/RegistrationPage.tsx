
import React, { useState } from 'react';
import styles from './RegistrationPage.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../../types';
import { registerUser } from '../../services/authService';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import Card from '../common/Card';

interface RegistrationPageProps {
  onRegister: (user: User) => void;
}

const RegistrationPage: React.FC<RegistrationPageProps> = ({ onRegister }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    setError('');
    setLoading(true);
    try {
      const user = await registerUser(username, email, password, role);
      onRegister(user);
      navigate('/'); // App.tsx will handle redirection based on role
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.registrationContainer}>
      <Card className={styles.registrationCard}>
        <h2 className={styles.registrationHeading}>Join EduBloom</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Username"
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Choose a username"
          />
          <Input
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />
          <Input
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Create a password"
          />
          <Input
            label="Confirm Password"
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Confirm your password"
          />
          <Select
            label="Register as:" // Changed label here
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as 'student' | 'teacher')}
            options={[
              { value: 'student', label: 'Student' },
              { value: 'teacher', label: 'Teacher' },
            ]}
          />
          {error && <p className={`${styles.registrationError} text-sm`}>{error}</p>}
          <Button type="submit" fullWidth color="secondary" disabled={loading} className={styles.registrationButton}>
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </form>
        <p className={styles.registrationFooter}>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-sky-600 hover:text-sky-500">
            Login here
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default RegistrationPage;
