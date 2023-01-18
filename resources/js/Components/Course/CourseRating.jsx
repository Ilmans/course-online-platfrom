import React from 'react'
import RatingStar from '../RatingStar';

function CourseRating({rating,percentage}) {
  return (
      <>
          <div
              className="rbt-review-wrapper rbt-shadow-box review-wrapper mt--30"
              id="review"
          >
              <div className="course-content">
                  <div className="section-title">
                      <h4 className="rbt-title-style-3">Review</h4>
                  </div>
                  <div className="row g-5 align-items-center">
                      <div className="col-lg-3">
                          <div className="rating-box">
                              <div className="rating-number">{rating}</div>
                              <div className="rating">
                                  <RatingStar rating={rating} />
                                 
                              </div>
                              <span className="sub-title">Course Rating</span>
                          </div>
                      </div>
                      <div className="col-lg-9">
                          <div className="review-wrapper">
                            {(percentage).map((percent,i) => (

                              <div key={i} className="single-progress-bar">
                                  <div className="rating-text">
                                     <RatingStar rating={Object.keys(percent)} />
                                  </div>
                                  <div className="progress">
                                      <div
                                          className="progress-bar"
                                          role="progressbar"
                                          style={{
                                              width: Object.values(percent) + '%',
                                          }}
                                          aria-valuenow={Object.values(percent)}
                                          aria-valuemin={0}
                                          aria-valuemax={100}
                                      />
                                  </div>
                                  <span className="value-text"> {Object.values(percent)}%</span>
                              </div>
                            ))}
                           
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </>
  );
}

export default CourseRating