import React from 'react';

export default function Page({ eyebrow, title, intro, children }) {
  return (
    <>
      <div className="page-heading container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
      {children}
    </>
  );
}
