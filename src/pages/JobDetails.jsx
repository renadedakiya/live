import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Building, ArrowLeft, CheckCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await api.getJobById(id);
        setJob(data);
      } catch (error) {
        console.error("Failed to fetch job", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      // Prompt logic could go here, but for now we'll just alert
      alert("Please log in as a Job-seeker to apply.");
      return;
    }
    if (user.role !== 'seeker') {
      alert("Only Job-seekers can apply to jobs.");
      return;
    }

    setApplying(true);
    try {
      await api.applyToJob(job, user);
      setApplied(true);
    } catch (error) {
      console.error("Failed to apply", error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="container flex-center" style={{minHeight: '60vh'}}>Loading...</div>;
  if (!job) return <div className="container flex-center" style={{minHeight: '60vh'}}>Job not found.</div>;

  return (
    <div className="job-details-page container">
      <Link to="/jobs" className="back-link">
        <ArrowLeft size={16} /> Back to Jobs
      </Link>

      <div className="job-header glass-panel animate-fade-in">
        <div className="header-top flex-between">
          <div className="company-info flex-center">
            <div className="company-logo-lg flex-center">
              <Building size={32} />
            </div>
            <div>
              <h1 className="job-title-large">{job.title}</h1>
              <p className="job-company-large">{job.company}</p>
            </div>
          </div>
          
          <div className="action-area">
            {applied ? (
              <button className="btn-success flex-center" disabled>
                <CheckCircle size={18} style={{marginRight: '8px'}} /> Applied
              </button>
            ) : (
              <button 
                className="btn-primary" 
                onClick={handleApply}
                disabled={applying}
              >
                {applying ? 'Applying...' : 'Apply Now'}
              </button>
            )}
          </div>
        </div>

        <div className="job-meta-row">
          <div className="meta-item">
            <MapPin size={18} /> {job.location}
          </div>
          <div className="meta-item">
            <DollarSign size={18} /> {job.salary}
          </div>
          <div className="meta-item">
            <Clock size={18} /> {job.type}
          </div>
        </div>
      </div>

      <div className="job-content animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="content-section glass-panel">
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </div>

        <div className="content-section glass-panel">
          <h2>Requirements</h2>
          <ul className="requirements-list">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
