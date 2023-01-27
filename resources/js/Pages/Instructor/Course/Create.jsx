import React from "react";
import App from "@/Layouts/App";
import { Link } from "@inertiajs/react";

function Create() {
    return (
        <>
            <div className="container ">
                <div className="wrapper-ins">
                    <div className=" sidebar-wizard">
                        <div className="menu-wizard">
                            <h5>Informasi Kursus</h5>
                            <ul>
                                <li>Halaman awal kursus</li>
                                <li>Deskripsi</li>
                                <li>Thumbnail</li>
                                <li>Video</li>
                                <li>Tag</li>
                                <li>Level</li>
                                <li>Kategori</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-9 ">
                        <div className="wrapper-form">
                            <div className="wrapper-form-header">sfdasdf</div>
                            <div className="wrapper-form-body">
                                <div className="">
                                    <label htmlFor="title">Judul Kursus</label>
                                    <input
                                        type="text"
                                        className="mt-3"
                                        name="title"
                                        id="title"
                                    />
                                    <label className="mt-4" htmlFor="about"> Singkat Tentang Kursus</label>
                                    <textarea className="mt-3" name="about" id="about" cols="20" rows="2"></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Create.layout = (page) => <App children={page} footer={false} />;
export default Create;
