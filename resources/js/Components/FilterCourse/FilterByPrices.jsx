import React, { useEffect, useState } from "react";
import { __ } from "../../Libs/Lang";
import FilterSection from "../FilterSection";

function FilterByPrices({ prices, setSaveFilters, loading,saveFilters }) {
    const [selectedPrices, setSelectedPrices] = useState(saveFilters.prices || null);

    const handlePrices = (e) => {
        let newprices = selectedPrices;
        if (e.target.checked) {
            newprices = e.target.value;
        } else {
            newprices = null;
        }
        setSelectedPrices((selectedPrices) => newprices);
        setSaveFilters((saveFilters) => ({
            ...saveFilters,
            prices: newprices,
        }));
    };

    useEffect(() => {
        if (saveFilters.prices == null) {
            setSelectedPrices(null);
        }
    }, [saveFilters.prices]);
    return (
        <>
            <FilterSection title={__("Harga")}>
                <ul className="rbt-sidebar-list-wrapper prices-list-check">
                  
                        <>
                            {Object.keys(prices).map((price, index) => (
                                <li key={index} className={`rbt-check-group ${prices[price] == 0 ? "noactive" : ""}`}>
                                    <input
                                        id={price}
                                        type="checkbox"
                                        value={price}
                                        disabled={prices[price] == 0}
                                        onChange={handlePrices}
                                        checked={selectedPrices == price}
                                        name="prices"
                                    />
                                    <label htmlFor={price}>
                                        {price}{" "}
                                        <span className="rbt-lable count">
                                            {prices[price]}
                                        </span>
                                    </label>
                                </li>
                            ))}
                        </>
                
                </ul>
            </FilterSection>
        </>
    );
}

export default FilterByPrices;
