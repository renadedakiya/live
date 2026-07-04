import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Briefcase, Settings, FileText, Activity } from 'lucide-react';
import JobCard from '../components/JobCard';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const jobs = await api.getJobs();
        if (user.role === 'seeker') {
          // Mock applied jobs: Just picking random jobs for demo purposes
          setData([jobs[0], jobs[2]]);
        } else {
          // Mock employer jobs:
          setData(jobs);
        }
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [user]);

  return (
    <div className="dashboard-page container">
      <div className="dashboard-header animate-fade-in">
        <div className="user-greeting">
          <h1>Welcome, <span className="text-gradient">{user.name}</span></h1>
          <p>{user.role === 'employer' ? 'Employer Portal' : 'Job Seeker Portal'}</p>
        </div>
      </div>

      <div className="dashboard-stats animate-fade-in" style={{animationDelay: '0.1s'}}>
        <div className="stat-card glass-panel">
          <div className="stat-icon flex-center">
            <Briefcase size={24} />
          </div>
          <div className="stat-info">
            <h3>{user.role === 'employer' ? 'Active Jobs' : 'Applications'}</h3>
            <p className="stat-value">{data.length}</p>
          </div>
        </div>
        
        <div className="stat-card glass-panel">
          <div className="stat-icon flex-center" style={{color: 'var(--accent-purple)'}}>
            <Activity size={24} />
          </div>
          <div className="stat-info">
            <h3>{user.role === 'employer' ? 'Total Views' : 'Profile Views'}</h3>
            <p className="stat-value">1,204</p>
          </div>
        </div>
        
        <div className="stat-card glass-panel">
          <div className="stat-icon flex-center" style={{color: '#2ed573'}}>
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h3>{user.role === 'employer' ? 'Applicants' : 'Interviews'}</h3>
            <p className="stat-value">{user.role === 'employer' ? '48' : '2'}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="dashboard-main glass-panel">
          <div className="section-header flex-between">
            <h2>{user.role === 'employer' ? 'Your Posted Jobs' : 'Recent Applications'}</h2>
            {user.role === 'employer' && (
              <button className="btn-primary">Post New Job</button>
            )}
          </div>
          
          {loading ? (
            <div className="loading-state">Loading data...</div>
          ) : (
            <div className="dashboard-list">
              {data.map(job => (
                <div key={job.id} className="list-item">
                  <div className="list-item-info">
                    <h4>{job.title}</h4>
                    <p>{job.company} • {job.location}</p>
                  </div>
                  <div className="list-item-status">
                    <span className="status-badge">
                      {user.role === 'employer' ? 'Active' : 'Under Review'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-sidebar glass-panel">
          <h2>Quick Actions</h2>
          <div className="action-list">
            <button className="action-btn" onClick={() => navigate('/settings')}>
              <Settings size={18} /> Account Settings
            </button>
            <button className="action-btn" onClick={() => navigate('/settings')}>
              <FileText size={18} /> Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
