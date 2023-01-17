import { Link } from '@inertiajs/inertia-react';
import React, { useState } from 'react'

function ContentList({content}) {
    const [showContent, setShowContent] = useState(0)

  return (
      <>
          {/* Start Course Content  */}
          <div
              className="course-content rbt-shadow-box coursecontent-wrapper mt--30"
              id="coursecontent"
          >
              <div className="rbt-course-feature-inner">
                  <div className="section-title">
                      <h4 className="rbt-title-style-3">Konten Kursus</h4>
                  </div>
                  <div className="rbt-accordion-style rbt-accordion-02 accordion">
                      <div className="accordion" id="accordionExampleb2">
                          {content.map((item, index) => (
                              <div
                                  key={item.id}
                                  className="accordion-item card"
                              >
                                  <h2
                                      className="accordion-header card-header"
                                      id="headingTwo2"
                                  >
                                      <button
                                          className={`accordion-button collapsed active`}
                                          type="button"
                                          data-bs-toggle="collapse"
                                          data-bs-target={`#collapseTwo${item.id}`}
                                          aria-expanded="false"
                                          aria-controls="collapseTwo2"
                                      >
                                          {item.section}{" "}
                                          <span className="rbt-badge-5 ml--10">
                                              {item.duration}
                                          </span>
                                      </button>
                                  </h2>
                                  <div
                                      id={`collapseTwo${item.id}`}
                                      className={`accordion-collapse collapse ${
                                          showContent == item.id ? "show" : ""
                                      }`}
                                      aria-labelledby="headingTwo2"
                                      data-bs-parent="#accordionExampleb2"
                                  >
                                      <div className="accordion-body card-body pr--0">
                                          <ul className="rbt-course-main-content liststyle">
                                              <li>
                                                  {item.videos.map(
                                                      (video, index) => (
                                                          <Link key={index} href="#">
                                                              <div className="course-content-left">
                                                                  <i className="feather-play-circle" style={{transform: "scale(2)"}} />{" "}
                                                                  <span className="text">
                                                                      {
                                                                          video.title
                                                                      }
                                                                  </span>
                                                              </div>
                                                              <div className="course-content-right">
                                                                  {video.is_preview ? (
                                                                      <>
                                                                          <span class="min-lable">
                                                                                {video.duration}
                                                                          </span>
                                                                          <span class="rbt-badge variation-03 bg-primary-opacity">
                                                                              <i class="feather-eye"></i>{" "}
                                                                              Preview
                                                                          </span>
                                                                      </>
                                                                  ) : (
                                                                      <span className="course-lock">
                                                                          <i className="feather-lock" />
                                                                      </span>
                                                                  )}
                                                              </div>
                                                          </Link>
                                                      )
                                                  )}
                                              </li>
                                          </ul>
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>

          {/* End Course Content  */}
      </>
  );
}

export default ContentList