import { Link, router } from "@inertiajs/react";
import React, { useEffect } from "react";
import {__} from "../../Libs/Lang";
function Aside({ course }) {
    const [isBasicFilled, setIsBasicFilled] = React.useState(false);

    useEffect(() => {
        if (
            course.name &&
            course.details &&
            course.about &&
            course.thumbnail &&
            course.category_id &&
            course.subcategories.length > 0 &&
            course.level &&
            course.language &&
            course.requirements.length > 0 &&
            course.will_learn.length > 0
        ) {
            setIsBasicFilled(true);
        }
    }, [course]);
    return (
        <aside className="sidebar-menu ">
            <h5 className="text-bold">Kelola kursus anda</h5>
            <ul className="list-menu">
                {/* circle check icon */}
                <li
                    className={
                        route().current() == "instructor.course.basics"
                            ? "active"
                            : ""
                    }
                >
                    <Link href={route("instructor.course.basics", course.id)}>
                        {isBasicFilled ? (
                            <i className="fas fa-check-circle"></i>
                        ) : (
                            <i className="far fa-circle"></i>
                        )}{" "}
                        Basic
                    </Link>
                </li>
                {/* uncheck */}

                <li
                    className={
                        route().current() == "instructor.course.contents"
                            ? "active"
                            : ""
                    }
                >
                    <Link href={route("instructor.course.contents", course.id)}>
                        <i className="fas fa-angle-right"></i>{" "}
                        {__("Konten Video")}
                    </Link>
                </li>
              
            </ul>
            <button
                onClick={() => {
                    router.post(
                        route("instructor.course.request_review", course.id)
                    );
                }}
                disabled={!isBasicFilled || course.status == "published"}
                className="btn btn-dark mt-4"
            >
                {" "}
                Kirim untuk ditinjau
            </button>
        </aside>
    );
}

export default Aside;
