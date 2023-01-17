import React, { useRef, useState } from 'react'

function Overview({data}) {
    const [showMore, setShowMore] = useState(false)
  

  return (
      <>
          {/* Start Course Feature Box  */}
          <div
              className={`rbt-course-feature-box  overview-wrapper rbt-shadow-box mt--30 has-show-more ${showMore ? 'active' : ''}`}
              id="overview"
          >
              <div 
            
              className="rbt-course-feature-inner has-show-more-inner-content">
                  <div className="section-title">
                      <h4 className="rbt-title-style-3">Yang Akan di Pelajari</h4>
                  </div>
                  <p>
                     {data.details}
                  </p>
                  <div className="row g-5 mb--30">
                    {/* data.will_learn / 2 and make for */}

                   
                      {/* Start Feture Box  */}
                    
                      {/* End Feture Box  */}
                      {/* Start Feture Box  */}
                      <div className="col-lg-12">
                          <ul className="rbt-list-style-1">
                            {JSON.parse(data.will_learn).map((item, index) => (

                              <li key={index}>
                                  <i className="feather-check" />
                                 {item}
                              </li>
                            ))}
                             
                          </ul>
                      </div>
                      {/* End Feture Box  */}
                  </div>
                 
              </div>
              <div
                    onClick={() => setShowMore(!showMore)}
               className="rbt-show-more-btn"> {showMore ? 'Show Less' : 'Show More'} </div>
          </div>
          {/* End Course Feature Box  */}
      </>
  );
}

export default Overview