import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import apiClient from '../../services/apiClient.js';

export function PageTitle({ title, subtitle, action }) {
  return (
    <div className="page-title">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Loading() {
  return <div className="panel">Loading NxtBiz data…</div>;
}

export function Records({ records }) {
  if (!records?.length) return <p className="empty">No records yet.</p>;
  return (
    <div className="records">
      {records.map((record) => (
        <div key={record._id}>
          <strong>{record.title || record.name || record.subject || record.issue || 'NxtBiz record'}</strong>
          <small>{record.status || record.type || record.email || new Date(record.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}

export function ResourcePage({ title, endpoint, createLabel, fields = [], onCreate }) {
  const client = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: [endpoint],
    queryFn: () => apiClient.get(`/api/${endpoint}`).then((r) => r.data)
  });
  const [open, setOpen] = React.useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await apiClient.post(`/api/${endpoint}`, values);
      toast.success(`${title} created`);
      client.invalidateQueries({ queryKey: [endpoint] });
      setOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save');
    }
  };

  return (
    <>
      <PageTitle 
        title={title} 
        action={createLabel && <button className="primary" onClick={() => onCreate ? onCreate() : setOpen(true)}>{createLabel}</button>}
      />
      {open && (
        <form className="panel form" onSubmit={submit}>
          {fields.map(([name, type = 'text']) => (
            <input 
              key={name} 
              name={name} 
              type={type} 
              placeholder={name.replace(/([A-Z])/g, ' $1')} 
              required={['name', 'title', 'issue', 'amount'].includes(name)}
            />
          ))}
          <button className="primary">Save</button>
        </form>
      )}
      <section className="panel">
        {isLoading ? <Loading /> : <Records records={data} />}
      </section>
    </>
  );
}
