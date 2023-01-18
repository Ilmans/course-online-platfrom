import React from 'react'
import RatingStar from '../RatingStar';


function FeaturedReviews({reviews}) {
  return (
      <div className="about-author-list rbt-shadow-box featured-wrapper mt--30 has-show-more">
          <div className="section-title">
              <h4 className="rbt-title-style-3">Featured review</h4>
          </div>
          <div className="has-show-more-inner-content rbt-featured-review-list-wrapper">
            {reviews.map((review,i) => (

              <div key={i} className="rbt-course-review about-author">
                  <div className="media">
                      <div className="thumbnail">
                          <a href="#">
                              <img
                                  src={review.user.image}
                                  alt="Author Images"
                              />
                          </a>
                      </div>
                      <div className="media-body">
                          <div className="author-info">
                              <h5 className="title">
                                  <a
                                      className="hover-flip-item-wrapper"
                                      href="#"
                                  >
                                     {review.user.name}
                                  </a>
                              </h5>
                              <RatingStar rating={review.rating} />
                             
                          </div>
                          <div className="content">
                              <p className="description">
                                  At 29 years old, my favorite compliment is
                                  being told that I look like my mom. Seeing
                                  myself in her image, like this daughter up
                                  top.
                              </p>
                              {/* <ul className="social-icon social-default transparent-with-border justify-content-start">
                                  <li>
                                      <a href="#">
                                          <i className="feather-thumbs-up" />
                                      </a>
                                  </li>
                                  <li>
                                      <a href="#">
                                          <i className="feather-thumbs-down" />
                                      </a>
                                  </li>
                              </ul> */}
                          </div>
                      </div>
                  </div>
              </div>
            ))}
       
          </div>
          <div className="rbt-show-more-btn">Show More</div>
      </div>
  );
}

export default FeaturedReviews