import React from 'react'

function FilterSection({title,children}) {
  return (
      <div className="rbt-single-widget rbt-widget-prices">
          <div className="inner">
              <h4 className="rbt-widget-title">{title}</h4>
            
                  {children}
           
          </div>
      </div>
  );
}

export default FilterSection