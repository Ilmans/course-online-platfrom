
import React from 'react'
import Skeleton from 'react-loading-skeleton';
import SingleCourse from '../Components/SingleCourse';
import useLoading from '../Hooks/UseLoading';
import App from '../Layouts/App';
import { __ } from '../Libs/lang';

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
              <div className="rbt-banner-area rbt-banner-1 variation-2 height-650">
                  <div className="container">
                      <div className="row justify-content-between align-items-center">
                          <div className="col-lg-8">
                              <div className="content">
                                  <div className="inner">
                                      <div className="rbt-new-badge rbt-new-badge-one">
                                          <span className="rbt-new-badge-icon">
                                              🏆
                                          </span>{" "}
                                          Terbaik di Indonesia 2022
                                      </div>
                                      <h1 className="title">
                                          The Largest{" "}
                                          <span className="color-primary">
                                              Online Learning
                                          </span>{" "}
                                          Platform for Drive Your Career.
                                      </h1>
                                      <p className="description">
                                          Belajar sesuai kebutuhan dan
                                          keinginanmu, dengan materi yang
                                          <strong> terstruktur </strong> dan
                                          <strong> terpercaya </strong> dari
                                          <strong> instruktur </strong> yang
                                          <strong> profesional </strong> dan
                                          <strong> berpengalaman </strong> di
                                          bidangnya.
                                      </p>
                                      <div className="slider-btn">
                                          <a
                                              className="rbt-btn btn-gradient hover-icon-reverse"
                                              href="#"
                                          >
                                              <span className="icon-reverse-wrapper">
                                                  <span className="btn-text">
                                                      Jelajahi Kursus
                                                  </span>
                                                  <span className="btn-icon">
                                                      <i className="feather-arrow-right" />
                                                  </span>
                                                  <span className="btn-icon">
                                                      <i className="feather-arrow-right" />
                                                  </span>
                                              </span>
                                          </a>
                                      </div>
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
                                {__('Kursus Terlaris')}
                              </span>
                              <h2 className="title text-xl">
                                  {__('Tingkatkan kemampuan anda dengan mengikuti kursus yang banyak di pelajari oleh orang lain ')}
                                  <span className="color-primary"></span>
                              </h2>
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
                  <div className="row g-5">
                      {/* Start Single Course  */}
                      {courseList.map((course, index) => (
                          <SingleCourse course={course} key={index} />
                      ))}
                  </div>
                  {/* End Card Area */}
              </div>
          </div>
      </>
  );
}
Home.layout = page => <App children={page} />
export default Home