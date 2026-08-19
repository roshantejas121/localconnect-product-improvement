import React from 'react';

const RecommendationCard = ({ recommendation }) => (
  <article className="card recommendation-card">
    <div className="card-header">
      <span className="badge status-green">{recommendation.category}</span>
      <span className="timestamp">Shared by a neighbor</span>
    </div>
    <h2 className="card-title">{recommendation.name}</h2>
    <p className="card-description">{recommendation.description}</p>
    <div className="detail-list">
      <span><strong>Location:</strong> {recommendation.address}</span>
    </div>
  </article>
);

export default RecommendationCard;
