import React, { useCallback, useEffect } from "react";
import Admin from "../../../Layouts/Admin";
import HeadSeo from "../../../Components/HeadSeo";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import { Link, router, useForm } from "@inertiajs/react";
import NoData from "../../../Components/NoData";
import { __ } from "../../../Libs/Lang";
import Pagination from "../../../Components/Dashboard/Pagination";
import SelectDynamicData from "../../../Components/Dashboard/SelectDynamicData";
import Toaster from "../../../Components/Libs/Toaster";
import { Modal } from "react-bootstrap";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
function Index({ discounts }) {
    const [selectedCourseId, setSelectedCourseId] = React.useState(null);
    const [selectedOptions, setSelectedOptions] = React.useState(null);
    const [show, setShow] = React.useState(false);

    // add discount
    const [course, setCourse] = React.useState(null);
    const { data, setData, post, processing, errors } = useForm({
        course_id: null,
        percentage: 0,
        discount_end: null,
    });
    const storeDiscount = (e) => {
        e.preventDefault();
        post(route("admin.discount.store"), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setShow(false);
            },
        });
    };

    // filter by course
    useEffect(() => {
        if (selectedCourseId) {
            router.reload({
                data: {
                    course_id: selectedCourseId,
                },
                preserveScroll: true,
                preserveState: true,
            });
        }
    }, [selectedCourseId]);
    return (
        <>
            <HeadSeo title="Reviews" />
            <BreadCrumb page={"Kursus"} subpage="Diskon" />
            <Toaster />

            <div className="row">
                <div className="col-12 col-lg-9 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-2 col-md-6 me-auto">
                                    <h5 className="mb-0">Discounts</h5>
                                </div>
                                <div className="col-lg-2">
                                    <button
                                        onClick={() => setShow(true)}
                                        className="btn btn-sm btn-dark"
                                    >
                                        <i className="bi bi-plus" /> Buat Diskon
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Kursus</th>
                                            <th>Jumlah</th>
                                            <th>Tanggal Berakhir</th>
                                            <th>Dibuat Pada</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {discounts.data.length == 0 && (
                                            <tr>
                                                <td colSpan="6">
                                                    <NoData button={false} />
                                                </td>
                                            </tr>
                                        )}
                                        {discounts.data.map((discount) => (
                                            <tr key={discount.id}>
                                                <td>
                                                    <Link
                                                        href={route(
                                                            "admin.course.review",
                                                            discount.course.slug
                                                        )}
                                                    >
                                                        {discount.course.name}
                                                    </Link>
                                                </td>
                                                <td>{discount.percentage}</td>
                                                <td>{discount.discount_end}</td>

                                                <td>{discount.created_at}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-3 fs-6">
                                                        {/* <button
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
                                                                    </button> */}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <Pagination meta={discounts.links} />
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-3 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <h5 className="mb-0">Filter Kursus</h5>
                        </div>
                        <div className="card-body">
                            <form action="" className="row g-3">
                                <div className="col-12">
                                    <SelectDynamicData
                                        table="courses"
                                        startLoad={true}
                                        value={selectedOptions}
                                        defaultValue={selectedCourseId}
                                        onChange={(e) => {
                                            setSelectedOptions(e);
                                            setSelectedCourseId(e.value);
                                        }}
                                    />
                                </div>
                                <div className="col-12">
                                    <div className="d-grid">
                                        <button
                                            type="submit"
                                            className="btn btn-sm btn-primary"
                                        >
                                            {__("Reset")}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={show} onHide={() => setShow(false)}>
                <Modal.Header>
                    <Modal.Title>Tambah Diskon</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={storeDiscount}>
                        <div className="col-12">
                            <label htmlFor="" className="form-label">
                                Kursus
                            </label>
                            <SelectDynamicData
                                startLoad={show}
                                className="is-invalid"
                                value={course}
                                onChange={(e) => {
                                    setCourse(e);
                                    setData({ ...data, course_id: e.value });
                                }}
                                table="courses"
                                multi={false}
                            />
                            <div className="invalid-feedback text-danger text-muted">
                                {errors.course_id && errors.course_id}
                            </div>
                        </div>

                        <InputWithLabel
                            col={12}
                            label="Diskon (percent)"
                            errors={errors}
                            type={`number`}
                            value={data.percentage}
                            max={100}
                            name={`percentage`}
                            onChange={(e) => {
                                setData({
                                    ...data,
                                    percentage: e.target.value,
                                });
                            }}
                        />
                        <div className="col-12 mt-4">
                            <label htmlFor="" className="form-label">
                                Tanggal Berakhir
                            </label>
                            <input
                                name="discount_end"
                                onChange={(e) => {
                                    setData({
                                        ...data,
                                        discount_end: e.target.value,
                                    });
                                }}
                                type="date"
                                className={`form-control ${
                                    errors.discount_end && "is-invalid"
                                }`}
                            />
                            <div className="invalid-feedback">
                                {errors.discount_end && errors.discount_end}
                            </div>
                        </div>
                        <div className="col-12 mt-4">
                            <button
                                disabled={processing}
                                type="submit"
                                className="btn btn-sm btn-dark"
                            >
                                <i className="bi bi-plus" /> Buat Diskon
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
