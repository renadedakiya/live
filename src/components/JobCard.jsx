import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Building, Heart } from 'lucide-react';
import './JobCard.css';

const JobCard = ({ job }) => {
  const [isSaved, setIsSaved] = React.useState(() => {
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || {};
    return !!savedJobs[job.id];
  });

  const toggleSave = (e) => {
    e.preventDefault(); // Prevent navigating to job details if wrapped in Link
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);
    
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || {};
    if (newSavedState) {
      savedJobs[job.id] = true;
    } else {
      delete savedJobs[job.id];
    }
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  };

  return (
    <div className="job-card glass-panel animate-fade-in">
      <div className="job-card-header">
        <div className="company-logo flex-center">
          <Building size={24} />
        </div>
        <div className="job-meta">
          <button 
            className={`save-btn ${isSaved ? 'saved' : ''}`} 
            onClick={toggleSave}
            title="Save Job"
          >
            <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
          <span className="job-type">{job.type}</span>
          <span className="job-date">Posted {job.postedAt}</span>
        </div>
      </div>
      
      <div className="job-card-body">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company">{job.company}</p>
        
        <div className="job-details">
          <div className="detail-item">
            <MapPin size={16} />
            <span>{job.location}</span>
          </div>
          <div className="detail-item">
            <DollarSign size={16} />
            <span>{job.salary}</span>
          </div>
          <div className="detail-item">
            <Clock size={16} />
            <span>{job.type}</span>
          </div>
        </div>
      </div>
      
      <div className="job-card-footer">
        <Link to={`/jobs/${job.id}`} className="btn-primary w-100 text-center">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
