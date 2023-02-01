import React, { useEffect, useState } from "react";
import Select from "react-select";

function Categories({ data, setData, categories }) {
    const [options, setOptions] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(data.category);
    const [selectedSubcategories, setSelectedSubcategories] = useState([]);

    // convert categories to select options
    useEffect(() => {
        const options = categories.map((category) => ({
            value: category.id,
            label: category.name,
        }));
        setOptions(options);
    }, [categories]);

    // get subcategories when category changed
    useEffect(() => {
        setSelectedSubcategories([]);
        if (selectedCategory) {
            const selected = categories.find(
                (category) => category.id === selectedCategory
            );
            const subcategories = selected.children.map((subcategory) => ({
                value: subcategory.id,
                label: subcategory.name,
            }));
            setSubCategories(subcategories);
        }
    }, [selectedCategory]);

    // convert old course subcategories to select options
    useEffect(() => {
        const value = data.subcategories.map((subcategory) => ({
            value: subcategory.id,
            label: subcategory.name,
        }));
        console.log(value);
        setSelectedSubcategories(value);
    }, [data.subcategories]);

    // convert new subcategories to select options and set data
    const handleSubcategoreischanged = (value) => {
        setSelectedSubcategories(value);
        const crateIdAndNameFromValue = value.map((subcategory) => ({
            id: subcategory.value,
            name: subcategory.label,
        }));
       setData((data) => ({
            ...data,
            subcategories: crateIdAndNameFromValue,
        }));
    };
    return (
        <>
            <div className="col-6">
                <Select
                    options={options}
                    placeholder="Pilih kategori"
                    value={options.find(
                        (option) => option.value === selectedCategory
                    )}
                    onChange={(value) => {
                        setSelectedCategory(value.value);
                        setData((data) => ({
                            ...data,
                            category: value.value,
                        }));
                    }}
                />
            </div>
            <div className="col-6">
                <Select
                    options={subCategories}
                    placeholder="Pilih sub kategori"
                    isMulti
                    onChange={handleSubcategoreischanged}
                    value={selectedSubcategories}
                />
            </div>
        </>
    );
}

export default Categories;
