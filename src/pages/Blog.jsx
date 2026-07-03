import React from 'react';
import blog from "../blog.json";
import '../assets/css/blog.css';

function Blog() {
  return (
    <div className="blog-section">
      <div className="blog-header">
        <span className="blog-label">Latest Articles</span>
      </div>

      <div className="blog-list">
        {blog.map((item, index) => (
          <a
            key={item.id}
            href={item.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-row"
          >
            <span className="blog-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="blog-name">{item.name}</span>
            <span className="blog-date">{item.dis}</span>
            <span className="blog-arrow">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Blog;
