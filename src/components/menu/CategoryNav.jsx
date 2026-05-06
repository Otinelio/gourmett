import React from 'react';
import './CategoryNav.css';

export default function CategoryNav({ categories }) {
  const scrollToCategory = (id) => {
    const element = document.getElementById(`cat-${id}`);
    if (element) {
      const offset = 140; // Navbar + CategoryNav height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="category-nav">
      <div className="category-nav-inner">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className="category-pill"
            onClick={() => scrollToCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </nav>
  );
}
