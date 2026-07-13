import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { PageTitle, Loading, Records } from '../components/ui/Helpers.jsx';
import apiClient from '../services/apiClient.js';

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => apiClient.get('/api/dashboard').then((r) => r.data)
  });

  if (isLoading) return <Loading />;
  const metrics = data?.metrics || {};

  return (
    <>
      <PageTitle title="Executive dashboard" subtitle="A live view of operational health and execution." />
      <div className="metric-grid">
        {Object.entries(metrics).map(([key, value]) => (
          <article className="metric" key={key}>
            <small>{key.replace(/([A-Z])/g, ' $1')}</small>
            <strong>{typeof value === 'number' ? value.toLocaleString() : value}</strong>
          </article>
        ))}
        <article className="metric">
          <small>Business health</small>
          <strong>{data?.health?.score || 0}%</strong>
        </article>
      </div>
      <section className="panel">
        <h2>Recent CRM activity</h2>
        <Records records={data?.activity} />
      </section>
    </>
  );
}
