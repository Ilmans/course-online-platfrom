import { Link, router, useForm } from "@inertiajs/react";
import React, { useCallback, useEffect } from "react";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import HeadSeo from "../../../Components/HeadSeo";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import Pagination from "../../../Components/Dashboard/Pagination";
import { add, debounce } from "lodash";
import { Alert, Modal } from "react-bootstrap";
import Select from "react-select";
import Toaster from "../../../Components/Libs/Toaster";
import SelectDynamicData from "../../../Components/Dashboard/SelectDynamicData";
import { toast } from "react-toastify";

function Index({ enrollments, filters }) {
    const [saveFilters, setSaveFilters] = React.useState(filters);
    const [show, setShow] = React.useState(false);
    const [selectedUsers, setSelectedUsers] = React.useState([]);
    const [selectedCourse, setSelectedCourse] = React.useState(null);
    const { data, setData, post, processing, errors } = useForm({
        users: [],
        course_id: "",
        is_completed: false,
    });

    const reload = (data) => {
        router.reload({
            data: data,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const search = useCallback(
        debounce((e) => {
            setSaveFilters({
                ...saveFilters,
                search: e.target.value,
            });
        }, 500),
        []
    );

    useEffect(() => {
        if(saveFilters != filters){

            reload(saveFilters);
        }
    }, [saveFilters]);

    const addEnrollments = (e) => {
        e.preventDefault();
        post(route("admin.enrollments.store"), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setShow(false);
            },
        });
    };

    const onChangeUserSelect = (e) => {
        if (e.length <= 10) {
            setSelectedUsers(e);
            const userIds = e.map((item) => {
                return item.value;
            });
            setData("users", userIds);
        } else {
            toast.error("Maksimal 10 user");
        }
    };

    const onChangeCourseSelect = (e) => {
        setSelectedCourse(e);
        setData("course_id", e.value);
    };

    return (
        <>
            <HeadSeo title="Enrollments Management" />
            <BreadCrumb page="Kursus" subpage="Enrollments" />
            <Toaster />

            <Alert variant="warning" show={true}>
                <p>
                    {" "}
                    Halaman ini untuk mengatur progress kursus user, jika kursus
                    selesai maka user bisa men download sertifikatnya
                </p>
            </Alert>
            <div className="row">
                <div className="col-12 col-lg-12 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-4 col-md-6 me-auto">
                                    <div className="ms-auto position-relative">
                                        <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                            <i className="bi bi-search" />
                                        </div>
                                        <input
                                            onChange={(e) => {
                                                search(e);
                                            }}
                                            defaultValue={saveFilters.search}
                                            className="form-control ps-5"
                                            type="text"
                                            placeholder="search enrollments"
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-2 col-6 col-md-3">
                                    <select
                                        onChange={(e) => {
                                            setSaveFilters({
                                                ...saveFilters,
                                                completed: e.target.value,
                                            });
                                        }}
                                        defaultValue={saveFilters.completed}
                                        className="form-select"
                                    >
                                        <option value="all">Semua</option>
                                        <option value="completed">
                                            {__("Selesai")}
                                        </option>
                                        <option value="not_completed">
                                            {__("Belum Selesai")}
                                        </option>
                                    </select>
                                </div>
                                <div className="col-lg-2 col-6 col-md-3">
                                    <button
                                        onClick={() => {
                                            router.reload({
                                                only: ["users"],
                                                preserveScroll: true,
                                                preserveState: true,
                                            });
                                            setShow(true);
                                        }}
                                        className="btn btn-sm btn-dark"
                                    >
                                        {/* add data */}
                                        <i className="bi bi-plus"></i>
                                        {__("Buat Enrollment")}
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>#</th>
                                            <th>{__("User")}</th>
                                            <th>{__("Kursus")}</th>
                                            <th>{__("Progress")}</th>
                                            <th>{__("Selesai")}</th>
                                            <th>{__("Tanggal Terdaftar")}</th>
                                            <th>{__("Terakhir diperbarui")}</th>
                                            <th>{__("Aksi")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {enrollments.data.map(
                                            (enrollment, i) => (
                                                <tr key={enrollment.id}>
                                                    <td>#{i + 1}</td>
                                                    <td>
                                                        <Link
                                                            href={route(
                                                                "admin.user.edit",
                                                                enrollment.user
                                                                    .id
                                                            )}
                                                            className=""
                                                        >
                                                            {
                                                                enrollment.user
                                                                    .first_name
                                                            }{" "}
                                                            {
                                                                enrollment.user
                                                                    .last_name
                                                            }
                                                        </Link>
                                                    </td>
                                                    <td>
                                                        {enrollment.course.name}
                                                    </td>

                                                    <td>
                                                        <div className="progress progress-sm">
                                                            <div
                                                                className="progress-bar bg-success"
                                                                role="progressbar"
                                                                style={{
                                                                    width: enrollment.is_completed
                                                                        ? "100%"
                                                                        : enrollment.progress +
                                                                          "%",
                                                                }}
                                                                aria-valuenow={
                                                                    enrollment.progress
                                                                }
                                                                aria-valuemin={
                                                                    0
                                                                }
                                                                aria-valuemax={
                                                                    100
                                                                }
                                                            />
                                                        </div>
                                                        <span className="text-sm">
                                                            {enrollment.is_completed
                                                                ? "100"
                                                                : enrollment.progress}
                                                            %
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {/* toggle */}
                                                        <div className="form-check form-switch">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                onChange={(e) =>
                                                                    router.put(
                                                                        route(
                                                                            "admin.enrollments.toggle_completed",
                                                                            enrollment.id
                                                                        ),
                                                                        {},
                                                                        {
                                                                            preserveScroll: true,
                                                                            preserveState: true,
                                                                        }
                                                                    )
                                                                }
                                                                checked={
                                                                    enrollment.is_completed ===
                                                                    1
                                                                        ? true
                                                                        : false
                                                                }
                                                                id="flexSwitchCheckDefault"
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        {enrollment.created_at}
                                                    </td>
                                                    <td>
                                                        {enrollment.updated_at}
                                                    </td>
                                                    <td>
                                                        <Link
                                                            method="delete"
                                                            href={route(
                                                                "admin.enrollment.destroy",
                                                                {
                                                                    id: enrollment.id,
                                                                }
                                                            )}
                                                            class="text-danger"
                                                            data-bs-toggle="tooltip"
                                                            data-bs-placement="bottom"
                                                            title=""
                                                            data-bs-original-title="Delete"
                                                            aria-label="Delete"
                                                        >
                                                            <i class="bi bi-trash-fill"></i>
                                                        </Link>{" "}
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {enrollments.data.length > 0 && (
                                <Pagination meta={enrollments.links} />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <Modal
                size=""
                show={show}
                onHide={() => {
                    setShow(false);
                }}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Tambah Enrollment</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={addEnrollments}>
                        {processing ? (
                            <div className="d-flex justify-content-center">
                                <i className="fa fa-spinner fa-spin"></i>
                            </div>
                        ) : (
                            <>
                                <div className="col-12">
                                    <label
                                        htmlFor="course"
                                        className="form-label"
                                    >
                                        {" "}
                                        User{" "}
                                    </label>
                                    {/* react-select */}

                                    {show && (
                                        <>
                                            <SelectDynamicData
                                                value={selectedUsers}
                                                onChange={onChangeUserSelect}
                                                startLoad={show}
                                                multi={true}
                                                table="users"
                                            />
                                        </>
                                    )}
                                </div>
                                <div className="col-12">
                                    <label
                                        htmlFor="course"
                                        className="form-label"
                                    >
                                        {" "}
                                        Kursus{" "}
                                    </label>
                                    {/* react-select */}

                                    {show && (
                                        <>
                                            <SelectDynamicData
                                                startLoad={show}
                                                value={selectedCourse}
                                                onChange={onChangeCourseSelect}
                                                multi={false}
                                                table="courses"
                                            />
                                        </>
                                    )}
                                </div>
                                <div className="col-12 mt-4">
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input form-control"
                                            type="checkbox"
                                            onChange={(e) => {
                                                setData({
                                                    ...data,
                                                    is_completed:
                                                        e.target.checked,
                                                });
                                            }}
                                            id="flexSwitchCheckDefault"
                                        />
                                        <label
                                            htmlFor="is_completed"
                                            className="form-label"
                                        >
                                            Completed
                                        </label>
                                    </div>
                                </div>
                            </>
                        )}
                        <div className="col-12 mt-4">
                            <button
                                disabled={processing}
                                type="submit"
                                className="btn btn-sm btn-dark"
                            >
                                {__("Tambah")}
                            </button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
