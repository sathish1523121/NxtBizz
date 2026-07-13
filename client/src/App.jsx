import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Emails from './pages/Emails.jsx';
import Agents from './pages/Agents.jsx';
import Landing from './pages/Landing.jsx';
import { ResourcePage } from './components/ui/Helpers.jsx';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from './services/apiClient.js';
import { toast } from 'react-hot-toast';

function Reports() {
  const client = useQueryClient();
  const generate = async () => {
    try {
      await apiClient.post('/api/reports/generate', {
        title: 'Weekly NxtBiz Operations Report',
        type: 'weekly',
        summary: 'Weekly operational summary',
        metrics: { status: 'ready' },
        recommendations: ['Review critical tickets']
      });
      client.invalidateQueries({ queryKey: ['reports'] });
      toast.success('Report PDF generated');
    } catch {
      toast.error('Could not generate report');
    }
  };
  return <ResourcePage title="Reports" endpoint="reports" createLabel="Generate report" onCreate={generate} />;
}

function SettingsPage() {
  const { data } = useQuery({
    queryKey: ['memory', ''],
    queryFn: () => apiClient.get('/api/memory/search?q=').then((r) => r.data)
  });
  return (
    <>
      <ResourcePage title="Runtime settings" endpoint="settings" />
      <section className="panel" style={{ marginTop: '2rem' }}>
        <h2>Memory search</h2>
        <ResourcePage title="Memory" endpoint="memory/search" />
      </section>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* Public Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={
          <ResourcePage 
            title="User management" 
            endpoint="users" 
            createLabel="Create user" 
            fields={[['name'], ['email', 'email'], ['password', 'password'], ['role']]} 
          />
        } />
        <Route path="/customers" element={
          <ResourcePage 
            title="Customers" 
            endpoint="customers" 
            createLabel="Add customer" 
            fields={[['name'], ['email', 'email'], ['company']]} 
          />
        } />
        <Route path="/customers/:id" element={<ResourcePage title="Customer 360" endpoint="customers" />} />
        <Route path="/emails" element={<Emails />} />
        <Route path="/crm" element={<ResourcePage title="CRM Timeline" endpoint="crm" />} />
        <Route path="/meetings" element={
          <ResourcePage 
            title="Meetings" 
            endpoint="meetings" 
            createLabel="Schedule meeting" 
            fields={[['title'], ['startTime', 'datetime-local']]} 
          />
        } />
        <Route path="/invoices" element={
          <ResourcePage 
            title="Invoices" 
            endpoint="invoices" 
            createLabel="Create invoice" 
            fields={[['amount', 'number'], ['dueDate', 'date']]} 
          />
        } />
        <Route path="/tickets" element={
          <ResourcePage 
            title="Tickets" 
            endpoint="tickets" 
            createLabel="Create ticket" 
            fields={[['issue'], ['priority']]} 
          />
        } />
        <Route path="/reports" element={<Reports />} />
        <Route path="/workflows" element={
          <ResourcePage 
            title="Workflows" 
            endpoint="workflows" 
            createLabel="Create workflow" 
            fields={[['name'], ['trigger'], ['condition'], ['action']]} 
          />
        } />
        <Route path="/ai-control" element={<Agents />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/notifications" element={<ResourcePage title="Notifications" endpoint="notifications" />} />
      </Route>
    </Routes>
  );
}
