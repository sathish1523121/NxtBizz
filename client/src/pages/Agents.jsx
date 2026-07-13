import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { PageTitle, Loading } from '../components/ui/Helpers.jsx';
import { useAuthStore } from '../store/useAuthStore.js';
import apiClient from '../services/apiClient.js';

export default function Agents() {
  const client = useQueryClient();
  const { user } = useAuthStore();
  const { data: agents, isLoading: loadingAgents } = useQuery({ 
    queryKey: ['agents'], 
    queryFn: () => apiClient.get('/api/agents').then((r) => r.data) 
  });
  const { data: executions, isLoading: loadingExecutions } = useQuery({ 
    queryKey: ['executions'], 
    queryFn: () => apiClient.get('/api/agents/executions').then((r) => r.data) 
  });
  const { data: emails } = useQuery({ 
    queryKey: ['emails'], 
    queryFn: () => apiClient.get('/api/emails').then((r) => r.data) 
  });

  const [expandedExecutionId, setExpandedExecutionId] = useState(null);
  const [selectedEmailId, setSelectedEmailId] = useState('');
  const [triggering, setTriggering] = useState(false);

  const handleManualRun = async (e) => {
    e.preventDefault();
    if (!selectedEmailId) return;
    setTriggering(true);
    try {
      await apiClient.post('/api/agents/run', { emailId: selectedEmailId });
      toast.success('Agents orchestration completed successfully');
      client.invalidateQueries({ queryKey: ['executions'] });
      client.invalidateQueries({ queryKey: ['agents'] });
      client.invalidateQueries({ queryKey: ['emails'] });
      setSelectedEmailId('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Orchestration failed');
    } finally {
      setTriggering(false);
    }
  };

  const getAgentStatusBadge = (status) => {
    if (status === 'idle') return <span className="badge badge-success">Idle</span>;
    if (status === 'running') return <span className="badge badge-warning">Running</span>;
    return <span className="badge badge-error">{status}</span>;
  };

  const getExecutionStatusBadge = (status) => {
    if (status === 'completed' || status === 'success') return <span className="badge badge-success">Completed</span>;
    if (status === 'running') return <span className="badge badge-warning">Running</span>;
    return <span className="badge badge-error">{status || 'Failed'}</span>;
  };

  return (
    <>
      <PageTitle title="AI Control Center" subtitle="Monitor documented operational agents and execution history." />
      
      {['Admin', 'Manager'].includes(user?.role) && (
        <section className="panel">
          <h2>Manual Execution</h2>
          <form onSubmit={handleManualRun} className="run-agents-form">
            <select value={selectedEmailId} onChange={(e) => setSelectedEmailId(e.target.value)} required>
              <option value="">Select an email to process...</option>
              {emails?.map(email => (
                <option key={email._id} value={email._id}>
                  {email.sender} - {email.subject} ({email.processed ? 'Processed' : 'Unprocessed'})
                </option>
              ))}
            </select>
            <button type="submit" className="primary" disabled={triggering || !selectedEmailId}>
              {triggering ? 'Running Agents...' : 'Run Agents'}
            </button>
          </form>
        </section>
      )}

      <section className="panel">
        <h2>Agents</h2>
        {loadingAgents ? (
          <Loading />
        ) : !agents?.length ? (
          <p className="empty">No agents registered.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Agent ID</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Capabilities</th>
                  <th>Last Execution</th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent) => (
                  <tr key={agent._id}>
                    <td><code>{agent.agentId}</code></td>
                    <td><strong>{agent.name}</strong></td>
                    <td>{getAgentStatusBadge(agent.status)}</td>
                    <td>
                      <div className="tag-container">
                        {agent.capabilities?.map((cap, i) => (
                          <span key={i} className="tag-pill">{cap}</span>
                        ))}
                      </div>
                    </td>
                    <td>{agent.lastExecution ? new Date(agent.lastExecution).toLocaleString() : 'Never'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel">
        <h2>Execution History</h2>
        {loadingExecutions ? (
          <Loading />
        ) : !executions?.length ? (
          <p className="empty">No executions recorded yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Event ID</th>
                  <th>Status</th>
                  <th>Time Info</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {executions.map((exec) => {
                  const isExpanded = expandedExecutionId === exec._id;
                  return (
                    <React.Fragment key={exec._id}>
                      <tr>
                        <td><strong>{exec.agentId?.replaceAll('-', ' ')}</strong></td>
                        <td><small>{exec.eventId}</small></td>
                        <td>{getExecutionStatusBadge(exec.status)}</td>
                        <td>
                          <small>
                            Start: {new Date(exec.startedAt).toLocaleString()}<br/>
                            {exec.finishedAt && `End: ${new Date(exec.finishedAt).toLocaleString()}`}
                          </small>
                        </td>
                        <td>
                          <button className="btn-secondary btn-sm" onClick={() => setExpandedExecutionId(isExpanded ? null : exec._id)}>
                            {isExpanded ? 'Hide Details' : 'View Details'}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr>
                          <td colSpan="5">
                            <div className="execution-row-details">
                              <div className="details-grid">
                                <div className="details-section">
                                  <h4>Input Payload</h4>
                                  <pre className="logs-pre">{JSON.stringify(exec.input, null, 2)}</pre>
                                </div>
                                <div className="details-section">
                                  <h4>Output Response</h4>
                                  <pre className="logs-pre">{JSON.stringify(exec.output, null, 2)}</pre>
                                </div>
                              </div>
                              {exec.error && (
                                <div className="details-section" style={{ marginTop: '0.5rem' }}>
                                  <h4 style={{ color: '#fca5a5' }}>Error Description</h4>
                                  <p className="error" style={{ margin: '0.25rem 0' }}>{exec.error}</p>
                                </div>
                              )}
                              <div className="details-section" style={{ marginTop: '0.5rem' }}>
                                <h4>Execution Logs</h4>
                                <div className="logs-pre">
                                  {exec.logs?.map((log, index) => (
                                    <div key={index}>[{index + 1}] {log}</div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
