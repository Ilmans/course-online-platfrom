import { Link } from '@inertiajs/react';
import React from 'react'
import RatingStar from './RatingStar';

function SingleCourse({course,responsive,...props}) {
   console.log(course);
  return (
      <div
          {...props}
          className={`${
              responsive ? responsive : "col-lg-4 col-md-6 col-sm-12 col-12"
          }`}
          data-sal-delay={150}
          data-sal="slide-up"
          data-sal-duration={800}
      >
          <div className="rbt-card variation-01 rbt-hover">
              <div className="rbt-card-img">
                  <Link href="course-details.html">
                      <img src={course.thumbnail} alt="Card image" />
                  </Link>

                  {course.discount != null ? (
                      <div className="rbt-badge-3 bg-white">
                          <span>-{course.discount.percentage} %</span>
                          <span>Off</span>
                      </div>
                  ) : (
                      ""
                  )}
              </div>
              <div className="rbt-card-body">
                  <div className="rbt-card-top">
                      <div className="rbt-review">
                          <RatingStar rating={course.rating} />
                          <span className="rating-count">
                              {" "}
                              ({course.summary.total_reviews}) Review
                          </span>
                      </div>
                      <div className="rbt-bookmark-btn">
                          <Link
                              className="rbt-round-btn"
                              style={{ transform: "scale(1.8)" }}
                              title="Bookmark"
                              href="#"
                          >
                              <i className="feather-bookmark" />
                          </Link>
                      </div>
                  </div>
                  <h4 className="rbt-card-title">
                      <Link href={route("course.show", course.slug)}>
                          {course.name}
                      </Link>
                  </h4>
                  <ul className="rbt-meta">
                      <li>
                          <i className="feather-book" />
                          {course.summary.total_videos} Video
                      </li>
                      <li>
                          <i className="feather-users" />
                          {course.summary.total_students} Pelajar
                      </li>
                  </ul>
                  <p className="rbt-card-text">{course.about}</p>
                  <div className="rbt-author-meta mb--10">
                      <div className="rbt-avater">
                          <a href="#">
                              <img
                                  src={course.instructor.image}
                                  alt="Sophia Jaymes"
                              />
                          </a>
                      </div>
                      <div className="rbt-author-info">
                          By <a href="profile.html">{course.instructor.name}</a>{" "}
                          In <a href="#">{course.category}</a>
                      </div>
                  </div>
                  <div className="rbt-card-bottom">
                      <div className="rbt-price">
                          Rp.{" "}
                          <span className="current-price">
                              {course.discount != null ? course.discount.price.toLocaleString() : course.price.toLocaleString()}
                          </span>
                          <span className="off-price">
                              {course.discount != null
                                  ? course.price.toLocaleString()
                                  : ""}
                          </span>
                      </div>
                      <Link
                          className="rbt-btn-link"
                          href={route("course.show", course.slug)}
                      >
                          Lihat Kursus
                          <i className="feather-arrow-right" />
                      </Link>
                  </div>
              </div>
          </div>
      </div>
  );
}

export default SingleCourse