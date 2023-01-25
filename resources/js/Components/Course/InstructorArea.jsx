import React from 'react'

function InstructorArea({ instructor, withSummary = true }) {
    return (
        <>
            {/* Start Intructor Area  */}
            <div
                className="rbt-instructor rbt-shadow-box intructor-wrapper mt--30"
                id="intructor"
            >
                <div className="about-author border-0 pb--0 pt--0">
                    <div className="section-title mb--30">
                        <h4 className="rbt-title-style-3">Instructor</h4>
                    </div>
                    <div className="media align-items-center">
                        <div className="thumbnail">
                            <a href="#">
                                <img
                                    src={instructor.image}
                                    alt="Author Images"
                                />
                            </a>
                        </div>
                        <div className="media-body">
                            <div className="author-info">
                                <h5 className="title">
                                    <a
                                        className="a hover-flip-item-wrapper"
                                        href="author.html"
                                    >
                                        {/* to capital */}
                                        {(
                                            instructor.name ||
                                            instructor.first_name +
                                                " " +
                                                instructor.last_name
                                        ).replace(/\b\w/g, (l) =>
                                            l.toUpperCase()
                                        )}
                                    </a>
                                </h5>
                                <span className="b3 subtitle">
                                    {instructor.work_as}
                                </span>
                                {withSummary && (
                                    <ul className="rbt-meta mb--20 mt--10">
                                        <li>
                                            <i className="fa fa-star color-warning" />
                                            {instructor.total_reviews} Reviews{" "}
                                            <span className="rbt-badge-5 ml--5">
                                                {instructor.rating} Rating
                                            </span>
                                        </li>
                                        <li>
                                            <i className="feather-users" />
                                            {instructor.total_students} Students
                                        </li>
                                        <li>
                                            <a href="#">
                                                <i className="feather-video" />
                                                {instructor.total_courses}{" "}
                                                Courses
                                            </a>
                                        </li>
                                    </ul>
                                )}
                            </div>
                            <div className="content">
                                <p className="description">
                                    {instructor.bio.substring(0, 100)}
                                </p>
                                <ul className="a social-icon social-default icon-naked justify-content-start">
                                    <li>
                                        <a
                                            className="a"
                                            href="https://www.facebook.com/"
                                        >
                                            <i className="feather-facebook" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.twitter.com">
                                            <i className="feather-twitter" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.instagram.com/">
                                            <i className="feather-instagram" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.linkdin.com/">
                                            <i className="feather-linkedin" />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* End Intructor Area  */}
            {/* audantium vel velit et. Mollitia quo aliquid modi qui. Nisi nulla
            non doloremque porro qui aliquid */}
        </>
    );
}

export default InstructorArea