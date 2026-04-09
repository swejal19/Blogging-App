import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getBlog, deleteBlog, getCurrentUser, isAuthenticated, updateBlog } from '../api';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ title: '', content: '' });
  const [deleteLoading, setDeleteLoading] = useState(false);

  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const data = await getBlog(id);
      setBlog(data);
      setEditData({ title: data.title, content: data.content });
    } catch (err) {
      setError('Failed to load blog');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this story?')) {
      return;
    }

    setDeleteLoading(true);
    try {
      await deleteBlog(id);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete blog');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData({ title: blog.title, content: blog.content });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await updateBlog(id, editData.title, editData.content);
      setBlog({ ...blog, title: editData.title, content: editData.content });
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update blog');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const isAuthor = authenticated && user && blog && user.id === blog.author._id;

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading story...</p>
      </div>
    );
  }

  if (error && !blog) {
    return (
      <div className="form-container">
        <p className="error-message">{error}</p>
        <Link to="/" className="btn btn-full">Back to Home</Link>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="form-container">
        <h2>Edit Story</h2>
        <p className="subtitle">Update your story</p>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={editData.content}
              onChange={(e) => setEditData({ ...editData, content: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-full">Save Changes</button>
          <button
            type="button"
            onClick={handleCancelEdit}
            className="btn btn-secondary"
            style={{ marginTop: '0.75rem' }}
          >
            Cancel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="blog-details">
      {error && <p className="error-message">{error}</p>}

      <h1>{blog.title}</h1>
      <div className="meta">
        <div className="meta-author">
          <div className="author-avatar">{getInitials(blog.author?.name)}</div>
          <div className="meta-info">
            <span className="name">{blog.author?.name || 'Unknown'}</span>
            <span className="date">{formatDate(blog.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="content">
        {blog.content}
      </div>

      {isAuthor && (
        <div className="actions">
          <button onClick={handleEdit} className="btn btn-secondary">
            ✏️ Edit
          </button>
          <button
            onClick={handleDelete}
            className="btn btn-danger"
            disabled={deleteLoading}
          >
            {deleteLoading ? 'Deleting...' : '🗑️ Delete'}
          </button>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <Link to="/" className="btn btn-secondary" style={{ display: 'inline-flex' }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default BlogDetails;