import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import FilterSection from "../FilterSection";
import RatingStar from "../RatingStar";

function Rating({ rating, loading, setSaveFilters,saveFilters }) {
  
    const [selectedRating, setSelectedRating] = useState(
        saveFilters.rating || null
    );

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

    // detect reset by saveFilters
    useEffect(() => {
        if (saveFilters.rating == null) {
            setSelectedRating(null);
        }
    }, [saveFilters.rating]);

    return (
        <FilterSection title="Rating">
            <ul className="rbt-sidebar-list-wrapper rating-list-check">
                {loading ? (
                    <></>
                ) : (
                    <>
                        {Object.keys(rating).map((item, index) => (
                            <li key={index} className={`rbt-check-group ${rating[item] == 0 ? "noactive" : ""}`}>
                                <input
                                    id={`cat-radio-${item}`}
                                    type="radio"
                                    name="rating"
                                    value={item}
                                    disabled={rating[item] == 0}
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
        </FilterSection>
    );
}

export default Rating;
