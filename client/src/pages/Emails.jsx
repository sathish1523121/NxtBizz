import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { PageTitle, Loading } from '../components/ui/Helpers.jsx';
import { useAuthStore } from '../store/useAuthStore.js';
import apiClient from '../services/apiClient.js';

export default function Emails() {
  const client = useQueryClient();
  const { user } = useAuthStore();
  const [result, setResult] = useState(null);
  const { data: emails, isLoading } = useQuery({ 
    queryKey: ['emails'], 
    queryFn: () => apiClient.get('/api/emails').then((r) => r.data) 
  });

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiClient.post('/api/emails/process', Object.fromEntries(new FormData(event.currentTarget)));
      setResult(response.data.email);
      client.invalidateQueries({ queryKey: ['emails'] });
      client.invalidateQueries({ queryKey: ['executions'] });
      client.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Email analyzed and orchestrated');
      event.target.reset();
    } catch {
      toast.error('Email could not be processed');
    }
  };

  const runAgents = async (emailId) => {
    try {
      await apiClient.post('/api/agents/run', { emailId });
      toast.success('Agents triggered successfully');
      client.invalidateQueries({ queryKey: ['executions'] });
      client.invalidateQueries({ queryKey: ['agents'] });
      client.invalidateQueries({ queryKey: ['emails'] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to trigger agents');
    }
  };

  const getSentimentBadge = (sentiment) => {
    if (sentiment === 'positive') return <span className="badge badge-success">Positive</span>;
    if (sentiment === 'negative') return <span className="badge badge-error">Negative</span>;
    return <span className="badge badge-info">Neutral</span>;
  };

  const getUrgencyBadge = (urgency) => {
    if (urgency === 'critical') return <span className="badge badge-error">Critical</span>;
    if (urgency === 'high') return <span className="badge badge-error" style={{ opacity: 0.8 }}>High</span>;
    if (urgency === 'medium') return <span className="badge badge-warning">Medium</span>;
    return <span className="badge badge-success">Low</span>;
  };

  return (
    <>
      <PageTitle title="Email intelligence" subtitle="Analyze incoming messages and run the operational agent plan." />
      
      <form className="panel form" onSubmit={submit}>
        <input name="sender" type="email" placeholder="Sender email" required />
        <input name="subject" placeholder="Subject" required />
        <textarea name="body" placeholder="Email body" required />
        <button className="primary">Process email</button>
      </form>
      
      {result && (
        <section className="panel">
          <h2>Analysis result</h2>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            {getSentimentBadge(result.sentiment)}
            <span className="badge badge-info">{result.intent?.replace('_', ' ')}</span>
            {getUrgencyBadge(result.urgency)}
          </div>
          <p><strong>Auto-Response:</strong> {result.autoResponse || 'None generated.'}</p>
          {result.recommendations?.length > 0 && (
            <div>
              <strong>Recommendations:</strong>
              <ul style={{ margin: '0.5rem 0', paddingLeft: '1.2rem' }}>
                {result.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}
      
      <section className="panel">
        <h2>Processed emails</h2>
        {isLoading ? (
          <Loading />
        ) : !emails?.length ? (
          <p className="empty">No emails processed yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Subject</th>
                  <th>Sentiment</th>
                  <th>Intent</th>
                  <th>Urgency</th>
                  <th>Processed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {emails.map((email) => (
                  <tr key={email._id}>
                    <td>{email.sender}</td>
                    <td>{email.subject}</td>
                    <td>{getSentimentBadge(email.sentiment)}</td>
                    <td>
                      <span className="tag-pill" style={{ margin: 0 }}>
                        {email.intent?.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{getUrgencyBadge(email.urgency)}</td>
                    <td>
                      {email.processed ? (
                        <span className="badge badge-success">Yes</span>
                      ) : (
                        <span className="badge badge-warning">No</span>
                      )}
                    </td>
                    <td>
                      {['Admin', 'Manager'].includes(user?.role) && (
                        <button className="primary btn-sm" onClick={() => runAgents(email._id)}>
                          Run Agents
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
