import React from 'react'

function ContentList({content}) {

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
                         
                          <div className="accordion-item card">
                              <h2
                                  className="accordion-header card-header"
                                  id="headingTwo2"
                              >
                                  <button
                                      className="accordion-button collapsed"
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target="#collapseTwo2"
                                      aria-expanded="false"
                                      aria-controls="collapseTwo2"
                                  >
                                      Course Fundamentals{" "}
                                      <span className="rbt-badge-5 ml--10">
                                          2hr 30min
                                      </span>
                                  </button>
                              </h2>
                              <div
                                  id="collapseTwo2"
                                  className="accordion-collapse collapse "
                                  aria-labelledby="headingTwo2"
                                  data-bs-parent="#accordionExampleb2"
                              >
                                  <div className="accordion-body card-body pr--0">
                                      <ul className="rbt-course-main-content liststyle">
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-play-circle" />{" "}
                                                      <span className="text">
                                                          Course Intro
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-file-text" />{" "}
                                                      <span className="text">
                                                          Read Before You Start
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-play-circle" />{" "}
                                                      <span className="text">
                                                          Why You Should Not Go
                                                          To Education.
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-file-text" />{" "}
                                                      <span className="text">
                                                          Read Before You Start
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-play-circle" />{" "}
                                                      <span className="text">
                                                          Ten Factors That
                                                          Affect Education's
                                                          Longevity.
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <div className="course-content-left">
                                                      <i className="feather-file-text" />{" "}
                                                      <span className="text">
                                                          Read Before You Start
                                                      </span>
                                                  </div>
                                                  <div className="course-content-right">
                                                      <span className="course-lock">
                                                          <i className="feather-lock" />
                                                      </span>
                                                  </div>
                                              </a>
                                          </li>
                                      </ul>
                                  </div>
                              </div>
                          </div>
                     
                      </div>
                  </div>
              </div>
          </div>

          {/* End Course Content  */}
      </>
  );
}

export default ContentList