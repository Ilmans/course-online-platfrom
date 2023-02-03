import React, { useState } from "react";

function Video({ videos }) {
    const [idShow, setIdShow] = useState(0);
    return (
        <>
            {videos.map((video, index) => (
                <div key={index}>
                    <div className="single-video-list">
                        <div className="left">
                            <p>{index + 1}.</p>
                            <a href="#">{video.title} </a>
                        </div>
                        <div className="right">
                            {/* show button */}
                            <button
                                onClick={() => setIdShow(idShow == video.id ? 0 : video.id)}
                                className="btn btn-transparent"
                            >
                                <i className="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>
                    <table
                        className={`table table-bordered table-information ${
                            idShow == video.id ? "active" : ""
                        }`}
                    >
                        <thead>
                            <tr>
                                <th scope="col">Pengaturan</th>
                                <th scope="col">Deskripsi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value=""
                                            checked={video.is_preview}
                                            id="flexCheckDefault"
                                        />
                                        <label
                                            className="form-check-label"
                                            for="flexCheckDefault"
                                        >
                                            Izinkan Sebagai Preview
                                        </label>
                                    </div>
                                    <p>Duration : {video.duration}</p>
                                </td>
                                <td>
                                    <textarea
                                        className="form-control"
                                        id="exampleFormControlTextarea1"
                                        rows="3"
                                        value={video.description}
                                    ></textarea>
                                </td>
                            </tr>
                        </tbody>
                        {/* toggle */}
                    </table>
                </div>
            ))}
        </>
    );
}

export default Video;
