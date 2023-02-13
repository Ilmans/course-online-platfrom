import React from "react";
import App from "../Layouts/App";
import HeadSeo from "../Components/HeadSeo";
import RatingStar from "../Components/RatingStar";
import { __ } from "../Libs/Lang";
import SingleCourse from "../Components/SingleCourse";
import Pagination from "../Components/Pagination";
import CourseLoad from "../Components/CourseLoad";
import { router } from "@inertiajs/react";
function ShowUser({ singleuser, usercourses }) {
    const { data: user } = singleuser;

    // detect is scroll to #coursesuser

    React.useEffect(() => {
        const coursesuser = document.getElementById("listusercourse");
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    router.reload({
                        only: ["usercourses"],
                    });
                }
            },
            { threshold: [0.5] }
        );
        observer.observe(coursesuser);
    }, []);

    return (
        <>
            <HeadSeo title={user.name} />
            <div className="rbt-dashboard-area rbt-section-overlayping-top rbt-section-gapBottom mt-4">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/* Start Dashboard Top  */}
                            <div className="rbt-dashboard-content-wrapper">
                                <div
                                    className="tutor-bg-photo bg_image  height-350"
                                    style={{
                                        backgroundImage: `url(${user.cover})`,
                                    }}
                                >
                                    {/* <img src="assets/images/bg/bg-image-22.jpg" alt=""> */}
                                </div>
                                {/* Start Tutor Information  */}
                                <div className="rbt-tutor-information">
                                    <div className="rbt-tutor-information-left">
                                        <div className="thumbnail rbt-avatars size-lg">
                                            <img
                                                src={user.image}
                                                alt="Instructor"
                                            />
                                        </div>
                                        <div className="tutor-content">
                                            <h5 className="title">
                                                {user.name}
                                            </h5>
                                            <div className="rbt-review">
                                                <div className="rating">
                                                    <RatingStar
                                                        rating={
                                                            user.summary
                                                                .avg_reviews
                                                        }
                                                    />
                                                </div>
                                                <span className="rating-count">
                                                    (
                                                    {user.summary.reviews_count}{" "}
                                                    {__("Instruktur Review")})
                                                </span>
                                            </div>
                                            <div className="rbt-review">
                                                <div className="rating">
                                                    <RatingStar
                                                        rating={
                                                            user.summary
                                                                .avg_course_reviews
                                                        }
                                                    />
                                                </div>
                                                <span className="rating-count">
                                                    (
                                                    {
                                                        user.summary
                                                            .course_reviews_count
                                                    }{" "}
                                                    {__(
                                                        "Seluruh Kursus Review"
                                                    )}
                                                    )
                                                </span>
                                            </div>
                                            <ul className="rbt-meta rbt-meta-white mt--5">
                                                <li>
                                                    <i className="feather-book" />
                                                    {user.summary.courses_count}{" "}
                                                    Total Kursus
                                                </li>
                                                <li>
                                                    <i className="feather-users" />
                                                    {
                                                        user.summary
                                                            .students_count
                                                    }
                                                    {__("Total Murid")}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                {/* End Tutor Information  */}
                            </div>
                            {/* End Dashboard Top  */}
                        </div>
                        <div className="col-lg-12 mt--30">
                            <div className="profile-content rbt-shadow-box">
                                <h4 className="rbt-title-style-3">Biography</h4>
                                <div className="row g-5">
                                    <div className="col-lg-8">
                                        <p className="mt--10 mb--20">
                                            {user.bio}
                                        </p>
                                        <ul className="social-icon social-default justify-content-start">
                                            <li>
                                                <a
                                                    href={
                                                        user.social_links
                                                            ? JSON.parse(
                                                                  user.social_links
                                                              ).facebook
                                                            : ""
                                                    }
                                                >
                                                    <i className="feather-facebook" />
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href={
                                                        user.social_links
                                                            ? JSON.parse(
                                                                  user.social_links
                                                              ).twitter
                                                            : ""
                                                    }
                                                >
                                                    <i className="feather-twitter" />
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href={
                                                        user.social_links
                                                            ? JSON.parse(
                                                                  user.social_links
                                                              ).instagram
                                                            : ""
                                                    }
                                                >
                                                    <i className="feather-instagram" />
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href={
                                                        user.social_links
                                                            ? JSON.parse(
                                                                  user.social_links
                                                              ).website
                                                            : ""
                                                    }
                                                >
                                                    <i className="feather-globe" />
                                                </a>
                                            </li>
                                        </ul>
                                        <ul className="rbt-information-list mt--15">
                                            <li>
                                                <a href="#">
                                                    <i className="feather-phone" />
                                                    {user.phone}
                                                </a>
                                            </li>
                                            <li>
                                                <a href="mailto:hello@example.com">
                                                    <i className="feather-mail" />
                                                    {user.email}
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* <div className="col-lg-2 offset-lg-2">
                                        <div className="feature-sin best-seller-badge text-end h-100">
                                            <span className="rbt-badge-2 w-100 text-center badge-full-height">
                                                <span className="image">
                                                    <img
                                                        src="assets/images/icons/card-icon-1.png"
                                                        alt="Best Seller Icon"
                                                    />
                                                </span>{" "}
                                                Bestseller
                                            </span>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Start Card Area */}
                    <div className="rbt-profile-course-area mt--60">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="sction-title">
                                    <h2
                                        id="coursesuser"
                                        className="rbt-title-style-3"
                                    >
                                        Courses
                                    </h2>
                                </div>
                            </div>
                        </div>
                        {usercourses == undefined ? (
                            <>
                                <div
                                    className="row g-5 mt--5"
                                    id="listusercourse"
                                >
                                    <CourseLoad count={4} />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="row g-5 mt--5">
                                    {/* Start Single Card  */}
                                    {usercourses.data.map((course, index) => (
                                        <SingleCourse
                                            course={course}
                                            key={index}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    {/* End Card Area */}
                    <div className="row">
                        <div className="col-lg-12 mt--60">
                            {usercourses !== undefined && (
                                <Pagination
                                    preservedState={true}
                                    preserverScroll={true}
                                    meta={usercourses.meta}
                                    onSuccess={() => {
                                        let coursesuser =
                                            document.getElementById(
                                                "coursesuser"
                                            );
                                        coursesuser.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                    }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

ShowUser.layout = (page) => <App children={page} />;
export default ShowUser;
