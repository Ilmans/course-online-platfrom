import { Link, router, useForm } from "@inertiajs/react";
import React, { useEffect } from "react";
import { Modal } from "react-bootstrap";
import Instructor from "../../Layouts/Instructor";
import useLoading from "../../Hooks/useLoading";
function Courses() {
    const [courses, setCourses] = React.useState([]);
    const loading = useLoading(courses);
    const getData = () => {
        setCourses([]);
        router.reload({
            only: ["courses"],
            onSuccess: (data) => {
                setCourses(data.props.courses.data);
            },
        });
    };
    useEffect(() => {
        getData();
    }, []);
    const [showPopup, setShowPopup] = React.useState(false);
    const { data, setData, post, errors, processing, reset } = useForm({
        name: "",
    });
    const submit = (e) => {
        e.preventDefault();
        post(route("instructor.course.store"), {
            onSuccess: () => {
                reset();
                getData();
                setShowPopup(false);
            },
        });
    };

    return (
        <>
            <Modal
                show={showPopup}
                onHide={() => setShowPopup(false)}
                size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="contained-modal-title-vcenter">
                        Masukan Judul Sementara
                    </Modal.Title>
                </Modal.Header>
                <form onSubmit={submit}>
                    <Modal.Body>
                        <div className="row">
                            <div className="form-group">
                                <label htmlFor="title">Judul</label>
                                <input
                                    name="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="form-control"
                                    id="title"
                                />
                            </div>
                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <button
                            type="submit"
                            className="btn btn-dark"
                            onClick={() => setShowPopup(false)}
                        >
                            Close
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Buat Kursus
                        </button>
                    </Modal.Footer>
                </form>
            </Modal>
            <div className="breadcrumb mt-4 p-4">
                <h2>Kursus</h2>
            </div>
            <div className="row mt-4 p-4 justify-content-between align-items-center">
                <div className="col-5">
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control "
                            placeholder="Search"
                        />
                        <div className="input-group-btn">
                            <button className="btn btn-default" type="submit">
                                <i className="fa fa-search" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-2 ">
                    <button
                        onClick={() => {
                            setShowPopup(true);
                        }}
                        className="btn btn-dark"
                    >
                        New Course
                    </button>
                </div>
            </div>
            {/* spinner */}
            {loading ? (
                <div className="row mt-4 p-4">
                    <i className="fa fa-spinner fa-spin fa-3x fa-fw" />
                </div>
            ) : (
                <>
                    {courses.map((course, i) => (
                        <div key={i} className="p-4 ">
                            <div className="course-wrapper">
                                <div className="course-info">
                                    <img
                                        src={
                                            course.thumbnail
                                                ? course.thumbnail
                                                : "https://fastly.picsum.photos/id/7/640/480.jpg?hmac=l4w7VYmidtz4JdEW4PUw6-_ZpKuJlzgS62jgwR_JqV0"
                                        }
                                        alt=""
                                    />
                                    <div className="title">
                                        <h3>{course.name}</h3>
                                        <p>{course.status}</p>
                                    </div>
                                </div>
                                <div className="information">
                                    {/* <div className="indicator">
                                        <div className="filler" />
                                    </div> */}
                                    <Link
                                        href={route(
                                            "instructor.course.basics",
                                            course.id
                                        )}
                                    >
                                        Manage/Edit
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </>
            )}
        </>
    );
}

Courses.layout = (page) => <Instructor children={page} />;
export default Courses;
