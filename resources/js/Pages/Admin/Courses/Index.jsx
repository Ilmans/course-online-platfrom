import React, { useCallback, useEffect, useState } from "react";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import Pagination from "../../../Components/Dashboard/Pagination";
import { Link, router } from "@inertiajs/react";
import { debounce } from "lodash";
function Index({ category, filters ,courses}) {
    const [dataCourses, setDataCourses] = useState(courses);
    const [saveFilters, setSaveFilters] = useState(filters);
    const [Loading, setLoading] = useState(false);

    const getDataCourses = (params) => {
        setLoading(true);
       
        router.reload({
            only: ["courses"],
            data: params,
            onSuccess: (result) => {
                setDataCourses(result.props.courses);
                setLoading(false);
            },
            preserveScroll: true,
            preserveState: true,
        });
    };
    // search
    const search = debounce(
        useCallback(
            (e) => {
                setSaveFilters({
                    ...saveFilters,
                    kw: e.target.value,
                });
            },
            [saveFilters]
        ),
        500
    );

    // useEffect(() => {
    //     if(dataCourses == undefined){

    //         getDataCourses();
    //     }
    // }, []);

    useEffect(() => {
        if (saveFilters != filters){

            getDataCourses(saveFilters);
        }
    }, [saveFilters]);
    return (
        <>
            <HeadSeo title="Semua Kursus" />
            <Toaster />
            <BreadCrumb
                page="Kursus"
                subpage="Semua Kursus"
                icon="bi bi-grid-1x2-fill"
            />

            <div className="card">
                <div className="card-header py-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-lg-3 col-md-6 me-auto">
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-search" />
                                </div>
                                <input
                                    onChange={search}
                                    defaultValue={saveFilters.kw}
                                    className="form-control ps-5"
                                    type="text"
                                    placeholder="search "
                                />
                            </div>
                        </div>
                        <div className="col-lg-2 col-6 col-md-3">
                            <select
                                onChange={(e) => {
                                    setSaveFilters({
                                        ...saveFilters,
                                        categorie: e.target.value,
                                    });
                                }}
                                className="form-select"
                            >
                                <option value="all">All category</option>
                                {category.map((item, index) => (
                                    <option key={index} value={item.id}>
                                        {" "}
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-lg-2 col-6 col-md-3">
                            <select
                                onChange={(e) => {
                                    setSaveFilters({
                                        ...saveFilters,
                                        sort: e.target.value,
                                    });
                                }}
                                className="form-select"
                            >
                                <option selected disabled>
                                    Sort by
                                </option>
                                <option value="newest">Terbaru</option>
                                <option value="price_low">
                                    Harga Terendah
                                </option>
                                <option value="price_high">
                                    Harga Tertinggi
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="card-body">
                    {Loading ? (
                        <div className="row mt-4 p-4 spinnerwrapper">
                            <i className="fa fa-spinner fa-spin fa-3x fa-fw" />
                        </div>
                    ) : (
                        <div className="product-grid">
                            <div className="row row-cols-1 row-cols-lg-4 row-cols-xl-4 row-cols-xxl-5 g-3">
                                <>
                                    {dataCourses.data.map((item, index) => (
                                        <div key={index} className="col">
                                            <div className="card border shadow-none mb-0">
                                                <div className="card-body text-center">
                                                    <img
                                                        src={item.thumbnail}
                                                        className="img-fluid mb-3"
                                                        alt=""
                                                    />
                                                    <h6 className="product-title">
                                                        {item.name}
                                                    </h6>
                                                    <p>
                                                        By{" "}
                                                        {
                                                            item.instructor
                                                                .first_name
                                                        }{" "}
                                                        {
                                                            item.instructor
                                                                .last_name
                                                        }
                                                    </p>
                                                    <small
                                                        className={`badge bg-${
                                                            item.status ===
                                                            "published"
                                                                ? "success"
                                                                : "warning"
                                                        } text-white`}
                                                    >
                                                        {item.status}
                                                    </small>
                                                    <div className="actions d-flex align-items-center justify-content-center gap-2 mt-3">
                                                        <Link
                                                            href={route(
                                                                "admin.course.review",
                                                                item.slug
                                                            )}
                                                            className="btn btn-sm btn-outline-primary"
                                                        >
                                                            <i className=" fa fa-eye" />{" "}
                                                            Review
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            </div>
                            {/*end row*/}
                        </div>
                    )}
                    {!Loading && (
                        <>
                            {dataCourses.data.length > 0 && (
                                <Pagination meta={dataCourses.links} />
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
