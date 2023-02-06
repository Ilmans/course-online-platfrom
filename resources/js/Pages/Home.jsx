
import React from 'react'
import Skeleton from 'react-loading-skeleton';
import SingleCourse from '../Components/SingleCourse';
import useLoading from '../Hooks/UseLoading';
import App from '../Layouts/App';
import { __ } from '../Libs/lang';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Toaster from "../Components/Libs/Toaster";

function Home({courses}) {
  const {data : courseList} = courses;
    const loading = useLoading([]);
  return (
      <>
          {/* Start Banner Area */}

          {loading ? (
              <Skeleton
                  style={{ margin: "25px", borderRadius: "10px" }}
                  count={1}
                  height={600}
              />
          ) : (
              <div className="rbt-banner-area rbt-banner-1 variation-2  bannerr height-650 ">
                  <Toaster />
                  <div className="container">
                      <div className="row justify-content-between align-items-center">
                          <div className="col-lg-8">
                              <div className="content">
                                  <div className="inner">
                                      <h1 className="title">
                                          The Largest{" "}
                                          <span className="color-primary">
                                              Online Learning
                                          </span>{" "}
                                          Platform for Drive Your Career.
                                      </h1>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-4 d-none d-lg-block">
                              <img
                                  src="https://buildwithangga.com/themes/front/images/landing-page/hero/belajar-design-code-untuk-bangun-karir-impian-buildwith-angga.webp"
                                  alt=""
                              />
                          </div>
                      </div>
                  </div>
              </div>
          )}
          {/* End Banner Area */}

          <div className="rbt-course-area bg-color-white rbt-section-gap">
              <div className="container">
                  <div className="row mb--55 g-5 align-items-end">
                      <div className="col-lg-6 col-md-6 col-12">
                          <div className="section-title text-start">
                              <span className="subtitle bg-pink-opacity">
                                  {__("Kursus Terlaris")}
                              </span>
                              <h4 className="title text-xl">
                                  {__(
                                      "Tingkatkan kemampuan anda dengan mengikuti kursus yang banyak di pelajari oleh orang lain "
                                  )}
                                  <span className="color-primary"></span>
                              </h4>
                          </div>
                      </div>
                      <div className="col-lg-6 col-md-6 col-12">
                          <div className="load-more-btn text-start text-md-end">
                              <a
                                  className="rbt-btn rbt-switch-btn bg-primary-opacity"
                                  href="course.html"
                              >
                                  <span data-text="View All Course">
                                      Lihat Semua Kursus
                                  </span>
                              </a>
                          </div>
                      </div>
                  </div>
                  {/* Start Card Area */}

                  <div className="row">
                      <div className="col-lg-12">
                          <div
                              className="tab-content mt--60"
                              id="rbt-myTabContent"
                          >
                              <div
                                  className="tab-pane fade show active"
                                  id="all"
                                  role="tabpanel"
                                  aria-labelledby="all"
                              >
                                  <Slider
                                      dots={true}
                                      className="rbt-course-slider rbt-course-slider-1"
                                      infinite={false}
                                      accessibility={true}
                                      centerPadding={0}
                                      cssEase="linear"
                                      arrows={true}
                                      slidesToShow={4}
                                  >
                                      {courseList.map((course, index) => (
                                          <SingleCourse
                                              className={"m-4"}
                                              course={course}
                                              key={index}
                                          />
                                      ))}
                                  </Slider>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Start Single Course  */}
              </div>
          </div>
      </>
  );
}
Home.layout = page => <App children={page} />
export default Home