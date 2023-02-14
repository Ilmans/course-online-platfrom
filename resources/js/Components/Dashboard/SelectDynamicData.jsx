import axios from "axios";
import { debounce } from "lodash";
import React, { useCallback, useEffect, useState } from "react";
import Select from "react-select";

function SelectDynamicData({
    table = "users",
    startLoad = false,
    multi = false,
    ...props
}) {
    const [options, setOptions] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [processFirstLoad, setProcessFirstLoad] = useState(false);
    const [processNextLoad, setProcessNextLoad] = useState(false);
    const [processSearch, setProcessSearch] = useState(false);

    const url = {
        users: route("admin.ajax.users"),
        courses: route("admin.ajax.courses"),
    };

    const getData = (params = {}) => {
        axios
            .get(url[table], {
                params: params,
            })
            .then((res) => {
                const data = formatData(res.data);
                setTotalPages(res.data.last_page);
                setOptions([...options, ...data]);
                setCurrentPage(currentPage + 1);
                setProcessFirstLoad(false);
                setProcessNextLoad(false);
                setProcessSearch(false);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        if (startLoad) {
            setProcessFirstLoad(true);
            getData();
        }
    }, [startLoad]);

    useEffect(() => {
        if (processNextLoad) {
            const newValue = {
                value: "",
                label: "Loading...",
            };
            setOptions([...options, newValue]);
        }
    }, [processNextLoad]);

    const onScrollEnd = () => {
        if (currentPage < totalPages) {
            setProcessNextLoad(true);
            setTimeout(() => {
                getData({ page: currentPage });
            }, 1000);
        }
    };

    const search = useCallback(
        debounce((value) => {
            setProcessSearch(true);
            setCurrentPage(1);
            getData({ search: value });
        }, 500),
        []
    );

    const formatData = ({ data }) => {
        return data.map((item) => {
            return {
                value: item.id,
                label:
                    table === "users"
                        ? item.first_name + " " + item.last_name
                        : item.name,
            };
        });
    };

    return (
        <>
            {processFirstLoad ? (
                <select className="form-control">
                    <option selected value="" disabled>
                        Loading...
                    </option>
                </select>
            ) : (
                <Select
                    {...props}
                    onInputChange={search}
                    onMenuScrollToBottom={onScrollEnd}
                    isMulti={multi}
                    options={options}
                />
            )}
        </>
    );
}

export default SelectDynamicData;
