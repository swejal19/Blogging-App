import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const description = blog.content.length > 180
    ? blog.content.substring(0, 180) + '...'
    : blog.content;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="blog-card">
      <div className="blog-card-header">
        <h3>{blog.title}</h3>
        <div className="author">
          <div className="author-avatar">{getInitials(blog.author?.name)}</div>
          <span>{blog.author?.name || 'Unknown'}</span>
        </div>
      </div>
      <p className="description">{description}</p>
      <div className="meta">
        <span className="date">{formatDate(blog.createdAt)}</span>
        <Link to={`/blog/${blog._id}`} className="btn btn-sm">
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;