import React, { useEffect, useState } from 'react';
import RecommendationCard from '../components/RecommendationCard';
import { createRecommendation, getRecommendations } from '../services/api';

const initialForm = {
  name: '',
  category: '',
  description: '',
  address: ''
};

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const fetchRecommendations = async () => {
    try {
      const { data } = await getRecommendations();
      setRecommendations(data);
    } catch (requestError) {
      setError('Recommendations are temporarily unavailable. Please try again.');
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (Object.values(form).some((value) => !value.trim())) {
      setError('Please complete every field before sharing a recommendation.');
      return;
    }

    try {
      await createRecommendation(form);
      setForm(initialForm);
      fetchRecommendations();
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Unable to share this recommendation.');
    }
  };

  return (
    <div>
      <h1 className="page-title">Local Recommendations</h1>
      <p className="page-intro">Help neighbors find reliable services, shops, and resources close to home.</p>

      <div className="card">
        <h2 className="card-title">Recommend a local service</h2>
        <p className="card-description">Share the context that makes your recommendation useful to someone nearby.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input className="input-field" name="name" placeholder="Business or service name" value={form.name} onChange={handleChange} />
            <input className="input-field" name="category" placeholder="Category (e.g. plumber, café)" value={form.category} onChange={handleChange} />
            <input className="input-field" name="address" placeholder="Address or neighborhood" value={form.address} onChange={handleChange} />
          </div>
          <textarea className="input-field" name="description" placeholder="Why do you recommend it?" value={form.description} onChange={handleChange} rows="3" />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn-primary">Share recommendation</button>
        </form>
      </div>

      <div className="section-heading">
        <div>
          <h2 className="section-title">Trusted by neighbors</h2>
          <p className="card-description">{recommendations.length ? `${recommendations.length} recommendation${recommendations.length === 1 ? '' : 's'} available.` : 'No recommendations have been shared yet.'}</p>
        </div>
      </div>
      <div className="grid">
        {recommendations.map((recommendation) => (
          <RecommendationCard key={recommendation.id} recommendation={recommendation} />
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
