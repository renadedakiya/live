import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { api } from '../services/api';
import JobCard from '../components/JobCard';
import './JobsList.css';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const JobsList = () => {
  const query = useQuery();
  const initialSearch = query.get('search') || '';
  
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [filterType, setFilterType] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const results = await api.getJobs(searchTerm, filterType);
      setJobs(results);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filterType]); // Refetch on filter change

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="jobs-list-page container">
      <div className="page-header animate-fade-in">
        <h1>Explore <span className="text-gradient">Opportunities</span></h1>
        <p>Find the role that matches your ambition and skills.</p>
      </div>

      <div className="search-filter-section glass-panel animate-fade-in">
        <form onSubmit={handleSearch} className="search-form">
          <div className="input-group">
            <Search size={20} className="icon" />
            <input 
              type="text" 
              placeholder="Search by job title or company..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn-primary">Find Jobs</button>
        </form>
        
        <div className="filter-pills">
          <Filter size={18} className="icon" style={{color: 'var(--text-secondary)'}} />
          <button 
            type="button" 
            className={`filter-pill ${filterType === '' ? 'active' : ''}`}
            onClick={() => setFilterType('')}
          >
            All Types
          </button>
          <button 
            type="button" 
            className={`filter-pill ${filterType === 'Full-time' ? 'active' : ''}`}
            onClick={() => setFilterType('Full-time')}
          >
            Full-time
          </button>
          <button 
            type="button" 
            className={`filter-pill ${filterType === 'Part-time' ? 'active' : ''}`}
            onClick={() => setFilterType('Part-time')}
          >
            Part-time
          </button>
          <button 
            type="button" 
            className={`filter-pill ${filterType === 'Contract' ? 'active' : ''}`}
            onClick={() => setFilterType('Contract')}
          >
            Contract
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading premium jobs...</div>
      ) : (
        <>
          <p className="results-count">{jobs.length} jobs found</p>
          <div className="jobs-grid">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          {jobs.length === 0 && (
            <div className="no-results flex-center glass-panel">
              <h3>No jobs found matching your criteria.</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobsList;
