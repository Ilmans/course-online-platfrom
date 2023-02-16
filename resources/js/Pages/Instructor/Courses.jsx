import { Link, router, useForm } from "@inertiajs/react";
import React, { useCallback, useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Instructor from "../../Layouts/Instructor";
import useLoading from "../../Hooks/useLoading";
import BreadCrumb from "../../Components/Dashboard/BreadCrumb";
import AbsoluteLoad from "../../Components/AbsoluteLoad";
import { debounce } from "lodash";
function Courses({ filters, coursesdata }) {
    const [courses, setCourses] = React.useState(coursesdata.data);
    const [saveFilters, setSaveFilters] = React.useState(filters);
    const [loading, setLoading] = useState(false);
    const getData = (params) => {
        setCourses([]);
        router.reload({
            data: params,
            only: ["coursesdata", "filters"],

            onSuccess: (data) => {
                setCourses(data.props.coursesdata.data);
                setLoading(false);
            },
        });
    };
    // useEffect(() => {
    //     if (!courses.length) {
    //         setLoading(true);
    //         getData();
    //     }
    // }, []);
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

    /// search or filter
    useEffect(() => {
        if (saveFilters != filters) {
            setLoading(true);
            getData(saveFilters);
        }
    }, [saveFilters]);

    const search = useCallback(
        debounce((e) => {
            setSaveFilters({ ...saveFilters, search: e.target.value });
        }, 500),
        []
    );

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
            <BreadCrumb page="Courses" subpage="Semua Kursus" />

            {/*end breadcrumb*/}
            <div className="card">
                <div className="card-header py-3">
                    <div className="row align-items-center m-0">
                        <div className="col-md-3 col-12 me-auto mb-md-0 mb-3">
                            <div className="input-group">
                                <input
                                    onChange={search}
                                    defaultValue={filters.search}
                                    type="text"
                                    className="form-control "
                                    placeholder="Search"
                                />
                                <div className="input-group-btn">
                                    <button
                                        className="btn btn-default"
                                        type="submit"
                                    >
                                        <i className="bi bi-search" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-2 col-6">
                            <button
                                onClick={() => {
                                    setShowPopup(true);
                                }}
                                style={{
                                    width: "100%",
                                }}
                                className="btn  btn-sm btn-dark"
                            >
                                New Course
                            </button>
                        </div>
                        <div className="col-md-2 col-6">
                            <select
                                onChange={(e) => {
                                    setSaveFilters({
                                        ...saveFilters,
                                        status: e.target.value,
                                    });
                                }}
                                defaultValue={filters.status}
                                className="form-select"
                            >
                                <option value="all">Semua Status</option>
                                <option value="draft">Draft</option>
                                <option value="published">Publish</option>
                                <option value="unpublished">
                                    Unpublish/Ditolak
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        {loading ? (
                            <>
                                <div className="row mt-4 p-4 spinnerwrapper">
                                    <i className="fa fa-spinner fa-spin fa-3x fa-fw" />
                                </div>
                            </>
                        ) : (
                            <table className="table align-middle table-striped">
                                <tbody>
                                    {courses.map((course, i) => (
                                        <tr keu={i}>
                                            <td className="productlist">
                                                <a
                                                    className="d-flex align-items-center gap-2"
                                                    href="#"
                                                >
                                                    <div className="product-box">
                                                        <img
                                                            src={
                                                                course.thumbnail
                                                                    ? course.thumbnail
                                                                    : "https://fastly.picsum.photos/id/7/640/480.jpg?hmac=l4w7VYmidtz4JdEW4PUw6-_ZpKuJlzgS62jgwR_JqV0"
                                                            }
                                                            alt=""
                                                        />
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-0 product-title">
                                                            {course.name}
                                                        </h6>
                                                    </div>
                                                </a>
                                            </td>

                                            <td>
                                                <span
                                                    className={`badge rounded-pill bg-${
                                                        course.status ==
                                                        "published"
                                                            ? "success"
                                                            : "warning"
                                                    }`}
                                                >
                                                    {course.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="d-flex align-items-center gap-3 fs-6">
                                                    {/* <div className="indicator">
                                        <div className="filler" />
                                    </div> */}
                                                    <Link
                                                        className="text-primary"
                                                        href={route(
                                                            "instructor.course.basics",
                                                            course.id
                                                        )}
                                                    >
                                                        <i className="bi bi-eye-fill" />{" "}
                                                        Manage/Edit
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                    {/* <nav
                        className="float-end mt-4"
                        aria-label="Page navigation"
                    >
                        <ul className="pagination">
                            <li className="page-item disabled">
                                <a className="page-link" href="#">
                                    Previous
                                </a>
                            </li>
                            <li className="page-item active">
                                <a className="page-link" href="#">
                                    1
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                    2
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                    3
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                    Next
                                </a>
                            </li>
                        </ul>
                    </nav> */}
                </div>
            </div>
        </>
    );
}

Courses.layout = (page) => <Instructor children={page} />;
export default Courses;
