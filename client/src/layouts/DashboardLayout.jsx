import React, { useEffect } from 'react';
import { Link, Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { toast } from 'react-hot-toast';
import { 
  Bell, 
  Bot, 
  FileText, 
  LayoutDashboard, 
  LogOut, 
  Mail, 
  Menu, 
  Moon, 
  Sun,
  ReceiptText, 
  Settings, 
  Users, 
  Wrench,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore.js';
import { useUIStore } from '../store/useUIStore.js';
import apiClient from '../services/apiClient.js';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/users', label: 'Users', icon: Users, roles: ['Admin', 'Manager'] },
  { path: '/customers', label: 'Customers', icon: Users, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/emails', label: 'Email Intelligence', icon: Mail, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/crm', label: 'CRM Timeline', icon: FileText, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/meetings', label: 'Meetings', icon: Menu, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/invoices', label: 'Invoices', icon: ReceiptText, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/tickets', label: 'Tickets', icon: Wrench, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/reports', label: 'Reports', icon: FileText, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/workflows', label: 'Workflows', icon: Wrench, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/ai-control', label: 'AI Control', icon: Bot, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] },
  { path: '/settings', label: 'Settings', icon: Settings, roles: ['Admin', 'Manager', 'Employee', 'Viewer'] }
];

export default function DashboardLayout() {
  const { user, clearSession } = useAuthStore();
  const { sidebarExpanded, toggleSidebar, theme, setTheme } = useUIStore();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) return;
    const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
    const events = ['new_email', 'new_ticket', 'invoice_created', 'meeting_created', 'agent_completed', 'workflow_executed'];
    
    events.forEach((event) => {
      socket.on(event, (data) => {
        toast.success(event.replaceAll('_', ' '));
        queryClient.invalidateQueries();
      });
    });

    return () => {
      socket.close();
    };
  }, [user, queryClient]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = async () => {
    try {
      await apiClient.post('/api/auth/logout');
    } finally {
      clearSession();
      navigate('/login');
    }
  };

  const visibleNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <div className={`app-shell ${sidebarExpanded ? '' : 'sidebar-collapsed'}`}>
      <aside className={sidebarExpanded ? 'w-[245px]' : 'w-[70px]'}>
        <div className="flex items-center justify-between mb-8 px-3">
          <Link className="brand" to="/dashboard" style={{ margin: 0 }}>
            Nxt{sidebarExpanded && <span>Biz</span>}
          </Link>
          <button 
            onClick={toggleSidebar} 
            className="p-1 rounded bg-[#1e293b] border-0 text-[#cbd5e1] cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            {sidebarExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>
        <nav>
          {visibleNavItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link 
                key={path} 
                to={path}
                className={`flex items-center gap-3 p-3 rounded-lg text-sm transition-colors border-0 ${
                  isActive ? 'bg-[#2563eb] text-white' : 'text-[#94a3b8] hover:bg-[#1e293b] hover:text-white'
                }`}
              >
                <Icon size={18} />
                {sidebarExpanded && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>
        <button className="logout mt-auto border-0" onClick={handleLogout}>
          <LogOut size={18} />
          {sidebarExpanded && <span>Log out</span>}
        </button>
      </aside>
      
      <section className="workspace">
        <header className="flex items-center justify-between border-b border-[#1e293b] py-4 px-8">
          <div>
            <strong className="block text-[#e2e8f0]">{user.name || `${user.firstName} ${user.lastName}`}</strong>
            <small className="block text-[#94a3b8]">{user.role}</small>
          </div>
          <div className="header-actions flex gap-2">
            <button 
              aria-label="Toggle theme" 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded bg-[#1e293b] text-[#cbd5e1] border-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link 
              to="/notifications" 
              className="p-2 rounded bg-[#1e293b] text-[#cbd5e1] flex items-center justify-center"
            >
              <Bell size={18} />
            </Link>
          </div>
        </header>
        <main className="max-w-[1400px] mx-auto p-8">
          <Outlet />
        </main>
      </section>
    </div>
  );
}
