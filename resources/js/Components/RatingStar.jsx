import React from 'react'

function RatingStar({rating, ...props}) {
  return (
      <div className="rating">

          <i className={`fas fa-star ${rating >= 1 ? '' : 'off'}`} />
          <i className={`fas fa-star ${rating >= 2 ? '' : 'off'}`} />
          <i className={`fas fa-star ${rating >= 3 ? '' : 'off'}`} />
          <i className={`fas fa-star ${rating >= 4 ? '' : 'off'}`} />
          <i className={`fas fa-star ${rating >= 5 ? '' : 'off'}`} />
      </div>
  );
}

export default RatingStar