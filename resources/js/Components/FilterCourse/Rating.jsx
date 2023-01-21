import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import FilterSection from "../FilterSection";
import RatingStar from "../RatingStar";

function Rating({ rating, loading, setSaveFilters,saveFilters }) {
    const [selectedRating, setSelectedRating] = useState(saveFilters.rating || null);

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
        <FilterSection title="Rating">
              <ul className="rbt-sidebar-list-wrapper rating-list-check">
                        {loading ? (
                            <></>
                        ) : (
                            <>
                                {Object.keys(rating).map((item, index) => (
                                    <li key={index} className="rbt-check-group">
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
        </FilterSection>
    );
}

export default Rating;
