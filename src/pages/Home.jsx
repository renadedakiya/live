import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import JobCard from '../components/JobCard';
import './Home.css';

const Home = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const jobs = await api.getJobs();
        setFeaturedJobs(jobs.slice(0, 3)); // Only show top 3
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero container flex-center">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Find Your Dream Job in the <span className="text-gradient">Tech Future</span>
          </h1>
          <p className="hero-subtitle">
            Connect with top companies and unlock your career potential. 
            The premium platform for developers, designers, and managers.
          </p>
          
          <div className="search-bar glass-panel">
            <Search className="search-icon" size={24} />
            <input 
              type="text" 
              placeholder="Job title, keywords, or company" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <Link to={`/jobs?search=${search}`} className="btn-primary flex-center">
              Search Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-jobs container">
        <div className="section-header flex-between">
          <h2>Featured Opportunities</h2>
          <Link to="/jobs" className="view-all text-gradient flex-center">
            View All <ArrowRight size={16} style={{marginLeft: '4px'}} />
          </Link>
        </div>
        
        {loading ? (
          <div className="loading-state">Loading premium jobs...</div>
        ) : (
          <div className="jobs-grid">
            {featuredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
