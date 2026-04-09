import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBlog, isAuthenticated } from '../api';

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  const { title, content } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      await createBlog(title, content);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create blog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Story</h2>
      <p className="subtitle">Share your thoughts with the world</p>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={onChange}
            placeholder="Give your story a catchy title"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Your Story</label>
          <textarea
            id="content"
            name="content"
            value={content}
            onChange={onChange}
            placeholder="Write your story here... Let your imagination flow!"
            required
          />
        </div>
        <button type="submit" className="btn btn-full" disabled={loading}>
          {loading ? 'Publishing...' : 'Publish Story'}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;