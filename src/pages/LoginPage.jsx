import React, { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';

const LoginPage = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const dummyCredentials = {
    username: 'teacher',
    password: 'password123',
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      form.username === dummyCredentials.username &&
      form.password === dummyCredentials.password
    ) {
      onLogin(form.username);
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: '5rem auto',
        padding: '2rem',
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        boxSizing: 'border-box',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        Teacher Login
      </h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && (
          <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>
        )}
        <Button type="submit" style={{ width: '100%' }}>
          Login
        </Button>
      </form>
      <div
        style={{
          marginTop: '1.5rem',
          fontSize: '0.9rem',
          color: '#555',
          backgroundColor: '#e9ecef',
          padding: '1rem',
          borderRadius: '6px',
          userSelect: 'none',
        }}
      >
        <strong>Dummy Credentials:</strong>
        <br />
        Username: <code>teacher</code>
        <br />
        Password: <code>password123</code>
      </div>
    </div>
  );
};

export default LoginPage;