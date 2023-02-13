import React, { useEffect, useState } from "react";
import FilterSection from "../FilterSection";

function FilterByLevels({ levels, setSaveFilters, loading, saveFilters }) {
    const [selectedLevels, setSelectedLevels] = useState(
        saveFilters.levels || null
    );

    const handleLevels = (e) => {

        let newlevels = selectedLevels;
        if (e.target.checked) {
            newlevels = e.target.value;
        } else {
            newlevels = null;
        }
        setSelectedLevels((selectedLevels) => newlevels);
        setSaveFilters((saveFilters) => ({
            ...saveFilters,
            levels: newlevels,
        }));
    };

    useEffect(() => {
        if (saveFilters.levels == null) {
            setSelectedLevels(null);
        }
    }, [saveFilters.levels]);
    return (
        <FilterSection title="Levels">
            <ul className="rbt-sidebar-list-wrapper lavels-list-check">
                <>
                    {Object.keys(levels).map((level, index) => (
                        <li
                            key={index}
                            className={`rbt-check-group ${
                                levels[level] == 0 ? "noactive" : ""
                            }`}
                        >
                            <input
                                id={`level-${level}`}
                                value={level}
                                onChange={handleLevels}
                                disabled={levels[level] == 0}
                                checked={selectedLevels == level}
                                type="checkbox"
                                name="lavels-list-1"
                            />
                            <label htmlFor={`level-${level}`}>
                                {level}
                                <span className="rbt-lable count">
                                    {levels[level]}
                                </span>
                            </label>
                        </li>
                    ))}
                </>
            </ul>
        </FilterSection>
    );
}

export default FilterByLevels;
