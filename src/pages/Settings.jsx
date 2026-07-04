import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Save, CheckCircle, Palette, Sun, Moon } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('account');
  const [successMsg, setSuccessMsg] = useState('');
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'dark');
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    confirmPassword: '',
    bio: user?.bio || '',
    location: user?.location || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    
    updateUser({
      name: formData.name,
      email: formData.email,
      bio: formData.bio,
      location: formData.location
    });
    
    // Send email notification via Web3Forms
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "32cb2eb3-e3e8-4491-8dc4-e687518f3cb3",
          subject: "Profile Settings Updated",
          from_name: "NexusJobs Accounts",
          name: formData.name,
          email: formData.email,
          message: `Hello ${formData.name},\n\nYour account settings and profile have been successfully updated.\n\nIf you did not make this change, please reset your password immediately.`
        }),
      });
    } catch (error) {
      console.error("Failed to send settings update email", error);
    }
    
    setSuccessMsg('Settings saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="settings-page container">
      <div className="settings-header animate-fade-in">
        <h1>Settings</h1>
        <p>Manage your account settings and profile details</p>
      </div>

      <div className="settings-content animate-fade-in" style={{animationDelay: '0.1s'}}>
        <div className="settings-sidebar glass-panel">
          <button 
            className={`tab-btn ${activeTab === 'account' ? 'active' : ''}`}
            onClick={() => setActiveTab('account')}
          >
            <User size={18} /> Account
          </button>
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <Shield size={18} /> Profile
          </button>
          <button 
            className={`tab-btn ${activeTab === 'appearance' ? 'active' : ''}`}
            onClick={() => setActiveTab('appearance')}
          >
            <Palette size={18} /> Appearance
          </button>
        </div>

        <div className="settings-main glass-panel">
          {successMsg && (
            <div className="success-alert">
              <CheckCircle size={18} /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSave} className="settings-form">
            {activeTab === 'account' && (
              <div className="form-section animate-fade-in">
                <h2>Account Settings</h2>
                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-wrapper">
                    <User size={18} className="input-icon" />
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="Your name"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-wrapper">
                    <Mail size={18} className="input-icon" />
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>New Password (leave blank to keep current)</label>
                  <div className="input-wrapper">
                    <Shield size={18} className="input-icon" />
                    <input 
                      type="password" 
                      name="password" 
                      value={formData.password} 
                      onChange={handleChange} 
                      placeholder="New password"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <div className="input-wrapper">
                    <Shield size={18} className="input-icon" />
                    <input 
                      type="password" 
                      name="confirmPassword" 
                      value={formData.confirmPassword} 
                      onChange={handleChange} 
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="form-section animate-fade-in">
                <h2>Profile Information</h2>
                <div className="form-group">
                  <label>Bio</label>
                  <textarea 
                    name="bio" 
                    value={formData.bio} 
                    onChange={handleChange} 
                    placeholder="Tell us a little bit about yourself..."
                    rows="4"
                    className="glass-input"
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label>Location</label>
                  <input 
                    type="text" 
                    name="location" 
                    value={formData.location} 
                    onChange={handleChange} 
                    placeholder="City, Country"
                    className="glass-input"
                  />
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="form-section animate-fade-in">
                <h2>Appearance Settings</h2>
                <div className="form-group">
                  <label>Color Theme</label>
                  <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px'}}>
                    Choose your preferred lighting for the application.
                  </p>
                  
                  <div className="theme-options flex-between" style={{gap: '16px', justifyContent: 'flex-start'}}>
                    <div 
                      className={`theme-card ${theme === 'dark' ? 'active' : ''}`}
                      onClick={() => handleThemeChange('dark')}
                      style={{
                        padding: '24px', 
                        borderRadius: 'var(--radius-md)', 
                        border: theme === 'dark' ? '2px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                        background: 'var(--bg-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '12px',
                        width: '120px'
                      }}
                    >
                      <Moon size={32} color={theme === 'dark' ? 'var(--accent-cyan)' : 'var(--text-secondary)'} />
                      <span style={{fontWeight: '500', color: theme === 'dark' ? 'var(--accent-cyan)' : 'var(--text-primary)'}}>Dark Mode</span>
                    </div>

                    <div 
                      className={`theme-card ${theme === 'light' ? 'active' : ''}`}
                      onClick={() => handleThemeChange('light')}
                      style={{
                        padding: '24px', 
                        borderRadius: 'var(--radius-md)', 
                        border: theme === 'light' ? '2px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                        background: '#f3f4f6',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '12px',
                        width: '120px'
                      }}
                    >
                      <Sun size={32} color={theme === 'light' ? '#00e075' : '#4b5563'} />
                      <span style={{fontWeight: '500', color: theme === 'light' ? '#111827' : '#4b5563'}}>Light Mode</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary flex-center">
                <Save size={18} style={{marginRight: '8px'}} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
