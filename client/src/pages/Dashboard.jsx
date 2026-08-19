import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMetrics } from '../services/api';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalPosts: 0,
    totalIssues: 0,
    totalEvents: 0,
    totalRecommendations: 0,
    communityContributions: 0
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const { data } = await getMetrics();
        setMetrics(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <div>
      <div className="hero-section" style={{ marginBottom: '3rem' }}>
        <span className="eyebrow">A simpler way to connect locally</span>
        <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>Welcome to LocalConnect</h1>
        <p className="card-description" style={{ fontSize: '1.2rem' }}>
          Share what matters, solve neighborhood problems, and make it easier for nearby residents to participate.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Community activity</h2>
            <p className="card-description">A quick view of the ways neighbors are contributing.</p>
          </div>
          <span className="badge status-blue">Resident-led</span>
        </div>
        <div className="metrics-grid">
          <div className="metric-card">
            <span className="metric-value">{metrics.totalPosts}</span>
            <span className="metric-label">Neighborhood updates</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{metrics.totalIssues}</span>
            <span className="metric-label">Issues reported</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{metrics.totalEvents}</span>
            <span className="metric-label">Community events</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{metrics.totalRecommendations}</span>
            <span className="metric-label">Local recommendations</span>
          </div>
        </div>
      </div>

      <div className="card quick-actions">
        <div>
          <h2 className="card-title">What would you like to do?</h2>
          <p className="card-description">Choose a practical way to help your neighborhood today.</p>
        </div>
        <div className="action-links">
          <Link to="/feed" className="btn-primary">Share an update</Link>
          <Link to="/events" className="btn-secondary">Find an event</Link>
          <Link to="/recommendations" className="btn-secondary">Recommend a local service</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
