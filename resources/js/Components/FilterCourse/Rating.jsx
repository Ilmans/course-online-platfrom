import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import RatingStar from "../RatingStar";

function Rating({ rating, loading, setSaveFilters }) {
    const [selectedRating, setSelectedRating] = useState(null);

    const handleSelectRating = (e) => {
        let newSelectedRating = selectedRating;
        newSelectedRating = e.target.value;
        setSelectedRating((prev) => newSelectedRating);
        setSaveFilters((prev) => {
            return {
                ...prev,
                rating: newSelectedRating,
            };
        });
    };

    return (
        <>
            {/* Start Widget Area  */}
            <div className="rbt-single-widget rbt-widget-rating">
                <div className="inner">
                    <h4 className="rbt-widget-title">Ratings</h4>
                    <ul className="rbt-sidebar-list-wrapper rating-list-check">
                        {loading ? (
                            <></>
                        ) : (
                            <>
                                {Object.keys(rating).map((item, index) => (
                                    <li className="rbt-check-group">
                                        <input
                                            id={`cat-radio-${item}`}
                                            type="radio"
                                            name="rating"
                                            value={item}
                                            onChange={handleSelectRating}
                                            checked={selectedRating == item}
                                        />
                                        <label htmlFor={`cat-radio-${item}`}>
                                            <RatingStar rating={item} />
                                            ke atas
                                            <span className="rbt-lable count">
                                                {rating[item]}
                                            </span>
                                        </label>
                                    </li>
                                ))}
                            </>
                        )}
                    </ul>
                </div>
            </div>
            {/* End Widget Area  */}
        </>
    );
}

export default Rating;
