import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';
import apiClient from '../services/apiClient.js';

export default function Register() {
  const setSession = useAuthStore((s) => s.setSession);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    const form = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const { data } = await apiClient.post('/api/auth/register', form);
      setSession(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register workspace');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <span className="eyebrow">NxtBiz</span>
      <h1>Create your workspace</h1>
      <input name="companyName" placeholder="Company name" required minLength="2" />
      <input name="firstName" placeholder="First name" required minLength="1" />
      <input name="lastName" placeholder="Last name" required minLength="1" />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required minLength="8" />
      {error && <p className="error">{error}</p>}
      <button className="primary" disabled={loading}>
        {loading ? 'Creating...' : 'Register'}
      </button>
      <p>
        <Link to="/login">Already have an account? Log in</Link>
      </p>
    </form>
  );
}
