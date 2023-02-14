import React, { useCallback, useEffect } from "react";
import Admin from "../../../Layouts/Admin";
import HeadSeo from "../../../Components/HeadSeo";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import { Link, router, useForm } from "@inertiajs/react";
import RatingStar from "../../../Components/RatingStar";
import NoData from "../../../Components/NoData";
import { __ } from "../../../Libs/Lang";
import Pagination from "../../../Components/Dashboard/Pagination";
import { toast } from "react-toastify";
import Toaster from "../../../Components/Libs/Toaster";
import { debounce } from "lodash";
import FormReview from "../../User/Student/FormReview";
import { Modal } from "react-bootstrap";
function Index({ reviews, filters }) {
    const [saveParams, setSaveParams] = React.useState(filters);
    const [loading, setLoading] = React.useState(false);
    const reload = (data) => {
        setLoading(true);
        setTimeout(() => {
            router.reload({
                data: data,
                preserveScroll: true,

                onSuccess: () => {
                    setLoading(false);
                },
            });
        }, 500);
    };

    const debouncedSave = useCallback(
        debounce((nextValue) => reload(nextValue), 500),
        []
    );

    const changeParams = (e) => {
        const { name, value } = e.target;
        setSaveParams({ ...saveParams, [name]: value });
        debouncedSave({ ...saveParams, [name]: value });
    };

    const filter = (e) => {
        e.preventDefault();
        if (saveParams.destination && !saveParams.type) {
            toast.error("Pilih tipe review untuk filter destinasi");
        } else {
            reload(saveParams);
        }
    };

    // props for review form
    const [showPopup, setShowPopup] = React.useState(false);
    const { data, setData, put, processing } = useForm({
        review: "",
        rating: 0,
        id: 0,
    });
    const updatereview = (e) => {
        e.preventDefault();
        put(route("admin.review.update", data.id), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <>
            <HeadSeo title="Reviews" />
            <BreadCrumb page={"Reviews"} subpage="list" />
            <Toaster />

            <Modal show={showPopup} onHide={() => setShowPopup(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Review #{data.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={updatereview}>
                        <div className="col-12">
                            <label htmlFor="">Rating</label>
                            <div className="d-flex justify-content-center">
                                <input
                                    type="hidden"
                                    name="rating"
                                    value={data.rating}
                                />
                                <div className="rating">
                                    <i
                                        className={`fa fa-star ${
                                            data.rating >= 1 ? "" : "off"
                                        }`}
                                        onClick={() =>
                                            setData({ ...data, rating: 1 })
                                        }
                                    />
                                    <i
                                        className={`fa fa-star ${
                                            data.rating >= 2 ? "" : "off"
                                        }`}
                                        onClick={() =>
                                            setData({ ...data, rating: 2 })
                                        }
                                    />
                                    <i
                                        className={`fa fa-star ${
                                            data.rating >= 3 ? "" : "off"
                                        }`}
                                        onClick={() =>
                                            setData({ ...data, rating: 3 })
                                        }
                                    />
                                    <i
                                        className={`fa fa-star ${
                                            data.rating >= 4 ? "" : "off"
                                        }`}
                                        onClick={() =>
                                            setData({ ...data, rating: 4 })
                                        }
                                    />
                                    <i
                                        className={`fa fa-star ${
                                            data.rating >= 5 ? "" : "off"
                                        }`}
                                        onClick={() =>
                                            setData({ ...data, rating: 5 })
                                        }
                                    />
                                </div>
                            </div>
                            <label htmlFor="">Review</label>
                            <textarea
                                className="form-control"
                                name=""
                                id=""
                                cols="30"
                                rows="10"
                                onChange={(e) =>
                                    setData({ ...data, review: e.target.value })
                                }
                                value={data.review}
                            />
                        </div>
                        <div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn btn-primary mt-4"
                            >
                                {processing ? (
                                    <i className="fa fa-spinner fa-spin" />
                                ) : (
                                    "Update"
                                )}
                            </button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>

            <div className="row">
                <div className="col-12 col-lg-9 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-4 col-md-6 me-auto">
                                    <div className="ms-auto position-relative">
                                        <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                            <i className="bi bi-search" />
                                        </div>
                                        <input
                                            onChange={changeParams}
                                            value={saveParams.search}
                                            name="search"
                                            className="form-control ps-5"
                                            type="text"
                                            placeholder={__("Cari  review")}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>User</th>
                                            <th>Rating</th>
                                            <th>Review Ke</th>
                                            <th>Type</th>
                                            <th>Created At</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="6">
                                                    <div className="d-flex justify-content-center">
                                                        <i className="fas fa-spinner fa-spin fa-2x" />
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : (
                                            <>
                                                {reviews.data.length == 0 && (
                                                    <tr>
                                                        <td colSpan="6">
                                                            <NoData
                                                                button={false}
                                                            />
                                                        </td>
                                                    </tr>
                                                )}
                                                {reviews.data.map((review) => (
                                                    <tr key={review.id}>
                                                        <td>
                                                            <Link
                                                                href={route(
                                                                    "admin.user.edit",
                                                                    review.user
                                                                        .id
                                                                )}
                                                            >
                                                                {
                                                                    review.user
                                                                        .first_name
                                                                }{" "}
                                                                {
                                                                    review.user
                                                                        .last_name
                                                                }
                                                            </Link>
                                                        </td>
                                                        <td>
                                                            <RatingStar
                                                                rating={
                                                                    review.rating
                                                                }
                                                            />
                                                        </td>
                                                        <td>
                                                            <Link className="text-dark">
                                                                {review
                                                                    .reviewable
                                                                    .name
                                                                    ? review
                                                                          .reviewable
                                                                          .name
                                                                    : review
                                                                          .reviewable
                                                                          .username}
                                                            </Link>
                                                        </td>
                                                        <td>
                                                            <span className="badge rounded-pill bg-success">
                                                                {review.reviewable_type ==
                                                                "App\\Models\\Course"
                                                                    ? "Kursus"
                                                                    : "Instruktor"}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            {review.created_at}
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center gap-3 fs-6">
                                                                <button
                                                                    onClick={() => {
                                                                        setData(
                                                                            {
                                                                                ...data,
                                                                                review: review.review,
                                                                                rating: review.rating,
                                                                                id: review.id,
                                                                            }
                                                                        );

                                                                        setShowPopup(
                                                                            true
                                                                        );
                                                                    }}
                                                                    className="btn text-warning"
                                                                    data-bs-toggle="tooltip"
                                                                    data-bs-placement="bottom"
                                                                    title
                                                                    data-bs-original-title="View detail"
                                                                    aria-label="Views"
                                                                >
                                                                    <i className="bi bi-pencil-fill" />
                                                                </button>

                                                                <button
                                                                    onClick={() =>
                                                                        router.delete(
                                                                            route(
                                                                                "admin.review.destroy",
                                                                                review.id
                                                                            )
                                                                        )
                                                                    }
                                                                    className="btn text-danger"
                                                                    data-bs-toggle="tooltip"
                                                                    data-bs-placement="bottom"
                                                                    title
                                                                    data-bs-original-title="Delete"
                                                                    aria-label="Delete"
                                                                >
                                                                    <i className="bi bi-trash-fill" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <Pagination meta={reviews.links} />
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-3 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <h5 className="mb-0">Filter by</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={filter} className="row g-3">
                                <div className="col-12">
                                    <label className="form-label">
                                        Tujuan Review
                                    </label>
                                    <input
                                        defaultValue={
                                            saveParams.destination || ""
                                        }
                                        onChange={(e) => {
                                            setSaveParams({
                                                ...saveParams,
                                                destination: e.target.value,
                                            });
                                        }}
                                        type="text"
                                        name="destination"
                                        className="form-control"
                                        placeholder={__("Tujuan Review")}
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="form-label">
                                        Type Review
                                    </label>
                                    <select
                                        onChange={(e) => {
                                            setSaveParams({
                                                ...saveParams,
                                                type: e.target.value,
                                            });
                                        }}
                                        defaultValue={saveParams.type || ""}
                                        name="type"
                                        className="form-select"
                                    >
                                        <option value="" disabled>
                                            Pilih type
                                        </option>
                                        <option value="course">Kursus</option>
                                        <option value="instructor">
                                            Instruktor
                                        </option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Rating</label>
                                    <select
                                        defaultValue={saveParams.rating || ""}
                                        onChange={(e) => {
                                            setSaveParams({
                                                ...saveParams,
                                                rating: e.target.value,
                                            });
                                        }}
                                        name="rating"
                                        className="form-select"
                                    >
                                        <option value="" disabled>
                                            Pilih rating
                                        </option>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                    </select>
                                </div>

                                <div className="col-12">
                                    <div className="d-grid">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            Filter Review
                                        </button>
                                        <a
                                            href={route("admin.reviews")}
                                            type="submit"
                                            className="btn btn-secondary mt-4"
                                        >
                                            Reset filter
                                        </a>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
