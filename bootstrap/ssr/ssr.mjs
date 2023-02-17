import * as jsxRuntime from "react/jsx-runtime.js";
import React, { useEffect, useState, useCallback, useRef, useMemo, useReducer, forwardRef, useImperativeHandle, Fragment as Fragment$1 } from "react";
import { usePage, Link, router, Head, useForm, createInertiaApp } from "@inertiajs/react";
import Popup from "reactjs-popup";
import { toast, ToastContainer } from "react-toastify";
import require$$0 from "apexcharts/dist/apexcharts.common.js";
import PropTypes from "prop-types";
import { Modal, Alert } from "react-bootstrap";
import videojs from "video.js";
import ReactQuill from "react-quill";
import axios from "axios";
import Select from "react-select";
import route$1 from "ziggy-js";
import Skeleton from "react-loading-skeleton";
import require$$1 from "react-dom";
import Slider from "react-slick";
import { fromEvent } from "file-selector";
import accepts from "attr-accept";
import "react-draggable";
import ReactSignatureCanvas from "react-signature-canvas";
import createServer from "@inertiajs/react/server";
import ReactDOMServer from "react-dom/server.js";
const Fragment = jsxRuntime.Fragment;
const jsx = jsxRuntime.jsx;
const jsxs = jsxRuntime.jsxs;
const admin = "";
const adminLightTheme = "";
const adminHeaderColors = "";
const adminDarkTheme = "";
const bootstrapExtended = "";
function Logo({ classname = "" }) {
  const { config } = usePage().props;
  return /* @__PURE__ */ jsx("div", { className: `logo logo-icon ${classname}`, children: /* @__PURE__ */ jsx(Link, { href: route("home"), children: /* @__PURE__ */ jsx(
    "img",
    {
      src: `/images/logo/${config.site_logo}`,
      alt: "Education Logo Images"
    }
  ) }) });
}
function __(key, replace = {}) {
  const { language } = usePage().props;
  var translation = language[key] ? language[key] : key;
  Object.keys(replace).forEach(function(key2) {
    translation = translation.replace(":" + key2, replace[key2]);
  });
  return translation;
}
function Aside$1({
  setSidebarHovered,
  setSidebarToggled,
  sidebarHovered,
  sidebarToggled
}) {
  const { config } = usePage().props;
  return /* @__PURE__ */ jsxs(
    "aside",
    {
      onMouseEnter: () => setSidebarHovered(true),
      onMouseLeave: () => setSidebarHovered(false),
      className: "sidebar-wrapper",
      "data-simplebar": "true",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "sidebar-header", children: [
          /* @__PURE__ */ jsx("div", {}),
          /* @__PURE__ */ jsx(
            "div",
            {
              style: {
                cursor: "pointer"
              },
              onClick: () => {
                router.get(route("admin.dashboard"));
              },
              children: /* @__PURE__ */ jsx("h4", { className: "logo-text", children: config.site_name })
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => setSidebarToggled(!sidebarToggled),
              className: "toggle-icon ms-auto",
              children: [
                " ",
                /* @__PURE__ */ jsx("i", { className: "bi bi-list" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("ul", { className: "metismenu ", id: "menu", children: [
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.dashboard") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.dashboard"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-house-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: "Dashboard" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxs(
            "li",
            {
              onClick: (e) => {
                const ul = e.target.closest("li").querySelector("ul");
                if (ul) {
                  ul.classList.toggle("d-none");
                }
              },
              children: [
                /* @__PURE__ */ jsxs(Link, { href: "javascript:;", className: "has-arrow", children: [
                  /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi  bi-book-half" }) }),
                  /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Kursus") })
                ] }),
                /* @__PURE__ */ jsxs("ul", { className: "d-none", children: [
                  /* @__PURE__ */ jsxs(
                    "li",
                    {
                      className: route().current("admin.courses.categories") ? "mm-active" : "",
                      children: [
                        " ",
                        /* @__PURE__ */ jsxs(Link, { href: route("admin.courses.categories"), children: [
                          /* @__PURE__ */ jsx("i", { className: "fa fa-list" }),
                          __("Kategori")
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "li",
                    {
                      className: route().current("admin.courses") ? "mm-active" : "",
                      children: [
                        " ",
                        /* @__PURE__ */ jsxs(Link, { href: route("admin.courses"), children: [
                          /* @__PURE__ */ jsx("i", { className: "fa fa-book" }),
                          __("Semua Kursus")
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "li",
                    {
                      className: route().current("admin.enrollments") ? "mm-active" : "",
                      children: [
                        " ",
                        /* @__PURE__ */ jsxs(Link, { href: route("admin.enrollments"), children: [
                          /* @__PURE__ */ jsx("i", { className: "fa fa-graduation-cap" }),
                          __("Enrollments")
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "li",
                    {
                      className: route().current("admin.discounts") ? "mm-active" : "",
                      children: [
                        " ",
                        /* @__PURE__ */ jsxs(Link, { href: route("admin.discounts"), children: [
                          /* @__PURE__ */ jsx("i", { className: "fa fa-percent" }),
                          __("Diskon")
                        ] })
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsx("li", { className: "menu-label", children: __("Transaksi") }),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.transactions") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.transactions"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-credit-card-2-front-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Daftar Transaksi") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.reviews") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.reviews"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-star-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Reviews") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.payments") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.payments"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "fas fa-money-bill-wave" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Pembayaran Manual") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.payouts") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.payouts"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-cash-stack" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Request Penarikan") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: route().current("admin.users") ? "mm-active" : "",
              children: /* @__PURE__ */ jsxs(Link, { href: route("admin.users"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-people-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Daftar Pengguna") })
              ] })
            }
          ),
          /* @__PURE__ */ jsxs(
            "li",
            {
              onClick: (e) => {
                const ul = e.target.closest("li").querySelector("ul");
                if (ul) {
                  ul.classList.toggle("d-none");
                }
              },
              children: [
                /* @__PURE__ */ jsxs(Link, { href: "#", className: "has-arrow", children: [
                  /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "fa fa-cog" }) }),
                  /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Pengaturan") })
                ] }),
                /* @__PURE__ */ jsxs(
                  "ul",
                  {
                    className: `${route().current("admin.settings") || route().current("admin.settings.third_party") ? "" : "d-none"}`,
                    children: [
                      /* @__PURE__ */ jsx(
                        "li",
                        {
                          className: route().current("admin.pages") ? "mm-active" : "",
                          children: /* @__PURE__ */ jsxs(Link, { href: route("admin.pages"), children: [
                            /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "fa fa-file" }) }),
                            /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Halaman") })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "li",
                        {
                          className: route().current("admin.settings.third_party") ? "mm-active" : "",
                          children: /* @__PURE__ */ jsxs(Link, { href: route("admin.settings.third_party"), children: [
                            /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "fa fa-user-shield" }) }),
                            /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Pihak Ketiga") })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "li",
                        {
                          className: route().current("admin.settings") ? "mm-active" : "",
                          children: /* @__PURE__ */ jsxs(Link, { href: route("admin.settings"), children: [
                            /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "fa fa-wrench" }) }),
                            /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Pengaturan Umum") })
                          ] })
                        }
                      )
                    ]
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
function Header$2({ sidebarToggled, setSidebarToggled }) {
  const { user } = usePage().props;
  return /* @__PURE__ */ jsx("header", { className: "top-header", children: /* @__PURE__ */ jsxs("nav", { className: "navbar navbar-expand gap-3 align-items-center", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        onClick: () => {
          setSidebarToggled(!sidebarToggled);
        },
        className: "mobile-toggle-icon fs-3",
        children: /* @__PURE__ */ jsx("i", { className: "bi bi-list" })
      }
    ),
    /* @__PURE__ */ jsxs("form", { className: "searchbar", children: [
      /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon ms-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
      /* @__PURE__ */ jsx(
        "input",
        {
          readOnly: true,
          className: "form-control",
          type: "text",
          placeholder: "Type here to search"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-close-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-x-lg" }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "top-navbar-right ms-auto", children: /* @__PURE__ */ jsxs("ul", { className: "navbar-nav align-items-center", children: [
      /* @__PURE__ */ jsx("li", { className: "nav-item search-toggle-icon", children: /* @__PURE__ */ jsx("a", { className: "nav-link", href: "#", children: /* @__PURE__ */ jsx("div", { className: true, children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }) }) }),
      /* @__PURE__ */ jsx("li", { className: "nav-item dropdown dropdown-large", children: /* @__PURE__ */ jsx(
        "a",
        {
          className: "nav-link dropdown-toggle dropdown-toggle-nocaret",
          href: "#",
          "data-bs-toggle": "dropdown",
          children: /* @__PURE__ */ jsx("div", { className: "notifications", children: /* @__PURE__ */ jsx("i", { className: "bi bi-bell-fill" }) })
        }
      ) }),
      /* @__PURE__ */ jsxs("li", { className: "nav-item dropdown dropdown-user-setting", children: [
        /* @__PURE__ */ jsx(
          "a",
          {
            className: "nav-link dropdown-toggle dropdown-toggle-nocaret",
            href: "#",
            "data-bs-toggle": "dropdown",
            children: /* @__PURE__ */ jsx("div", { className: "user-setting d-flex align-items-center", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: user.image,
                className: "user-img",
                alt: ""
              }
            ) })
          }
        ),
        /* @__PURE__ */ jsxs("ul", { className: "dropdown-menu dropdown-menu-end", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { className: "dropdown-item", href: "#", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: user.image,
                alt: "",
                className: "rounded-circle",
                width: 54,
                height: 54
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "ms-3", children: [
              /* @__PURE__ */ jsxs("h6", { className: "mb-0 dropdown-user-name", children: [
                user.first_name,
                " ",
                user.last_name
              ] }),
              /* @__PURE__ */ jsx("small", { className: "mb-0 dropdown-user-designation text-secondary", children: user.email })
            ] })
          ] }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("hr", { className: "dropdown-divider" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "dropdown-item",
              href: route("user.show", user.username),
              children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
                /* @__PURE__ */ jsx("div", { className: true, children: /* @__PURE__ */ jsx("i", { className: "bi bi-person-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "ms-3", children: /* @__PURE__ */ jsx("span", { children: "Profile" }) })
              ] })
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "dropdown-item",
              href: route("user.settings"),
              children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
                /* @__PURE__ */ jsx("div", { className: true, children: /* @__PURE__ */ jsx("i", { className: "bi bi-gear-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "ms-3", children: /* @__PURE__ */ jsx("span", { children: "Setting" }) })
              ] })
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("hr", { className: "dropdown-divider" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "button",
            {
              className: "dropdown-item",
              onClick: () => {
                router.post(route("logout"));
              },
              children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
                /* @__PURE__ */ jsx("div", { className: true, children: /* @__PURE__ */ jsx("i", { className: "bi bi-lock-fill" }) }),
                /* @__PURE__ */ jsx("div", { className: "ms-3", children: /* @__PURE__ */ jsx("span", { children: "Logout" }) })
              ] })
            }
          ) })
        ] })
      ] })
    ] }) })
  ] }) });
}
function Admin({ children }) {
  const [sidebarHovered, setSidebarHovered] = React.useState(false);
  const [sidebarToggled, setSidebarToggled] = React.useState(false);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `wrapper ${sidebarToggled ? "toggled" : ""} ${sidebarHovered ? "sidebar-hovered" : ""}`,
      children: [
        /* @__PURE__ */ jsx(
          Header$2,
          {
            sidebarToggled,
            setSidebarToggled
          }
        ),
        /* @__PURE__ */ jsx(
          Aside$1,
          {
            setSidebarHovered,
            setSidebarToggled,
            sidebarHovered,
            sidebarToggled
          }
        ),
        /* @__PURE__ */ jsx("main", { className: "page-content", children })
      ]
    }
  );
}
function HeadSeo({ title, image = null }) {
  const { config } = usePage().props;
  return /* @__PURE__ */ jsxs(Head, { children: [
    /* @__PURE__ */ jsx("title", { children: title ? `${__(title)} | ${config.site_name}` : config.site_name }),
    /* @__PURE__ */ jsx("meta", { name: "description", content: config.site_description }),
    /* @__PURE__ */ jsx("meta", { name: "keywords", content: config.site_keywords }),
    /* @__PURE__ */ jsx("meta", { name: "author", content: config.site_author }),
    /* @__PURE__ */ jsx("link", { rel: "shortcut icon", href: "../../public/favicon.ico" }),
    /* @__PURE__ */ jsx("meta", { name: "robots", content: "index, follow" }),
    /* @__PURE__ */ jsx("meta", { name: "googlebot", content: "index, follow" }),
    /* @__PURE__ */ jsx("meta", { name: "google", content: "notranslate" }),
    /* @__PURE__ */ jsx("meta", { name: "google-site-verification", content: "" }),
    /* @__PURE__ */ jsx("meta", { name: "msvalidate.01", content: "" }),
    /* @__PURE__ */ jsx(
      "meta",
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        property: "og:image",
        content: image ? image : config.site_logo
      }
    )
  ] });
}
function BreadCrumb({ page: page2, subpage, icon }) {
  return /* @__PURE__ */ jsxs("div", { className: "page-breadcrumb d-none d-sm-flex align-items-center mb-3", children: [
    /* @__PURE__ */ jsx("div", { className: "breadcrumb-title pe-3", children: __(page2) }),
    /* @__PURE__ */ jsx("div", { className: "ps-3", children: /* @__PURE__ */ jsx("nav", { "aria-label": "breadcrumb", children: /* @__PURE__ */ jsxs("ol", { className: "breadcrumb mb-0 p-0", children: [
      /* @__PURE__ */ jsx("li", { className: "breadcrumb-item", children: /* @__PURE__ */ jsx("i", { className: icon }) }),
      /* @__PURE__ */ jsx("li", { className: "breadcrumb-item ", "aria-current": "page", children: __(subpage) })
    ] }) }) })
  ] });
}
function Pagination$1({ meta }) {
  return /* @__PURE__ */ jsx("nav", { className: "float-end mt-0", "aria-label": "Page navigation", children: /* @__PURE__ */ jsx("ul", { className: "pagination", children: meta.map((link, index2) => /* @__PURE__ */ jsx(
    "li",
    {
      "aria-label": link.label,
      className: `page-item ${link.active ? "active" : ""}  ${link.url === null ? "disabled" : ""}`,
      children: /* @__PURE__ */ jsx(
        Link,
        {
          href: link.url,
          className: "page-link",
          dangerouslySetInnerHTML: { __html: link.label }
        }
      )
    },
    index2
  )) }) });
}
function ButtonWithConfirm({
  title,
  children,
  text,
  onConfirm,
  disabled,
  textConfirm = "Konfirmasi"
}) {
  return /* @__PURE__ */ jsx(Popup, { trigger: children, modal: true, position: "top center", nested: true, children: (close) => /* @__PURE__ */ jsx("div", { className: "popup-need-confirm", children: /* @__PURE__ */ jsxs("div", { className: "popup-content", children: [
    /* @__PURE__ */ jsxs("div", { className: "header title", children: [
      __(title),
      " "
    ] }),
    /* @__PURE__ */ jsx("button", { className: "close-btn", onClick: close, children: "×" }),
    /* @__PURE__ */ jsx("div", { className: "body", children: /* @__PURE__ */ jsx("p", { children: __(text) }) }),
    /* @__PURE__ */ jsxs("div", { className: "footer", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            close();
          },
          className: "btn btn-danger",
          children: __("Batal")
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "btn btn-secondary",
          onClick: () => {
            onConfirm();
            close();
          },
          children: __(textConfirm)
        }
      )
    ] })
  ] }) }) });
}
const ReactToastify = "";
function Toaster({
  positon = "bottom-right",
  autoClose = 3e3,
  hideProgressBar = false,
  newestOnTop = false,
  draggable = true,
  pauseOnHover = true
}) {
  const { flash } = usePage().props;
  useEffect(() => {
    if (flash != null) {
      let type = flash.type == "danger" ? "error" : flash.type;
      toast[type](flash.message);
    }
  }, [flash]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    ToastContainer,
    {
      position: positon,
      autoClose,
      hideProgressBar,
      newestOnTop,
      draggable,
      pauseOnHover
    }
  ) });
}
function Categories$2({ categories, parents }) {
  const { data, setData, processing, post, errors } = useForm({
    name: "",
    parent_id: 0
  });
  const submit = (e) => {
    e.preventDefault();
    post(route("admin.courses.categories.store"), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Categories" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(
      BreadCrumb,
      {
        page: "Kursus",
        subpage: "Kategori",
        icon: "bi bi-grid-1x2-fill"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("h6", { className: "mb-0", children: [
        __("Tambah Kursus Kategori"),
        " "
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "row", children: [
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4 d-flex", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none w-100", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: submit,
            className: "row g-3 needs-validations",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
                /* @__PURE__ */ jsx("label", { className: "form-label", children: "Name" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    value: data.name,
                    onChange: (e) => setData({
                      ...data,
                      name: e.target.value
                    }),
                    type: "text",
                    className: `form-control ${errors.name ? "is-invalid" : ""}`,
                    placeholder: "Category name"
                  }
                ),
                errors.name && /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.name })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
                /* @__PURE__ */ jsx("label", { className: "form-label", children: "Parent" }),
                /* @__PURE__ */ jsxs(
                  "select",
                  {
                    onChange: (e) => {
                      setData({
                        ...data,
                        parent_id: e.target.value
                      });
                    },
                    className: "form-select",
                    children: [
                      /* @__PURE__ */ jsxs("option", { selected: true, value: 0, children: [
                        " ",
                        __("Tanpa Parent"),
                        " "
                      ] }),
                      parents.map((category) => /* @__PURE__ */ jsxs("option", { value: category.id, children: [
                        " ",
                        category.name,
                        " "
                      ] }))
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
                "button",
                {
                  disabled: processing,
                  type: "submit",
                  className: "btn btn-primary",
                  children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : /* @__PURE__ */ jsx(Fragment, { children: __(
                    "Tambah Kategori"
                  ) })
                }
              ) }) })
            ]
          }
        ) }) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-8 d-flex", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none w-100", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
            /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "ID" }),
              /* @__PURE__ */ jsx("th", { children: "Parent" }),
              /* @__PURE__ */ jsx("th", { children: "Name" }),
              /* @__PURE__ */ jsx("th", { children: "Action" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: categories.data.map(
              (category, i) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("td", { children: i + 1 }),
                /* @__PURE__ */ jsx("td", { children: category.parent ? category.parent.name : "-" }),
                /* @__PURE__ */ jsx("td", { children: category.name }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center gap-3 fs-6", children: /* @__PURE__ */ jsx(
                  ButtonWithConfirm,
                  {
                    title: "Hapus",
                    text: "Apakah anda yakin ingin menghapus kategori ini?",
                    onConfirm: () => {
                      router.delete(
                        route(
                          "admin.courses.categories.destroy",
                          category.id
                        )
                      );
                    },
                    children: /* @__PURE__ */ jsx("i", { className: "bi bi-trash-fill text-danger" })
                  }
                ) }) })
              ] })
            ) })
          ] }) }),
          categories.links && /* @__PURE__ */ jsx(Pagination$1, { meta: categories.links })
        ] }) }) })
      ] }) })
    ] })
  ] });
}
Categories$2.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Categories$2
}, Symbol.toStringTag, { value: "Module" }));
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var reactApexcharts_min = {};
var _default;
Object.defineProperty(reactApexcharts_min, "__esModule", { value: true });
var _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
  return typeof e;
} : function(e) {
  return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
}, _extends = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var n in r)
      Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
  }
  return e;
}, _createClass = function() {
  function n(e, t) {
    for (var r = 0; r < t.length; r++) {
      var n2 = t[r];
      n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(e, n2.key, n2);
    }
  }
  return function(e, t, r) {
    return t && n(e.prototype, t), r && n(e, r), e;
  };
}(), _apexcharts = require$$0, _apexcharts2 = _interopRequireDefault(_apexcharts), _react = React, _react2 = _interopRequireDefault(_react), _propTypes = PropTypes, _propTypes2 = _interopRequireDefault(_propTypes);
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : { default: e };
}
function _defineProperty$2(e, t, r) {
  return t in e ? Object.defineProperty(e, t, { value: r, enumerable: true, configurable: true, writable: true }) : e[t] = r, e;
}
function _objectWithoutProperties$1(e, t) {
  var r = {};
  for (var n in e)
    0 <= t.indexOf(n) || Object.prototype.hasOwnProperty.call(e, n) && (r[n] = e[n]);
  return r;
}
function _classCallCheck(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function _possibleConstructorReturn(e, t) {
  if (!e)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !t || "object" != typeof t && "function" != typeof t ? e : t;
}
function _inherits(e, t) {
  if ("function" != typeof t && null !== t)
    throw new TypeError("Super expression must either be null or a function, not " + typeof t);
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, enumerable: false, writable: true, configurable: true } }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t);
}
window.ApexCharts = _apexcharts2.default;
var Charts = function() {
  function r(e) {
    _classCallCheck(this, r);
    var t = _possibleConstructorReturn(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this, e));
    return _react2.default.createRef ? t.chartRef = _react2.default.createRef() : t.setRef = function(e2) {
      return t.chartRef = e2;
    }, t.chart = null, t;
  }
  return _inherits(r, _react.Component), _createClass(r, [{ key: "render", value: function() {
    var e = this.props, t = (e.type, e.height, e.width, e.series, e.options, _objectWithoutProperties$1(e, ["type", "height", "width", "series", "options"]));
    return _react2.default.createElement("div", _extends({ ref: _react2.default.createRef ? this.chartRef : this.setRef }, t));
  } }, { key: "componentDidMount", value: function() {
    var e = _react2.default.createRef ? this.chartRef.current : this.chartRef;
    this.chart = new _apexcharts2.default(e, this.getConfig()), this.chart.render();
  } }, { key: "getConfig", value: function() {
    var e = this.props, t = e.type, r2 = e.height, n = e.width, o = e.series, i = e.options, a = { chart: { type: t, height: r2, width: n }, series: o };
    return this.extend(i, a);
  } }, { key: "isObject", value: function(e) {
    return e && "object" === (void 0 === e ? "undefined" : _typeof(e)) && !Array.isArray(e) && null != e;
  } }, { key: "extend", value: function(t, r2) {
    var n = this;
    "function" != typeof Object.assign && (Object.assign = function(e) {
      if (null == e)
        throw new TypeError("Cannot convert undefined or null to object");
      for (var t2 = Object(e), r3 = 1; r3 < arguments.length; r3++) {
        var n2 = arguments[r3];
        if (null != n2)
          for (var o2 in n2)
            n2.hasOwnProperty(o2) && (t2[o2] = n2[o2]);
      }
      return t2;
    });
    var o = Object.assign({}, t);
    return this.isObject(t) && this.isObject(r2) && Object.keys(r2).forEach(function(e) {
      n.isObject(r2[e]) && e in t ? o[e] = n.extend(t[e], r2[e]) : Object.assign(o, _defineProperty$2({}, e, r2[e]));
    }), o;
  } }, { key: "componentDidUpdate", value: function(e) {
    if (!this.chart)
      return null;
    var t = this.props, r2 = t.options, n = t.series, o = t.height, i = t.width, a = JSON.stringify(e.options), s2 = JSON.stringify(e.series), c = JSON.stringify(r2), u = JSON.stringify(n);
    a === c && s2 === u && o === e.height && i === e.width || (s2 === u ? this.chart.updateOptions(this.getConfig()) : a === c && o === e.height && i === e.width ? this.chart.updateSeries(n) : this.chart.updateOptions(this.getConfig()));
  } }, { key: "componentWillUnmount", value: function() {
    this.chart && "function" == typeof this.chart.destroy && this.chart.destroy();
  } }]), r;
}();
(_default = reactApexcharts_min.default = Charts).propTypes = { type: _propTypes2.default.string.isRequired, width: _propTypes2.default.any, height: _propTypes2.default.any, series: _propTypes2.default.array.isRequired, options: _propTypes2.default.object.isRequired }, Charts.defaultProps = { type: "line", width: "100%", height: "auto" };
function ChartDashboard({ grafiktransactions }) {
  const { trx_count, trx_total, income } = grafiktransactions;
  if (typeof window === void 0) {
    return null;
  }
  var options = {
    chart: {
      height: 350,
      type: "area",
      stacked: false,
      foreColor: "#4e4e4e",
      toolbar: {
        show: false
      },
      dropShadow: {
        enabled: false,
        opacity: 0.1,
        blur: 3,
        left: -7,
        top: 22
      }
    },
    plotOptions: {
      bar: {
        columnWidth: "30%",
        endingShape: "rounded",
        dataLabels: {
          position: "top"
          // top, center, bottom
        }
      }
    },
    dataLabels: {
      enabled: false,
      formatter: function(val) {
        return parseInt(val);
      },
      offsetY: -20,
      style: {
        fontSize: "14px",
        colors: ["#304758"]
      }
    },
    stroke: {
      show: true,
      width: [4, 4],
      dashArray: [0, 3],
      curve: "smooth"
      // colors: ['transparent']
    },
    grid: {
      show: true,
      borderColor: "rgba(0, 0, 0, 0.10)"
    },
    series: [
      {
        name: "Total Transaksi",
        type: "line",
        data: [
          trx_count[1],
          trx_count[2],
          trx_count[3],
          trx_count[4],
          trx_count[5],
          trx_count[6],
          trx_count[7],
          trx_count[8],
          trx_count[9],
          trx_count[10],
          trx_count[11],
          trx_count[12]
        ]
      },
      {
        name: "Total Transaksi (Rp)",
        type: "area",
        data: [
          trx_total[1],
          trx_total[2],
          trx_total[3],
          trx_total[4],
          trx_total[5],
          trx_total[6],
          trx_total[7],
          trx_total[8],
          trx_total[9],
          trx_total[10],
          trx_total[11],
          trx_total[12]
        ]
      },
      {
        name: "Total Pendapatan (Rp)",
        type: "area",
        data: [
          income[1],
          income[2],
          income[3],
          income[4],
          income[5],
          income[6],
          income[7],
          income[8],
          income[9],
          income[10],
          income[11],
          income[12]
        ]
      }
    ],
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
      ]
    },
    colors: ["#02ba5a", "#e72e7a", "#f1b44c"],
    tooltip: {
      theme: "dark",
      y: {
        formatter: function(val) {
          return " " + val;
        }
      }
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 330,
            stacked: true
          },
          legend: {
            show: true,
            position: "bottom",
            horizontalAlign: "center",
            offsetX: -20,
            fontSize: "10px",
            markers: {
              radius: 50,
              width: 10,
              height: 10
            }
          },
          plotOptions: {
            bar: {
              columnWidth: "30%"
            }
          }
        }
      }
    ]
  };
  return /* @__PURE__ */ jsx(_default, { options, series: options.series });
}
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ChartDashboard
}, Symbol.toStringTag, { value: "Module" }));
var lodashExports = {};
var lodash = {
  get exports() {
    return lodashExports;
  },
  set exports(v) {
    lodashExports = v;
  }
};
/**
 * @license
 * Lodash <https://lodash.com/>
 * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
 * Released under MIT license <https://lodash.com/license>
 * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
 * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
 */
(function(module, exports) {
  (function() {
    var undefined$1;
    var VERSION = "4.17.21";
    var LARGE_ARRAY_SIZE = 200;
    var CORE_ERROR_TEXT = "Unsupported core-js use. Try https://npms.io/search?q=ponyfill.", FUNC_ERROR_TEXT = "Expected a function", INVALID_TEMPL_VAR_ERROR_TEXT = "Invalid `variable` option passed into `_.template`";
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    var MAX_MEMOIZE_SIZE = 500;
    var PLACEHOLDER = "__lodash_placeholder__";
    var CLONE_DEEP_FLAG = 1, CLONE_FLAT_FLAG = 2, CLONE_SYMBOLS_FLAG = 4;
    var COMPARE_PARTIAL_FLAG = 1, COMPARE_UNORDERED_FLAG = 2;
    var WRAP_BIND_FLAG = 1, WRAP_BIND_KEY_FLAG = 2, WRAP_CURRY_BOUND_FLAG = 4, WRAP_CURRY_FLAG = 8, WRAP_CURRY_RIGHT_FLAG = 16, WRAP_PARTIAL_FLAG = 32, WRAP_PARTIAL_RIGHT_FLAG = 64, WRAP_ARY_FLAG = 128, WRAP_REARG_FLAG = 256, WRAP_FLIP_FLAG = 512;
    var DEFAULT_TRUNC_LENGTH = 30, DEFAULT_TRUNC_OMISSION = "...";
    var HOT_COUNT = 800, HOT_SPAN = 16;
    var LAZY_FILTER_FLAG = 1, LAZY_MAP_FLAG = 2, LAZY_WHILE_FLAG = 3;
    var INFINITY = 1 / 0, MAX_SAFE_INTEGER = 9007199254740991, MAX_INTEGER = 17976931348623157e292, NAN = 0 / 0;
    var MAX_ARRAY_LENGTH = 4294967295, MAX_ARRAY_INDEX = MAX_ARRAY_LENGTH - 1, HALF_MAX_ARRAY_LENGTH = MAX_ARRAY_LENGTH >>> 1;
    var wrapFlags = [
      ["ary", WRAP_ARY_FLAG],
      ["bind", WRAP_BIND_FLAG],
      ["bindKey", WRAP_BIND_KEY_FLAG],
      ["curry", WRAP_CURRY_FLAG],
      ["curryRight", WRAP_CURRY_RIGHT_FLAG],
      ["flip", WRAP_FLIP_FLAG],
      ["partial", WRAP_PARTIAL_FLAG],
      ["partialRight", WRAP_PARTIAL_RIGHT_FLAG],
      ["rearg", WRAP_REARG_FLAG]
    ];
    var argsTag = "[object Arguments]", arrayTag = "[object Array]", asyncTag = "[object AsyncFunction]", boolTag = "[object Boolean]", dateTag = "[object Date]", domExcTag = "[object DOMException]", errorTag = "[object Error]", funcTag = "[object Function]", genTag = "[object GeneratorFunction]", mapTag = "[object Map]", numberTag = "[object Number]", nullTag = "[object Null]", objectTag = "[object Object]", promiseTag = "[object Promise]", proxyTag = "[object Proxy]", regexpTag = "[object RegExp]", setTag = "[object Set]", stringTag = "[object String]", symbolTag = "[object Symbol]", undefinedTag = "[object Undefined]", weakMapTag = "[object WeakMap]", weakSetTag = "[object WeakSet]";
    var arrayBufferTag = "[object ArrayBuffer]", dataViewTag = "[object DataView]", float32Tag = "[object Float32Array]", float64Tag = "[object Float64Array]", int8Tag = "[object Int8Array]", int16Tag = "[object Int16Array]", int32Tag = "[object Int32Array]", uint8Tag = "[object Uint8Array]", uint8ClampedTag = "[object Uint8ClampedArray]", uint16Tag = "[object Uint16Array]", uint32Tag = "[object Uint32Array]";
    var reEmptyStringLeading = /\b__p \+= '';/g, reEmptyStringMiddle = /\b(__p \+=) '' \+/g, reEmptyStringTrailing = /(__e\(.*?\)|\b__t\)) \+\n'';/g;
    var reEscapedHtml = /&(?:amp|lt|gt|quot|#39);/g, reUnescapedHtml = /[&<>"']/g, reHasEscapedHtml = RegExp(reEscapedHtml.source), reHasUnescapedHtml = RegExp(reUnescapedHtml.source);
    var reEscape = /<%-([\s\S]+?)%>/g, reEvaluate = /<%([\s\S]+?)%>/g, reInterpolate = /<%=([\s\S]+?)%>/g;
    var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, reIsPlainProp = /^\w*$/, rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
    var reRegExpChar = /[\\^$.*+?()[\]{}|]/g, reHasRegExpChar = RegExp(reRegExpChar.source);
    var reTrimStart = /^\s+/;
    var reWhitespace = /\s/;
    var reWrapComment = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/, reWrapDetails = /\{\n\/\* \[wrapped with (.+)\] \*/, reSplitDetails = /,? & /;
    var reAsciiWord = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
    var reForbiddenIdentifierChars = /[()=,{}\[\]\/\s]/;
    var reEscapeChar = /\\(\\)?/g;
    var reEsTemplate = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g;
    var reFlags = /\w*$/;
    var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
    var reIsBinary = /^0b[01]+$/i;
    var reIsHostCtor = /^\[object .+?Constructor\]$/;
    var reIsOctal = /^0o[0-7]+$/i;
    var reIsUint = /^(?:0|[1-9]\d*)$/;
    var reLatin = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g;
    var reNoMatch = /($^)/;
    var reUnescapedString = /['\n\r\u2028\u2029\\]/g;
    var rsAstralRange = "\\ud800-\\udfff", rsComboMarksRange = "\\u0300-\\u036f", reComboHalfMarksRange = "\\ufe20-\\ufe2f", rsComboSymbolsRange = "\\u20d0-\\u20ff", rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange, rsDingbatRange = "\\u2700-\\u27bf", rsLowerRange = "a-z\\xdf-\\xf6\\xf8-\\xff", rsMathOpRange = "\\xac\\xb1\\xd7\\xf7", rsNonCharRange = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", rsPunctuationRange = "\\u2000-\\u206f", rsSpaceRange = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", rsUpperRange = "A-Z\\xc0-\\xd6\\xd8-\\xde", rsVarRange = "\\ufe0e\\ufe0f", rsBreakRange = rsMathOpRange + rsNonCharRange + rsPunctuationRange + rsSpaceRange;
    var rsApos = "['’]", rsAstral = "[" + rsAstralRange + "]", rsBreak = "[" + rsBreakRange + "]", rsCombo = "[" + rsComboRange + "]", rsDigits = "\\d+", rsDingbat = "[" + rsDingbatRange + "]", rsLower = "[" + rsLowerRange + "]", rsMisc = "[^" + rsAstralRange + rsBreakRange + rsDigits + rsDingbatRange + rsLowerRange + rsUpperRange + "]", rsFitz = "\\ud83c[\\udffb-\\udfff]", rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")", rsNonAstral = "[^" + rsAstralRange + "]", rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}", rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]", rsUpper = "[" + rsUpperRange + "]", rsZWJ = "\\u200d";
    var rsMiscLower = "(?:" + rsLower + "|" + rsMisc + ")", rsMiscUpper = "(?:" + rsUpper + "|" + rsMisc + ")", rsOptContrLower = "(?:" + rsApos + "(?:d|ll|m|re|s|t|ve))?", rsOptContrUpper = "(?:" + rsApos + "(?:D|LL|M|RE|S|T|VE))?", reOptMod = rsModifier + "?", rsOptVar = "[" + rsVarRange + "]?", rsOptJoin = "(?:" + rsZWJ + "(?:" + [rsNonAstral, rsRegional, rsSurrPair].join("|") + ")" + rsOptVar + reOptMod + ")*", rsOrdLower = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", rsOrdUpper = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", rsSeq = rsOptVar + reOptMod + rsOptJoin, rsEmoji = "(?:" + [rsDingbat, rsRegional, rsSurrPair].join("|") + ")" + rsSeq, rsSymbol = "(?:" + [rsNonAstral + rsCombo + "?", rsCombo, rsRegional, rsSurrPair, rsAstral].join("|") + ")";
    var reApos = RegExp(rsApos, "g");
    var reComboMark = RegExp(rsCombo, "g");
    var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
    var reUnicodeWord = RegExp([
      rsUpper + "?" + rsLower + "+" + rsOptContrLower + "(?=" + [rsBreak, rsUpper, "$"].join("|") + ")",
      rsMiscUpper + "+" + rsOptContrUpper + "(?=" + [rsBreak, rsUpper + rsMiscLower, "$"].join("|") + ")",
      rsUpper + "?" + rsMiscLower + "+" + rsOptContrLower,
      rsUpper + "+" + rsOptContrUpper,
      rsOrdUpper,
      rsOrdLower,
      rsDigits,
      rsEmoji
    ].join("|"), "g");
    var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboRange + rsVarRange + "]");
    var reHasUnicodeWord = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
    var contextProps = [
      "Array",
      "Buffer",
      "DataView",
      "Date",
      "Error",
      "Float32Array",
      "Float64Array",
      "Function",
      "Int8Array",
      "Int16Array",
      "Int32Array",
      "Map",
      "Math",
      "Object",
      "Promise",
      "RegExp",
      "Set",
      "String",
      "Symbol",
      "TypeError",
      "Uint8Array",
      "Uint8ClampedArray",
      "Uint16Array",
      "Uint32Array",
      "WeakMap",
      "_",
      "clearTimeout",
      "isFinite",
      "parseInt",
      "setTimeout"
    ];
    var templateCounter = -1;
    var typedArrayTags = {};
    typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
    typedArrayTags[argsTag] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
    var cloneableTags = {};
    cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
    cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
    var deburredLetters = {
      // Latin-1 Supplement block.
      "À": "A",
      "Á": "A",
      "Â": "A",
      "Ã": "A",
      "Ä": "A",
      "Å": "A",
      "à": "a",
      "á": "a",
      "â": "a",
      "ã": "a",
      "ä": "a",
      "å": "a",
      "Ç": "C",
      "ç": "c",
      "Ð": "D",
      "ð": "d",
      "È": "E",
      "É": "E",
      "Ê": "E",
      "Ë": "E",
      "è": "e",
      "é": "e",
      "ê": "e",
      "ë": "e",
      "Ì": "I",
      "Í": "I",
      "Î": "I",
      "Ï": "I",
      "ì": "i",
      "í": "i",
      "î": "i",
      "ï": "i",
      "Ñ": "N",
      "ñ": "n",
      "Ò": "O",
      "Ó": "O",
      "Ô": "O",
      "Õ": "O",
      "Ö": "O",
      "Ø": "O",
      "ò": "o",
      "ó": "o",
      "ô": "o",
      "õ": "o",
      "ö": "o",
      "ø": "o",
      "Ù": "U",
      "Ú": "U",
      "Û": "U",
      "Ü": "U",
      "ù": "u",
      "ú": "u",
      "û": "u",
      "ü": "u",
      "Ý": "Y",
      "ý": "y",
      "ÿ": "y",
      "Æ": "Ae",
      "æ": "ae",
      "Þ": "Th",
      "þ": "th",
      "ß": "ss",
      // Latin Extended-A block.
      "Ā": "A",
      "Ă": "A",
      "Ą": "A",
      "ā": "a",
      "ă": "a",
      "ą": "a",
      "Ć": "C",
      "Ĉ": "C",
      "Ċ": "C",
      "Č": "C",
      "ć": "c",
      "ĉ": "c",
      "ċ": "c",
      "č": "c",
      "Ď": "D",
      "Đ": "D",
      "ď": "d",
      "đ": "d",
      "Ē": "E",
      "Ĕ": "E",
      "Ė": "E",
      "Ę": "E",
      "Ě": "E",
      "ē": "e",
      "ĕ": "e",
      "ė": "e",
      "ę": "e",
      "ě": "e",
      "Ĝ": "G",
      "Ğ": "G",
      "Ġ": "G",
      "Ģ": "G",
      "ĝ": "g",
      "ğ": "g",
      "ġ": "g",
      "ģ": "g",
      "Ĥ": "H",
      "Ħ": "H",
      "ĥ": "h",
      "ħ": "h",
      "Ĩ": "I",
      "Ī": "I",
      "Ĭ": "I",
      "Į": "I",
      "İ": "I",
      "ĩ": "i",
      "ī": "i",
      "ĭ": "i",
      "į": "i",
      "ı": "i",
      "Ĵ": "J",
      "ĵ": "j",
      "Ķ": "K",
      "ķ": "k",
      "ĸ": "k",
      "Ĺ": "L",
      "Ļ": "L",
      "Ľ": "L",
      "Ŀ": "L",
      "Ł": "L",
      "ĺ": "l",
      "ļ": "l",
      "ľ": "l",
      "ŀ": "l",
      "ł": "l",
      "Ń": "N",
      "Ņ": "N",
      "Ň": "N",
      "Ŋ": "N",
      "ń": "n",
      "ņ": "n",
      "ň": "n",
      "ŋ": "n",
      "Ō": "O",
      "Ŏ": "O",
      "Ő": "O",
      "ō": "o",
      "ŏ": "o",
      "ő": "o",
      "Ŕ": "R",
      "Ŗ": "R",
      "Ř": "R",
      "ŕ": "r",
      "ŗ": "r",
      "ř": "r",
      "Ś": "S",
      "Ŝ": "S",
      "Ş": "S",
      "Š": "S",
      "ś": "s",
      "ŝ": "s",
      "ş": "s",
      "š": "s",
      "Ţ": "T",
      "Ť": "T",
      "Ŧ": "T",
      "ţ": "t",
      "ť": "t",
      "ŧ": "t",
      "Ũ": "U",
      "Ū": "U",
      "Ŭ": "U",
      "Ů": "U",
      "Ű": "U",
      "Ų": "U",
      "ũ": "u",
      "ū": "u",
      "ŭ": "u",
      "ů": "u",
      "ű": "u",
      "ų": "u",
      "Ŵ": "W",
      "ŵ": "w",
      "Ŷ": "Y",
      "ŷ": "y",
      "Ÿ": "Y",
      "Ź": "Z",
      "Ż": "Z",
      "Ž": "Z",
      "ź": "z",
      "ż": "z",
      "ž": "z",
      "Ĳ": "IJ",
      "ĳ": "ij",
      "Œ": "Oe",
      "œ": "oe",
      "ŉ": "'n",
      "ſ": "s"
    };
    var htmlEscapes = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    var htmlUnescapes = {
      "&amp;": "&",
      "&lt;": "<",
      "&gt;": ">",
      "&quot;": '"',
      "&#39;": "'"
    };
    var stringEscapes = {
      "\\": "\\",
      "'": "'",
      "\n": "n",
      "\r": "r",
      "\u2028": "u2028",
      "\u2029": "u2029"
    };
    var freeParseFloat = parseFloat, freeParseInt = parseInt;
    var freeGlobal = typeof commonjsGlobal == "object" && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;
    var freeSelf = typeof self == "object" && self && self.Object === Object && self;
    var root = freeGlobal || freeSelf || Function("return this")();
    var freeExports = exports && !exports.nodeType && exports;
    var freeModule = freeExports && true && module && !module.nodeType && module;
    var moduleExports = freeModule && freeModule.exports === freeExports;
    var freeProcess = moduleExports && freeGlobal.process;
    var nodeUtil = function() {
      try {
        var types = freeModule && freeModule.require && freeModule.require("util").types;
        if (types) {
          return types;
        }
        return freeProcess && freeProcess.binding && freeProcess.binding("util");
      } catch (e) {
      }
    }();
    var nodeIsArrayBuffer = nodeUtil && nodeUtil.isArrayBuffer, nodeIsDate = nodeUtil && nodeUtil.isDate, nodeIsMap = nodeUtil && nodeUtil.isMap, nodeIsRegExp = nodeUtil && nodeUtil.isRegExp, nodeIsSet = nodeUtil && nodeUtil.isSet, nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
    function apply(func, thisArg, args) {
      switch (args.length) {
        case 0:
          return func.call(thisArg);
        case 1:
          return func.call(thisArg, args[0]);
        case 2:
          return func.call(thisArg, args[0], args[1]);
        case 3:
          return func.call(thisArg, args[0], args[1], args[2]);
      }
      return func.apply(thisArg, args);
    }
    function arrayAggregator(array, setter, iteratee, accumulator) {
      var index2 = -1, length = array == null ? 0 : array.length;
      while (++index2 < length) {
        var value = array[index2];
        setter(accumulator, value, iteratee(value), array);
      }
      return accumulator;
    }
    function arrayEach(array, iteratee) {
      var index2 = -1, length = array == null ? 0 : array.length;
      while (++index2 < length) {
        if (iteratee(array[index2], index2, array) === false) {
          break;
        }
      }
      return array;
    }
    function arrayEachRight(array, iteratee) {
      var length = array == null ? 0 : array.length;
      while (length--) {
        if (iteratee(array[length], length, array) === false) {
          break;
        }
      }
      return array;
    }
    function arrayEvery(array, predicate) {
      var index2 = -1, length = array == null ? 0 : array.length;
      while (++index2 < length) {
        if (!predicate(array[index2], index2, array)) {
          return false;
        }
      }
      return true;
    }
    function arrayFilter(array, predicate) {
      var index2 = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
      while (++index2 < length) {
        var value = array[index2];
        if (predicate(value, index2, array)) {
          result[resIndex++] = value;
        }
      }
      return result;
    }
    function arrayIncludes(array, value) {
      var length = array == null ? 0 : array.length;
      return !!length && baseIndexOf(array, value, 0) > -1;
    }
    function arrayIncludesWith(array, value, comparator) {
      var index2 = -1, length = array == null ? 0 : array.length;
      while (++index2 < length) {
        if (comparator(value, array[index2])) {
          return true;
        }
      }
      return false;
    }
    function arrayMap(array, iteratee) {
      var index2 = -1, length = array == null ? 0 : array.length, result = Array(length);
      while (++index2 < length) {
        result[index2] = iteratee(array[index2], index2, array);
      }
      return result;
    }
    function arrayPush(array, values) {
      var index2 = -1, length = values.length, offset = array.length;
      while (++index2 < length) {
        array[offset + index2] = values[index2];
      }
      return array;
    }
    function arrayReduce(array, iteratee, accumulator, initAccum) {
      var index2 = -1, length = array == null ? 0 : array.length;
      if (initAccum && length) {
        accumulator = array[++index2];
      }
      while (++index2 < length) {
        accumulator = iteratee(accumulator, array[index2], index2, array);
      }
      return accumulator;
    }
    function arrayReduceRight(array, iteratee, accumulator, initAccum) {
      var length = array == null ? 0 : array.length;
      if (initAccum && length) {
        accumulator = array[--length];
      }
      while (length--) {
        accumulator = iteratee(accumulator, array[length], length, array);
      }
      return accumulator;
    }
    function arraySome(array, predicate) {
      var index2 = -1, length = array == null ? 0 : array.length;
      while (++index2 < length) {
        if (predicate(array[index2], index2, array)) {
          return true;
        }
      }
      return false;
    }
    var asciiSize = baseProperty("length");
    function asciiToArray(string) {
      return string.split("");
    }
    function asciiWords(string) {
      return string.match(reAsciiWord) || [];
    }
    function baseFindKey(collection, predicate, eachFunc) {
      var result;
      eachFunc(collection, function(value, key, collection2) {
        if (predicate(value, key, collection2)) {
          result = key;
          return false;
        }
      });
      return result;
    }
    function baseFindIndex(array, predicate, fromIndex, fromRight) {
      var length = array.length, index2 = fromIndex + (fromRight ? 1 : -1);
      while (fromRight ? index2-- : ++index2 < length) {
        if (predicate(array[index2], index2, array)) {
          return index2;
        }
      }
      return -1;
    }
    function baseIndexOf(array, value, fromIndex) {
      return value === value ? strictIndexOf(array, value, fromIndex) : baseFindIndex(array, baseIsNaN, fromIndex);
    }
    function baseIndexOfWith(array, value, fromIndex, comparator) {
      var index2 = fromIndex - 1, length = array.length;
      while (++index2 < length) {
        if (comparator(array[index2], value)) {
          return index2;
        }
      }
      return -1;
    }
    function baseIsNaN(value) {
      return value !== value;
    }
    function baseMean(array, iteratee) {
      var length = array == null ? 0 : array.length;
      return length ? baseSum(array, iteratee) / length : NAN;
    }
    function baseProperty(key) {
      return function(object) {
        return object == null ? undefined$1 : object[key];
      };
    }
    function basePropertyOf(object) {
      return function(key) {
        return object == null ? undefined$1 : object[key];
      };
    }
    function baseReduce(collection, iteratee, accumulator, initAccum, eachFunc) {
      eachFunc(collection, function(value, index2, collection2) {
        accumulator = initAccum ? (initAccum = false, value) : iteratee(accumulator, value, index2, collection2);
      });
      return accumulator;
    }
    function baseSortBy(array, comparer) {
      var length = array.length;
      array.sort(comparer);
      while (length--) {
        array[length] = array[length].value;
      }
      return array;
    }
    function baseSum(array, iteratee) {
      var result, index2 = -1, length = array.length;
      while (++index2 < length) {
        var current = iteratee(array[index2]);
        if (current !== undefined$1) {
          result = result === undefined$1 ? current : result + current;
        }
      }
      return result;
    }
    function baseTimes(n, iteratee) {
      var index2 = -1, result = Array(n);
      while (++index2 < n) {
        result[index2] = iteratee(index2);
      }
      return result;
    }
    function baseToPairs(object, props) {
      return arrayMap(props, function(key) {
        return [key, object[key]];
      });
    }
    function baseTrim(string) {
      return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
    }
    function baseUnary(func) {
      return function(value) {
        return func(value);
      };
    }
    function baseValues(object, props) {
      return arrayMap(props, function(key) {
        return object[key];
      });
    }
    function cacheHas(cache, key) {
      return cache.has(key);
    }
    function charsStartIndex(strSymbols, chrSymbols) {
      var index2 = -1, length = strSymbols.length;
      while (++index2 < length && baseIndexOf(chrSymbols, strSymbols[index2], 0) > -1) {
      }
      return index2;
    }
    function charsEndIndex(strSymbols, chrSymbols) {
      var index2 = strSymbols.length;
      while (index2-- && baseIndexOf(chrSymbols, strSymbols[index2], 0) > -1) {
      }
      return index2;
    }
    function countHolders(array, placeholder) {
      var length = array.length, result = 0;
      while (length--) {
        if (array[length] === placeholder) {
          ++result;
        }
      }
      return result;
    }
    var deburrLetter = basePropertyOf(deburredLetters);
    var escapeHtmlChar = basePropertyOf(htmlEscapes);
    function escapeStringChar(chr) {
      return "\\" + stringEscapes[chr];
    }
    function getValue(object, key) {
      return object == null ? undefined$1 : object[key];
    }
    function hasUnicode(string) {
      return reHasUnicode.test(string);
    }
    function hasUnicodeWord(string) {
      return reHasUnicodeWord.test(string);
    }
    function iteratorToArray(iterator) {
      var data, result = [];
      while (!(data = iterator.next()).done) {
        result.push(data.value);
      }
      return result;
    }
    function mapToArray(map) {
      var index2 = -1, result = Array(map.size);
      map.forEach(function(value, key) {
        result[++index2] = [key, value];
      });
      return result;
    }
    function overArg(func, transform) {
      return function(arg) {
        return func(transform(arg));
      };
    }
    function replaceHolders(array, placeholder) {
      var index2 = -1, length = array.length, resIndex = 0, result = [];
      while (++index2 < length) {
        var value = array[index2];
        if (value === placeholder || value === PLACEHOLDER) {
          array[index2] = PLACEHOLDER;
          result[resIndex++] = index2;
        }
      }
      return result;
    }
    function setToArray(set) {
      var index2 = -1, result = Array(set.size);
      set.forEach(function(value) {
        result[++index2] = value;
      });
      return result;
    }
    function setToPairs(set) {
      var index2 = -1, result = Array(set.size);
      set.forEach(function(value) {
        result[++index2] = [value, value];
      });
      return result;
    }
    function strictIndexOf(array, value, fromIndex) {
      var index2 = fromIndex - 1, length = array.length;
      while (++index2 < length) {
        if (array[index2] === value) {
          return index2;
        }
      }
      return -1;
    }
    function strictLastIndexOf(array, value, fromIndex) {
      var index2 = fromIndex + 1;
      while (index2--) {
        if (array[index2] === value) {
          return index2;
        }
      }
      return index2;
    }
    function stringSize(string) {
      return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
    }
    function stringToArray(string) {
      return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
    }
    function trimmedEndIndex(string) {
      var index2 = string.length;
      while (index2-- && reWhitespace.test(string.charAt(index2))) {
      }
      return index2;
    }
    var unescapeHtmlChar = basePropertyOf(htmlUnescapes);
    function unicodeSize(string) {
      var result = reUnicode.lastIndex = 0;
      while (reUnicode.test(string)) {
        ++result;
      }
      return result;
    }
    function unicodeToArray(string) {
      return string.match(reUnicode) || [];
    }
    function unicodeWords(string) {
      return string.match(reUnicodeWord) || [];
    }
    var runInContext = function runInContext2(context) {
      context = context == null ? root : _.defaults(root.Object(), context, _.pick(root, contextProps));
      var Array2 = context.Array, Date = context.Date, Error2 = context.Error, Function2 = context.Function, Math2 = context.Math, Object2 = context.Object, RegExp2 = context.RegExp, String = context.String, TypeError2 = context.TypeError;
      var arrayProto = Array2.prototype, funcProto = Function2.prototype, objectProto = Object2.prototype;
      var coreJsData = context["__core-js_shared__"];
      var funcToString = funcProto.toString;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var idCounter = 0;
      var maskSrcKey = function() {
        var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
        return uid ? "Symbol(src)_1." + uid : "";
      }();
      var nativeObjectToString = objectProto.toString;
      var objectCtorString = funcToString.call(Object2);
      var oldDash = root._;
      var reIsNative = RegExp2(
        "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
      );
      var Buffer = moduleExports ? context.Buffer : undefined$1, Symbol2 = context.Symbol, Uint8Array = context.Uint8Array, allocUnsafe = Buffer ? Buffer.allocUnsafe : undefined$1, getPrototype = overArg(Object2.getPrototypeOf, Object2), objectCreate = Object2.create, propertyIsEnumerable = objectProto.propertyIsEnumerable, splice = arrayProto.splice, spreadableSymbol = Symbol2 ? Symbol2.isConcatSpreadable : undefined$1, symIterator = Symbol2 ? Symbol2.iterator : undefined$1, symToStringTag = Symbol2 ? Symbol2.toStringTag : undefined$1;
      var defineProperty = function() {
        try {
          var func = getNative(Object2, "defineProperty");
          func({}, "", {});
          return func;
        } catch (e) {
        }
      }();
      var ctxClearTimeout = context.clearTimeout !== root.clearTimeout && context.clearTimeout, ctxNow = Date && Date.now !== root.Date.now && Date.now, ctxSetTimeout = context.setTimeout !== root.setTimeout && context.setTimeout;
      var nativeCeil = Math2.ceil, nativeFloor = Math2.floor, nativeGetSymbols = Object2.getOwnPropertySymbols, nativeIsBuffer = Buffer ? Buffer.isBuffer : undefined$1, nativeIsFinite = context.isFinite, nativeJoin = arrayProto.join, nativeKeys = overArg(Object2.keys, Object2), nativeMax = Math2.max, nativeMin = Math2.min, nativeNow = Date.now, nativeParseInt = context.parseInt, nativeRandom = Math2.random, nativeReverse = arrayProto.reverse;
      var DataView = getNative(context, "DataView"), Map = getNative(context, "Map"), Promise2 = getNative(context, "Promise"), Set = getNative(context, "Set"), WeakMap = getNative(context, "WeakMap"), nativeCreate = getNative(Object2, "create");
      var metaMap = WeakMap && new WeakMap();
      var realNames = {};
      var dataViewCtorString = toSource(DataView), mapCtorString = toSource(Map), promiseCtorString = toSource(Promise2), setCtorString = toSource(Set), weakMapCtorString = toSource(WeakMap);
      var symbolProto = Symbol2 ? Symbol2.prototype : undefined$1, symbolValueOf = symbolProto ? symbolProto.valueOf : undefined$1, symbolToString = symbolProto ? symbolProto.toString : undefined$1;
      function lodash2(value) {
        if (isObjectLike(value) && !isArray(value) && !(value instanceof LazyWrapper)) {
          if (value instanceof LodashWrapper) {
            return value;
          }
          if (hasOwnProperty.call(value, "__wrapped__")) {
            return wrapperClone(value);
          }
        }
        return new LodashWrapper(value);
      }
      var baseCreate = function() {
        function object() {
        }
        return function(proto) {
          if (!isObject(proto)) {
            return {};
          }
          if (objectCreate) {
            return objectCreate(proto);
          }
          object.prototype = proto;
          var result2 = new object();
          object.prototype = undefined$1;
          return result2;
        };
      }();
      function baseLodash() {
      }
      function LodashWrapper(value, chainAll) {
        this.__wrapped__ = value;
        this.__actions__ = [];
        this.__chain__ = !!chainAll;
        this.__index__ = 0;
        this.__values__ = undefined$1;
      }
      lodash2.templateSettings = {
        /**
         * Used to detect `data` property values to be HTML-escaped.
         *
         * @memberOf _.templateSettings
         * @type {RegExp}
         */
        "escape": reEscape,
        /**
         * Used to detect code to be evaluated.
         *
         * @memberOf _.templateSettings
         * @type {RegExp}
         */
        "evaluate": reEvaluate,
        /**
         * Used to detect `data` property values to inject.
         *
         * @memberOf _.templateSettings
         * @type {RegExp}
         */
        "interpolate": reInterpolate,
        /**
         * Used to reference the data object in the template text.
         *
         * @memberOf _.templateSettings
         * @type {string}
         */
        "variable": "",
        /**
         * Used to import variables into the compiled template.
         *
         * @memberOf _.templateSettings
         * @type {Object}
         */
        "imports": {
          /**
           * A reference to the `lodash` function.
           *
           * @memberOf _.templateSettings.imports
           * @type {Function}
           */
          "_": lodash2
        }
      };
      lodash2.prototype = baseLodash.prototype;
      lodash2.prototype.constructor = lodash2;
      LodashWrapper.prototype = baseCreate(baseLodash.prototype);
      LodashWrapper.prototype.constructor = LodashWrapper;
      function LazyWrapper(value) {
        this.__wrapped__ = value;
        this.__actions__ = [];
        this.__dir__ = 1;
        this.__filtered__ = false;
        this.__iteratees__ = [];
        this.__takeCount__ = MAX_ARRAY_LENGTH;
        this.__views__ = [];
      }
      function lazyClone() {
        var result2 = new LazyWrapper(this.__wrapped__);
        result2.__actions__ = copyArray(this.__actions__);
        result2.__dir__ = this.__dir__;
        result2.__filtered__ = this.__filtered__;
        result2.__iteratees__ = copyArray(this.__iteratees__);
        result2.__takeCount__ = this.__takeCount__;
        result2.__views__ = copyArray(this.__views__);
        return result2;
      }
      function lazyReverse() {
        if (this.__filtered__) {
          var result2 = new LazyWrapper(this);
          result2.__dir__ = -1;
          result2.__filtered__ = true;
        } else {
          result2 = this.clone();
          result2.__dir__ *= -1;
        }
        return result2;
      }
      function lazyValue() {
        var array = this.__wrapped__.value(), dir = this.__dir__, isArr = isArray(array), isRight = dir < 0, arrLength = isArr ? array.length : 0, view = getView(0, arrLength, this.__views__), start = view.start, end = view.end, length = end - start, index2 = isRight ? end : start - 1, iteratees = this.__iteratees__, iterLength = iteratees.length, resIndex = 0, takeCount = nativeMin(length, this.__takeCount__);
        if (!isArr || !isRight && arrLength == length && takeCount == length) {
          return baseWrapperValue(array, this.__actions__);
        }
        var result2 = [];
        outer:
          while (length-- && resIndex < takeCount) {
            index2 += dir;
            var iterIndex = -1, value = array[index2];
            while (++iterIndex < iterLength) {
              var data = iteratees[iterIndex], iteratee2 = data.iteratee, type = data.type, computed = iteratee2(value);
              if (type == LAZY_MAP_FLAG) {
                value = computed;
              } else if (!computed) {
                if (type == LAZY_FILTER_FLAG) {
                  continue outer;
                } else {
                  break outer;
                }
              }
            }
            result2[resIndex++] = value;
          }
        return result2;
      }
      LazyWrapper.prototype = baseCreate(baseLodash.prototype);
      LazyWrapper.prototype.constructor = LazyWrapper;
      function Hash(entries) {
        var index2 = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index2 < length) {
          var entry = entries[index2];
          this.set(entry[0], entry[1]);
        }
      }
      function hashClear() {
        this.__data__ = nativeCreate ? nativeCreate(null) : {};
        this.size = 0;
      }
      function hashDelete(key) {
        var result2 = this.has(key) && delete this.__data__[key];
        this.size -= result2 ? 1 : 0;
        return result2;
      }
      function hashGet(key) {
        var data = this.__data__;
        if (nativeCreate) {
          var result2 = data[key];
          return result2 === HASH_UNDEFINED ? undefined$1 : result2;
        }
        return hasOwnProperty.call(data, key) ? data[key] : undefined$1;
      }
      function hashHas(key) {
        var data = this.__data__;
        return nativeCreate ? data[key] !== undefined$1 : hasOwnProperty.call(data, key);
      }
      function hashSet(key, value) {
        var data = this.__data__;
        this.size += this.has(key) ? 0 : 1;
        data[key] = nativeCreate && value === undefined$1 ? HASH_UNDEFINED : value;
        return this;
      }
      Hash.prototype.clear = hashClear;
      Hash.prototype["delete"] = hashDelete;
      Hash.prototype.get = hashGet;
      Hash.prototype.has = hashHas;
      Hash.prototype.set = hashSet;
      function ListCache(entries) {
        var index2 = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index2 < length) {
          var entry = entries[index2];
          this.set(entry[0], entry[1]);
        }
      }
      function listCacheClear() {
        this.__data__ = [];
        this.size = 0;
      }
      function listCacheDelete(key) {
        var data = this.__data__, index2 = assocIndexOf(data, key);
        if (index2 < 0) {
          return false;
        }
        var lastIndex = data.length - 1;
        if (index2 == lastIndex) {
          data.pop();
        } else {
          splice.call(data, index2, 1);
        }
        --this.size;
        return true;
      }
      function listCacheGet(key) {
        var data = this.__data__, index2 = assocIndexOf(data, key);
        return index2 < 0 ? undefined$1 : data[index2][1];
      }
      function listCacheHas(key) {
        return assocIndexOf(this.__data__, key) > -1;
      }
      function listCacheSet(key, value) {
        var data = this.__data__, index2 = assocIndexOf(data, key);
        if (index2 < 0) {
          ++this.size;
          data.push([key, value]);
        } else {
          data[index2][1] = value;
        }
        return this;
      }
      ListCache.prototype.clear = listCacheClear;
      ListCache.prototype["delete"] = listCacheDelete;
      ListCache.prototype.get = listCacheGet;
      ListCache.prototype.has = listCacheHas;
      ListCache.prototype.set = listCacheSet;
      function MapCache(entries) {
        var index2 = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index2 < length) {
          var entry = entries[index2];
          this.set(entry[0], entry[1]);
        }
      }
      function mapCacheClear() {
        this.size = 0;
        this.__data__ = {
          "hash": new Hash(),
          "map": new (Map || ListCache)(),
          "string": new Hash()
        };
      }
      function mapCacheDelete(key) {
        var result2 = getMapData(this, key)["delete"](key);
        this.size -= result2 ? 1 : 0;
        return result2;
      }
      function mapCacheGet(key) {
        return getMapData(this, key).get(key);
      }
      function mapCacheHas(key) {
        return getMapData(this, key).has(key);
      }
      function mapCacheSet(key, value) {
        var data = getMapData(this, key), size2 = data.size;
        data.set(key, value);
        this.size += data.size == size2 ? 0 : 1;
        return this;
      }
      MapCache.prototype.clear = mapCacheClear;
      MapCache.prototype["delete"] = mapCacheDelete;
      MapCache.prototype.get = mapCacheGet;
      MapCache.prototype.has = mapCacheHas;
      MapCache.prototype.set = mapCacheSet;
      function SetCache(values2) {
        var index2 = -1, length = values2 == null ? 0 : values2.length;
        this.__data__ = new MapCache();
        while (++index2 < length) {
          this.add(values2[index2]);
        }
      }
      function setCacheAdd(value) {
        this.__data__.set(value, HASH_UNDEFINED);
        return this;
      }
      function setCacheHas(value) {
        return this.__data__.has(value);
      }
      SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
      SetCache.prototype.has = setCacheHas;
      function Stack(entries) {
        var data = this.__data__ = new ListCache(entries);
        this.size = data.size;
      }
      function stackClear() {
        this.__data__ = new ListCache();
        this.size = 0;
      }
      function stackDelete(key) {
        var data = this.__data__, result2 = data["delete"](key);
        this.size = data.size;
        return result2;
      }
      function stackGet(key) {
        return this.__data__.get(key);
      }
      function stackHas(key) {
        return this.__data__.has(key);
      }
      function stackSet(key, value) {
        var data = this.__data__;
        if (data instanceof ListCache) {
          var pairs = data.__data__;
          if (!Map || pairs.length < LARGE_ARRAY_SIZE - 1) {
            pairs.push([key, value]);
            this.size = ++data.size;
            return this;
          }
          data = this.__data__ = new MapCache(pairs);
        }
        data.set(key, value);
        this.size = data.size;
        return this;
      }
      Stack.prototype.clear = stackClear;
      Stack.prototype["delete"] = stackDelete;
      Stack.prototype.get = stackGet;
      Stack.prototype.has = stackHas;
      Stack.prototype.set = stackSet;
      function arrayLikeKeys(value, inherited) {
        var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result2 = skipIndexes ? baseTimes(value.length, String) : [], length = result2.length;
        for (var key in value) {
          if ((inherited || hasOwnProperty.call(value, key)) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
          (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
          isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
          isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
          isIndex(key, length)))) {
            result2.push(key);
          }
        }
        return result2;
      }
      function arraySample(array) {
        var length = array.length;
        return length ? array[baseRandom(0, length - 1)] : undefined$1;
      }
      function arraySampleSize(array, n) {
        return shuffleSelf(copyArray(array), baseClamp(n, 0, array.length));
      }
      function arrayShuffle(array) {
        return shuffleSelf(copyArray(array));
      }
      function assignMergeValue(object, key, value) {
        if (value !== undefined$1 && !eq(object[key], value) || value === undefined$1 && !(key in object)) {
          baseAssignValue(object, key, value);
        }
      }
      function assignValue(object, key, value) {
        var objValue = object[key];
        if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) || value === undefined$1 && !(key in object)) {
          baseAssignValue(object, key, value);
        }
      }
      function assocIndexOf(array, key) {
        var length = array.length;
        while (length--) {
          if (eq(array[length][0], key)) {
            return length;
          }
        }
        return -1;
      }
      function baseAggregator(collection, setter, iteratee2, accumulator) {
        baseEach(collection, function(value, key, collection2) {
          setter(accumulator, value, iteratee2(value), collection2);
        });
        return accumulator;
      }
      function baseAssign(object, source) {
        return object && copyObject(source, keys(source), object);
      }
      function baseAssignIn(object, source) {
        return object && copyObject(source, keysIn(source), object);
      }
      function baseAssignValue(object, key, value) {
        if (key == "__proto__" && defineProperty) {
          defineProperty(object, key, {
            "configurable": true,
            "enumerable": true,
            "value": value,
            "writable": true
          });
        } else {
          object[key] = value;
        }
      }
      function baseAt(object, paths) {
        var index2 = -1, length = paths.length, result2 = Array2(length), skip = object == null;
        while (++index2 < length) {
          result2[index2] = skip ? undefined$1 : get(object, paths[index2]);
        }
        return result2;
      }
      function baseClamp(number, lower, upper) {
        if (number === number) {
          if (upper !== undefined$1) {
            number = number <= upper ? number : upper;
          }
          if (lower !== undefined$1) {
            number = number >= lower ? number : lower;
          }
        }
        return number;
      }
      function baseClone(value, bitmask, customizer, key, object, stack) {
        var result2, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
        if (customizer) {
          result2 = object ? customizer(value, key, object, stack) : customizer(value);
        }
        if (result2 !== undefined$1) {
          return result2;
        }
        if (!isObject(value)) {
          return value;
        }
        var isArr = isArray(value);
        if (isArr) {
          result2 = initCloneArray(value);
          if (!isDeep) {
            return copyArray(value, result2);
          }
        } else {
          var tag = getTag(value), isFunc = tag == funcTag || tag == genTag;
          if (isBuffer(value)) {
            return cloneBuffer(value, isDeep);
          }
          if (tag == objectTag || tag == argsTag || isFunc && !object) {
            result2 = isFlat || isFunc ? {} : initCloneObject(value);
            if (!isDeep) {
              return isFlat ? copySymbolsIn(value, baseAssignIn(result2, value)) : copySymbols(value, baseAssign(result2, value));
            }
          } else {
            if (!cloneableTags[tag]) {
              return object ? value : {};
            }
            result2 = initCloneByTag(value, tag, isDeep);
          }
        }
        stack || (stack = new Stack());
        var stacked = stack.get(value);
        if (stacked) {
          return stacked;
        }
        stack.set(value, result2);
        if (isSet(value)) {
          value.forEach(function(subValue) {
            result2.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
          });
        } else if (isMap(value)) {
          value.forEach(function(subValue, key2) {
            result2.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
          });
        }
        var keysFunc = isFull ? isFlat ? getAllKeysIn : getAllKeys : isFlat ? keysIn : keys;
        var props = isArr ? undefined$1 : keysFunc(value);
        arrayEach(props || value, function(subValue, key2) {
          if (props) {
            key2 = subValue;
            subValue = value[key2];
          }
          assignValue(result2, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
        });
        return result2;
      }
      function baseConforms(source) {
        var props = keys(source);
        return function(object) {
          return baseConformsTo(object, source, props);
        };
      }
      function baseConformsTo(object, source, props) {
        var length = props.length;
        if (object == null) {
          return !length;
        }
        object = Object2(object);
        while (length--) {
          var key = props[length], predicate = source[key], value = object[key];
          if (value === undefined$1 && !(key in object) || !predicate(value)) {
            return false;
          }
        }
        return true;
      }
      function baseDelay(func, wait, args) {
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        return setTimeout2(function() {
          func.apply(undefined$1, args);
        }, wait);
      }
      function baseDifference(array, values2, iteratee2, comparator) {
        var index2 = -1, includes2 = arrayIncludes, isCommon = true, length = array.length, result2 = [], valuesLength = values2.length;
        if (!length) {
          return result2;
        }
        if (iteratee2) {
          values2 = arrayMap(values2, baseUnary(iteratee2));
        }
        if (comparator) {
          includes2 = arrayIncludesWith;
          isCommon = false;
        } else if (values2.length >= LARGE_ARRAY_SIZE) {
          includes2 = cacheHas;
          isCommon = false;
          values2 = new SetCache(values2);
        }
        outer:
          while (++index2 < length) {
            var value = array[index2], computed = iteratee2 == null ? value : iteratee2(value);
            value = comparator || value !== 0 ? value : 0;
            if (isCommon && computed === computed) {
              var valuesIndex = valuesLength;
              while (valuesIndex--) {
                if (values2[valuesIndex] === computed) {
                  continue outer;
                }
              }
              result2.push(value);
            } else if (!includes2(values2, computed, comparator)) {
              result2.push(value);
            }
          }
        return result2;
      }
      var baseEach = createBaseEach(baseForOwn);
      var baseEachRight = createBaseEach(baseForOwnRight, true);
      function baseEvery(collection, predicate) {
        var result2 = true;
        baseEach(collection, function(value, index2, collection2) {
          result2 = !!predicate(value, index2, collection2);
          return result2;
        });
        return result2;
      }
      function baseExtremum(array, iteratee2, comparator) {
        var index2 = -1, length = array.length;
        while (++index2 < length) {
          var value = array[index2], current = iteratee2(value);
          if (current != null && (computed === undefined$1 ? current === current && !isSymbol(current) : comparator(current, computed))) {
            var computed = current, result2 = value;
          }
        }
        return result2;
      }
      function baseFill(array, value, start, end) {
        var length = array.length;
        start = toInteger(start);
        if (start < 0) {
          start = -start > length ? 0 : length + start;
        }
        end = end === undefined$1 || end > length ? length : toInteger(end);
        if (end < 0) {
          end += length;
        }
        end = start > end ? 0 : toLength(end);
        while (start < end) {
          array[start++] = value;
        }
        return array;
      }
      function baseFilter(collection, predicate) {
        var result2 = [];
        baseEach(collection, function(value, index2, collection2) {
          if (predicate(value, index2, collection2)) {
            result2.push(value);
          }
        });
        return result2;
      }
      function baseFlatten(array, depth, predicate, isStrict, result2) {
        var index2 = -1, length = array.length;
        predicate || (predicate = isFlattenable);
        result2 || (result2 = []);
        while (++index2 < length) {
          var value = array[index2];
          if (depth > 0 && predicate(value)) {
            if (depth > 1) {
              baseFlatten(value, depth - 1, predicate, isStrict, result2);
            } else {
              arrayPush(result2, value);
            }
          } else if (!isStrict) {
            result2[result2.length] = value;
          }
        }
        return result2;
      }
      var baseFor = createBaseFor();
      var baseForRight = createBaseFor(true);
      function baseForOwn(object, iteratee2) {
        return object && baseFor(object, iteratee2, keys);
      }
      function baseForOwnRight(object, iteratee2) {
        return object && baseForRight(object, iteratee2, keys);
      }
      function baseFunctions(object, props) {
        return arrayFilter(props, function(key) {
          return isFunction(object[key]);
        });
      }
      function baseGet(object, path) {
        path = castPath(path, object);
        var index2 = 0, length = path.length;
        while (object != null && index2 < length) {
          object = object[toKey(path[index2++])];
        }
        return index2 && index2 == length ? object : undefined$1;
      }
      function baseGetAllKeys(object, keysFunc, symbolsFunc) {
        var result2 = keysFunc(object);
        return isArray(object) ? result2 : arrayPush(result2, symbolsFunc(object));
      }
      function baseGetTag(value) {
        if (value == null) {
          return value === undefined$1 ? undefinedTag : nullTag;
        }
        return symToStringTag && symToStringTag in Object2(value) ? getRawTag(value) : objectToString(value);
      }
      function baseGt(value, other) {
        return value > other;
      }
      function baseHas(object, key) {
        return object != null && hasOwnProperty.call(object, key);
      }
      function baseHasIn(object, key) {
        return object != null && key in Object2(object);
      }
      function baseInRange(number, start, end) {
        return number >= nativeMin(start, end) && number < nativeMax(start, end);
      }
      function baseIntersection(arrays, iteratee2, comparator) {
        var includes2 = comparator ? arrayIncludesWith : arrayIncludes, length = arrays[0].length, othLength = arrays.length, othIndex = othLength, caches = Array2(othLength), maxLength = Infinity, result2 = [];
        while (othIndex--) {
          var array = arrays[othIndex];
          if (othIndex && iteratee2) {
            array = arrayMap(array, baseUnary(iteratee2));
          }
          maxLength = nativeMin(array.length, maxLength);
          caches[othIndex] = !comparator && (iteratee2 || length >= 120 && array.length >= 120) ? new SetCache(othIndex && array) : undefined$1;
        }
        array = arrays[0];
        var index2 = -1, seen = caches[0];
        outer:
          while (++index2 < length && result2.length < maxLength) {
            var value = array[index2], computed = iteratee2 ? iteratee2(value) : value;
            value = comparator || value !== 0 ? value : 0;
            if (!(seen ? cacheHas(seen, computed) : includes2(result2, computed, comparator))) {
              othIndex = othLength;
              while (--othIndex) {
                var cache = caches[othIndex];
                if (!(cache ? cacheHas(cache, computed) : includes2(arrays[othIndex], computed, comparator))) {
                  continue outer;
                }
              }
              if (seen) {
                seen.push(computed);
              }
              result2.push(value);
            }
          }
        return result2;
      }
      function baseInverter(object, setter, iteratee2, accumulator) {
        baseForOwn(object, function(value, key, object2) {
          setter(accumulator, iteratee2(value), key, object2);
        });
        return accumulator;
      }
      function baseInvoke(object, path, args) {
        path = castPath(path, object);
        object = parent(object, path);
        var func = object == null ? object : object[toKey(last(path))];
        return func == null ? undefined$1 : apply(func, object, args);
      }
      function baseIsArguments(value) {
        return isObjectLike(value) && baseGetTag(value) == argsTag;
      }
      function baseIsArrayBuffer(value) {
        return isObjectLike(value) && baseGetTag(value) == arrayBufferTag;
      }
      function baseIsDate(value) {
        return isObjectLike(value) && baseGetTag(value) == dateTag;
      }
      function baseIsEqual(value, other, bitmask, customizer, stack) {
        if (value === other) {
          return true;
        }
        if (value == null || other == null || !isObjectLike(value) && !isObjectLike(other)) {
          return value !== value && other !== other;
        }
        return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
      }
      function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
        var objIsArr = isArray(object), othIsArr = isArray(other), objTag = objIsArr ? arrayTag : getTag(object), othTag = othIsArr ? arrayTag : getTag(other);
        objTag = objTag == argsTag ? objectTag : objTag;
        othTag = othTag == argsTag ? objectTag : othTag;
        var objIsObj = objTag == objectTag, othIsObj = othTag == objectTag, isSameTag = objTag == othTag;
        if (isSameTag && isBuffer(object)) {
          if (!isBuffer(other)) {
            return false;
          }
          objIsArr = true;
          objIsObj = false;
        }
        if (isSameTag && !objIsObj) {
          stack || (stack = new Stack());
          return objIsArr || isTypedArray(object) ? equalArrays(object, other, bitmask, customizer, equalFunc, stack) : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
        }
        if (!(bitmask & COMPARE_PARTIAL_FLAG)) {
          var objIsWrapped = objIsObj && hasOwnProperty.call(object, "__wrapped__"), othIsWrapped = othIsObj && hasOwnProperty.call(other, "__wrapped__");
          if (objIsWrapped || othIsWrapped) {
            var objUnwrapped = objIsWrapped ? object.value() : object, othUnwrapped = othIsWrapped ? other.value() : other;
            stack || (stack = new Stack());
            return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
          }
        }
        if (!isSameTag) {
          return false;
        }
        stack || (stack = new Stack());
        return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
      }
      function baseIsMap(value) {
        return isObjectLike(value) && getTag(value) == mapTag;
      }
      function baseIsMatch(object, source, matchData, customizer) {
        var index2 = matchData.length, length = index2, noCustomizer = !customizer;
        if (object == null) {
          return !length;
        }
        object = Object2(object);
        while (index2--) {
          var data = matchData[index2];
          if (noCustomizer && data[2] ? data[1] !== object[data[0]] : !(data[0] in object)) {
            return false;
          }
        }
        while (++index2 < length) {
          data = matchData[index2];
          var key = data[0], objValue = object[key], srcValue = data[1];
          if (noCustomizer && data[2]) {
            if (objValue === undefined$1 && !(key in object)) {
              return false;
            }
          } else {
            var stack = new Stack();
            if (customizer) {
              var result2 = customizer(objValue, srcValue, key, object, source, stack);
            }
            if (!(result2 === undefined$1 ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG, customizer, stack) : result2)) {
              return false;
            }
          }
        }
        return true;
      }
      function baseIsNative(value) {
        if (!isObject(value) || isMasked(value)) {
          return false;
        }
        var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
        return pattern.test(toSource(value));
      }
      function baseIsRegExp(value) {
        return isObjectLike(value) && baseGetTag(value) == regexpTag;
      }
      function baseIsSet(value) {
        return isObjectLike(value) && getTag(value) == setTag;
      }
      function baseIsTypedArray(value) {
        return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
      }
      function baseIteratee(value) {
        if (typeof value == "function") {
          return value;
        }
        if (value == null) {
          return identity;
        }
        if (typeof value == "object") {
          return isArray(value) ? baseMatchesProperty(value[0], value[1]) : baseMatches(value);
        }
        return property(value);
      }
      function baseKeys(object) {
        if (!isPrototype(object)) {
          return nativeKeys(object);
        }
        var result2 = [];
        for (var key in Object2(object)) {
          if (hasOwnProperty.call(object, key) && key != "constructor") {
            result2.push(key);
          }
        }
        return result2;
      }
      function baseKeysIn(object) {
        if (!isObject(object)) {
          return nativeKeysIn(object);
        }
        var isProto = isPrototype(object), result2 = [];
        for (var key in object) {
          if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
            result2.push(key);
          }
        }
        return result2;
      }
      function baseLt(value, other) {
        return value < other;
      }
      function baseMap(collection, iteratee2) {
        var index2 = -1, result2 = isArrayLike(collection) ? Array2(collection.length) : [];
        baseEach(collection, function(value, key, collection2) {
          result2[++index2] = iteratee2(value, key, collection2);
        });
        return result2;
      }
      function baseMatches(source) {
        var matchData = getMatchData(source);
        if (matchData.length == 1 && matchData[0][2]) {
          return matchesStrictComparable(matchData[0][0], matchData[0][1]);
        }
        return function(object) {
          return object === source || baseIsMatch(object, source, matchData);
        };
      }
      function baseMatchesProperty(path, srcValue) {
        if (isKey(path) && isStrictComparable(srcValue)) {
          return matchesStrictComparable(toKey(path), srcValue);
        }
        return function(object) {
          var objValue = get(object, path);
          return objValue === undefined$1 && objValue === srcValue ? hasIn(object, path) : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
        };
      }
      function baseMerge(object, source, srcIndex, customizer, stack) {
        if (object === source) {
          return;
        }
        baseFor(source, function(srcValue, key) {
          stack || (stack = new Stack());
          if (isObject(srcValue)) {
            baseMergeDeep(object, source, key, srcIndex, baseMerge, customizer, stack);
          } else {
            var newValue = customizer ? customizer(safeGet(object, key), srcValue, key + "", object, source, stack) : undefined$1;
            if (newValue === undefined$1) {
              newValue = srcValue;
            }
            assignMergeValue(object, key, newValue);
          }
        }, keysIn);
      }
      function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
        var objValue = safeGet(object, key), srcValue = safeGet(source, key), stacked = stack.get(srcValue);
        if (stacked) {
          assignMergeValue(object, key, stacked);
          return;
        }
        var newValue = customizer ? customizer(objValue, srcValue, key + "", object, source, stack) : undefined$1;
        var isCommon = newValue === undefined$1;
        if (isCommon) {
          var isArr = isArray(srcValue), isBuff = !isArr && isBuffer(srcValue), isTyped = !isArr && !isBuff && isTypedArray(srcValue);
          newValue = srcValue;
          if (isArr || isBuff || isTyped) {
            if (isArray(objValue)) {
              newValue = objValue;
            } else if (isArrayLikeObject(objValue)) {
              newValue = copyArray(objValue);
            } else if (isBuff) {
              isCommon = false;
              newValue = cloneBuffer(srcValue, true);
            } else if (isTyped) {
              isCommon = false;
              newValue = cloneTypedArray(srcValue, true);
            } else {
              newValue = [];
            }
          } else if (isPlainObject(srcValue) || isArguments(srcValue)) {
            newValue = objValue;
            if (isArguments(objValue)) {
              newValue = toPlainObject(objValue);
            } else if (!isObject(objValue) || isFunction(objValue)) {
              newValue = initCloneObject(srcValue);
            }
          } else {
            isCommon = false;
          }
        }
        if (isCommon) {
          stack.set(srcValue, newValue);
          mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
          stack["delete"](srcValue);
        }
        assignMergeValue(object, key, newValue);
      }
      function baseNth(array, n) {
        var length = array.length;
        if (!length) {
          return;
        }
        n += n < 0 ? length : 0;
        return isIndex(n, length) ? array[n] : undefined$1;
      }
      function baseOrderBy(collection, iteratees, orders) {
        if (iteratees.length) {
          iteratees = arrayMap(iteratees, function(iteratee2) {
            if (isArray(iteratee2)) {
              return function(value) {
                return baseGet(value, iteratee2.length === 1 ? iteratee2[0] : iteratee2);
              };
            }
            return iteratee2;
          });
        } else {
          iteratees = [identity];
        }
        var index2 = -1;
        iteratees = arrayMap(iteratees, baseUnary(getIteratee()));
        var result2 = baseMap(collection, function(value, key, collection2) {
          var criteria = arrayMap(iteratees, function(iteratee2) {
            return iteratee2(value);
          });
          return { "criteria": criteria, "index": ++index2, "value": value };
        });
        return baseSortBy(result2, function(object, other) {
          return compareMultiple(object, other, orders);
        });
      }
      function basePick(object, paths) {
        return basePickBy(object, paths, function(value, path) {
          return hasIn(object, path);
        });
      }
      function basePickBy(object, paths, predicate) {
        var index2 = -1, length = paths.length, result2 = {};
        while (++index2 < length) {
          var path = paths[index2], value = baseGet(object, path);
          if (predicate(value, path)) {
            baseSet(result2, castPath(path, object), value);
          }
        }
        return result2;
      }
      function basePropertyDeep(path) {
        return function(object) {
          return baseGet(object, path);
        };
      }
      function basePullAll(array, values2, iteratee2, comparator) {
        var indexOf2 = comparator ? baseIndexOfWith : baseIndexOf, index2 = -1, length = values2.length, seen = array;
        if (array === values2) {
          values2 = copyArray(values2);
        }
        if (iteratee2) {
          seen = arrayMap(array, baseUnary(iteratee2));
        }
        while (++index2 < length) {
          var fromIndex = 0, value = values2[index2], computed = iteratee2 ? iteratee2(value) : value;
          while ((fromIndex = indexOf2(seen, computed, fromIndex, comparator)) > -1) {
            if (seen !== array) {
              splice.call(seen, fromIndex, 1);
            }
            splice.call(array, fromIndex, 1);
          }
        }
        return array;
      }
      function basePullAt(array, indexes) {
        var length = array ? indexes.length : 0, lastIndex = length - 1;
        while (length--) {
          var index2 = indexes[length];
          if (length == lastIndex || index2 !== previous) {
            var previous = index2;
            if (isIndex(index2)) {
              splice.call(array, index2, 1);
            } else {
              baseUnset(array, index2);
            }
          }
        }
        return array;
      }
      function baseRandom(lower, upper) {
        return lower + nativeFloor(nativeRandom() * (upper - lower + 1));
      }
      function baseRange(start, end, step, fromRight) {
        var index2 = -1, length = nativeMax(nativeCeil((end - start) / (step || 1)), 0), result2 = Array2(length);
        while (length--) {
          result2[fromRight ? length : ++index2] = start;
          start += step;
        }
        return result2;
      }
      function baseRepeat(string, n) {
        var result2 = "";
        if (!string || n < 1 || n > MAX_SAFE_INTEGER) {
          return result2;
        }
        do {
          if (n % 2) {
            result2 += string;
          }
          n = nativeFloor(n / 2);
          if (n) {
            string += string;
          }
        } while (n);
        return result2;
      }
      function baseRest(func, start) {
        return setToString(overRest(func, start, identity), func + "");
      }
      function baseSample(collection) {
        return arraySample(values(collection));
      }
      function baseSampleSize(collection, n) {
        var array = values(collection);
        return shuffleSelf(array, baseClamp(n, 0, array.length));
      }
      function baseSet(object, path, value, customizer) {
        if (!isObject(object)) {
          return object;
        }
        path = castPath(path, object);
        var index2 = -1, length = path.length, lastIndex = length - 1, nested = object;
        while (nested != null && ++index2 < length) {
          var key = toKey(path[index2]), newValue = value;
          if (key === "__proto__" || key === "constructor" || key === "prototype") {
            return object;
          }
          if (index2 != lastIndex) {
            var objValue = nested[key];
            newValue = customizer ? customizer(objValue, key, nested) : undefined$1;
            if (newValue === undefined$1) {
              newValue = isObject(objValue) ? objValue : isIndex(path[index2 + 1]) ? [] : {};
            }
          }
          assignValue(nested, key, newValue);
          nested = nested[key];
        }
        return object;
      }
      var baseSetData = !metaMap ? identity : function(func, data) {
        metaMap.set(func, data);
        return func;
      };
      var baseSetToString = !defineProperty ? identity : function(func, string) {
        return defineProperty(func, "toString", {
          "configurable": true,
          "enumerable": false,
          "value": constant(string),
          "writable": true
        });
      };
      function baseShuffle(collection) {
        return shuffleSelf(values(collection));
      }
      function baseSlice(array, start, end) {
        var index2 = -1, length = array.length;
        if (start < 0) {
          start = -start > length ? 0 : length + start;
        }
        end = end > length ? length : end;
        if (end < 0) {
          end += length;
        }
        length = start > end ? 0 : end - start >>> 0;
        start >>>= 0;
        var result2 = Array2(length);
        while (++index2 < length) {
          result2[index2] = array[index2 + start];
        }
        return result2;
      }
      function baseSome(collection, predicate) {
        var result2;
        baseEach(collection, function(value, index2, collection2) {
          result2 = predicate(value, index2, collection2);
          return !result2;
        });
        return !!result2;
      }
      function baseSortedIndex(array, value, retHighest) {
        var low = 0, high = array == null ? low : array.length;
        if (typeof value == "number" && value === value && high <= HALF_MAX_ARRAY_LENGTH) {
          while (low < high) {
            var mid = low + high >>> 1, computed = array[mid];
            if (computed !== null && !isSymbol(computed) && (retHighest ? computed <= value : computed < value)) {
              low = mid + 1;
            } else {
              high = mid;
            }
          }
          return high;
        }
        return baseSortedIndexBy(array, value, identity, retHighest);
      }
      function baseSortedIndexBy(array, value, iteratee2, retHighest) {
        var low = 0, high = array == null ? 0 : array.length;
        if (high === 0) {
          return 0;
        }
        value = iteratee2(value);
        var valIsNaN = value !== value, valIsNull = value === null, valIsSymbol = isSymbol(value), valIsUndefined = value === undefined$1;
        while (low < high) {
          var mid = nativeFloor((low + high) / 2), computed = iteratee2(array[mid]), othIsDefined = computed !== undefined$1, othIsNull = computed === null, othIsReflexive = computed === computed, othIsSymbol = isSymbol(computed);
          if (valIsNaN) {
            var setLow = retHighest || othIsReflexive;
          } else if (valIsUndefined) {
            setLow = othIsReflexive && (retHighest || othIsDefined);
          } else if (valIsNull) {
            setLow = othIsReflexive && othIsDefined && (retHighest || !othIsNull);
          } else if (valIsSymbol) {
            setLow = othIsReflexive && othIsDefined && !othIsNull && (retHighest || !othIsSymbol);
          } else if (othIsNull || othIsSymbol) {
            setLow = false;
          } else {
            setLow = retHighest ? computed <= value : computed < value;
          }
          if (setLow) {
            low = mid + 1;
          } else {
            high = mid;
          }
        }
        return nativeMin(high, MAX_ARRAY_INDEX);
      }
      function baseSortedUniq(array, iteratee2) {
        var index2 = -1, length = array.length, resIndex = 0, result2 = [];
        while (++index2 < length) {
          var value = array[index2], computed = iteratee2 ? iteratee2(value) : value;
          if (!index2 || !eq(computed, seen)) {
            var seen = computed;
            result2[resIndex++] = value === 0 ? 0 : value;
          }
        }
        return result2;
      }
      function baseToNumber(value) {
        if (typeof value == "number") {
          return value;
        }
        if (isSymbol(value)) {
          return NAN;
        }
        return +value;
      }
      function baseToString(value) {
        if (typeof value == "string") {
          return value;
        }
        if (isArray(value)) {
          return arrayMap(value, baseToString) + "";
        }
        if (isSymbol(value)) {
          return symbolToString ? symbolToString.call(value) : "";
        }
        var result2 = value + "";
        return result2 == "0" && 1 / value == -INFINITY ? "-0" : result2;
      }
      function baseUniq(array, iteratee2, comparator) {
        var index2 = -1, includes2 = arrayIncludes, length = array.length, isCommon = true, result2 = [], seen = result2;
        if (comparator) {
          isCommon = false;
          includes2 = arrayIncludesWith;
        } else if (length >= LARGE_ARRAY_SIZE) {
          var set2 = iteratee2 ? null : createSet(array);
          if (set2) {
            return setToArray(set2);
          }
          isCommon = false;
          includes2 = cacheHas;
          seen = new SetCache();
        } else {
          seen = iteratee2 ? [] : result2;
        }
        outer:
          while (++index2 < length) {
            var value = array[index2], computed = iteratee2 ? iteratee2(value) : value;
            value = comparator || value !== 0 ? value : 0;
            if (isCommon && computed === computed) {
              var seenIndex = seen.length;
              while (seenIndex--) {
                if (seen[seenIndex] === computed) {
                  continue outer;
                }
              }
              if (iteratee2) {
                seen.push(computed);
              }
              result2.push(value);
            } else if (!includes2(seen, computed, comparator)) {
              if (seen !== result2) {
                seen.push(computed);
              }
              result2.push(value);
            }
          }
        return result2;
      }
      function baseUnset(object, path) {
        path = castPath(path, object);
        object = parent(object, path);
        return object == null || delete object[toKey(last(path))];
      }
      function baseUpdate(object, path, updater, customizer) {
        return baseSet(object, path, updater(baseGet(object, path)), customizer);
      }
      function baseWhile(array, predicate, isDrop, fromRight) {
        var length = array.length, index2 = fromRight ? length : -1;
        while ((fromRight ? index2-- : ++index2 < length) && predicate(array[index2], index2, array)) {
        }
        return isDrop ? baseSlice(array, fromRight ? 0 : index2, fromRight ? index2 + 1 : length) : baseSlice(array, fromRight ? index2 + 1 : 0, fromRight ? length : index2);
      }
      function baseWrapperValue(value, actions) {
        var result2 = value;
        if (result2 instanceof LazyWrapper) {
          result2 = result2.value();
        }
        return arrayReduce(actions, function(result3, action) {
          return action.func.apply(action.thisArg, arrayPush([result3], action.args));
        }, result2);
      }
      function baseXor(arrays, iteratee2, comparator) {
        var length = arrays.length;
        if (length < 2) {
          return length ? baseUniq(arrays[0]) : [];
        }
        var index2 = -1, result2 = Array2(length);
        while (++index2 < length) {
          var array = arrays[index2], othIndex = -1;
          while (++othIndex < length) {
            if (othIndex != index2) {
              result2[index2] = baseDifference(result2[index2] || array, arrays[othIndex], iteratee2, comparator);
            }
          }
        }
        return baseUniq(baseFlatten(result2, 1), iteratee2, comparator);
      }
      function baseZipObject(props, values2, assignFunc) {
        var index2 = -1, length = props.length, valsLength = values2.length, result2 = {};
        while (++index2 < length) {
          var value = index2 < valsLength ? values2[index2] : undefined$1;
          assignFunc(result2, props[index2], value);
        }
        return result2;
      }
      function castArrayLikeObject(value) {
        return isArrayLikeObject(value) ? value : [];
      }
      function castFunction(value) {
        return typeof value == "function" ? value : identity;
      }
      function castPath(value, object) {
        if (isArray(value)) {
          return value;
        }
        return isKey(value, object) ? [value] : stringToPath(toString(value));
      }
      var castRest = baseRest;
      function castSlice(array, start, end) {
        var length = array.length;
        end = end === undefined$1 ? length : end;
        return !start && end >= length ? array : baseSlice(array, start, end);
      }
      var clearTimeout2 = ctxClearTimeout || function(id) {
        return root.clearTimeout(id);
      };
      function cloneBuffer(buffer, isDeep) {
        if (isDeep) {
          return buffer.slice();
        }
        var length = buffer.length, result2 = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
        buffer.copy(result2);
        return result2;
      }
      function cloneArrayBuffer(arrayBuffer) {
        var result2 = new arrayBuffer.constructor(arrayBuffer.byteLength);
        new Uint8Array(result2).set(new Uint8Array(arrayBuffer));
        return result2;
      }
      function cloneDataView(dataView, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
        return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
      }
      function cloneRegExp(regexp) {
        var result2 = new regexp.constructor(regexp.source, reFlags.exec(regexp));
        result2.lastIndex = regexp.lastIndex;
        return result2;
      }
      function cloneSymbol(symbol) {
        return symbolValueOf ? Object2(symbolValueOf.call(symbol)) : {};
      }
      function cloneTypedArray(typedArray, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
        return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
      }
      function compareAscending(value, other) {
        if (value !== other) {
          var valIsDefined = value !== undefined$1, valIsNull = value === null, valIsReflexive = value === value, valIsSymbol = isSymbol(value);
          var othIsDefined = other !== undefined$1, othIsNull = other === null, othIsReflexive = other === other, othIsSymbol = isSymbol(other);
          if (!othIsNull && !othIsSymbol && !valIsSymbol && value > other || valIsSymbol && othIsDefined && othIsReflexive && !othIsNull && !othIsSymbol || valIsNull && othIsDefined && othIsReflexive || !valIsDefined && othIsReflexive || !valIsReflexive) {
            return 1;
          }
          if (!valIsNull && !valIsSymbol && !othIsSymbol && value < other || othIsSymbol && valIsDefined && valIsReflexive && !valIsNull && !valIsSymbol || othIsNull && valIsDefined && valIsReflexive || !othIsDefined && valIsReflexive || !othIsReflexive) {
            return -1;
          }
        }
        return 0;
      }
      function compareMultiple(object, other, orders) {
        var index2 = -1, objCriteria = object.criteria, othCriteria = other.criteria, length = objCriteria.length, ordersLength = orders.length;
        while (++index2 < length) {
          var result2 = compareAscending(objCriteria[index2], othCriteria[index2]);
          if (result2) {
            if (index2 >= ordersLength) {
              return result2;
            }
            var order = orders[index2];
            return result2 * (order == "desc" ? -1 : 1);
          }
        }
        return object.index - other.index;
      }
      function composeArgs(args, partials, holders, isCurried) {
        var argsIndex = -1, argsLength = args.length, holdersLength = holders.length, leftIndex = -1, leftLength = partials.length, rangeLength = nativeMax(argsLength - holdersLength, 0), result2 = Array2(leftLength + rangeLength), isUncurried = !isCurried;
        while (++leftIndex < leftLength) {
          result2[leftIndex] = partials[leftIndex];
        }
        while (++argsIndex < holdersLength) {
          if (isUncurried || argsIndex < argsLength) {
            result2[holders[argsIndex]] = args[argsIndex];
          }
        }
        while (rangeLength--) {
          result2[leftIndex++] = args[argsIndex++];
        }
        return result2;
      }
      function composeArgsRight(args, partials, holders, isCurried) {
        var argsIndex = -1, argsLength = args.length, holdersIndex = -1, holdersLength = holders.length, rightIndex = -1, rightLength = partials.length, rangeLength = nativeMax(argsLength - holdersLength, 0), result2 = Array2(rangeLength + rightLength), isUncurried = !isCurried;
        while (++argsIndex < rangeLength) {
          result2[argsIndex] = args[argsIndex];
        }
        var offset = argsIndex;
        while (++rightIndex < rightLength) {
          result2[offset + rightIndex] = partials[rightIndex];
        }
        while (++holdersIndex < holdersLength) {
          if (isUncurried || argsIndex < argsLength) {
            result2[offset + holders[holdersIndex]] = args[argsIndex++];
          }
        }
        return result2;
      }
      function copyArray(source, array) {
        var index2 = -1, length = source.length;
        array || (array = Array2(length));
        while (++index2 < length) {
          array[index2] = source[index2];
        }
        return array;
      }
      function copyObject(source, props, object, customizer) {
        var isNew = !object;
        object || (object = {});
        var index2 = -1, length = props.length;
        while (++index2 < length) {
          var key = props[index2];
          var newValue = customizer ? customizer(object[key], source[key], key, object, source) : undefined$1;
          if (newValue === undefined$1) {
            newValue = source[key];
          }
          if (isNew) {
            baseAssignValue(object, key, newValue);
          } else {
            assignValue(object, key, newValue);
          }
        }
        return object;
      }
      function copySymbols(source, object) {
        return copyObject(source, getSymbols(source), object);
      }
      function copySymbolsIn(source, object) {
        return copyObject(source, getSymbolsIn(source), object);
      }
      function createAggregator(setter, initializer) {
        return function(collection, iteratee2) {
          var func = isArray(collection) ? arrayAggregator : baseAggregator, accumulator = initializer ? initializer() : {};
          return func(collection, setter, getIteratee(iteratee2, 2), accumulator);
        };
      }
      function createAssigner(assigner) {
        return baseRest(function(object, sources) {
          var index2 = -1, length = sources.length, customizer = length > 1 ? sources[length - 1] : undefined$1, guard = length > 2 ? sources[2] : undefined$1;
          customizer = assigner.length > 3 && typeof customizer == "function" ? (length--, customizer) : undefined$1;
          if (guard && isIterateeCall(sources[0], sources[1], guard)) {
            customizer = length < 3 ? undefined$1 : customizer;
            length = 1;
          }
          object = Object2(object);
          while (++index2 < length) {
            var source = sources[index2];
            if (source) {
              assigner(object, source, index2, customizer);
            }
          }
          return object;
        });
      }
      function createBaseEach(eachFunc, fromRight) {
        return function(collection, iteratee2) {
          if (collection == null) {
            return collection;
          }
          if (!isArrayLike(collection)) {
            return eachFunc(collection, iteratee2);
          }
          var length = collection.length, index2 = fromRight ? length : -1, iterable = Object2(collection);
          while (fromRight ? index2-- : ++index2 < length) {
            if (iteratee2(iterable[index2], index2, iterable) === false) {
              break;
            }
          }
          return collection;
        };
      }
      function createBaseFor(fromRight) {
        return function(object, iteratee2, keysFunc) {
          var index2 = -1, iterable = Object2(object), props = keysFunc(object), length = props.length;
          while (length--) {
            var key = props[fromRight ? length : ++index2];
            if (iteratee2(iterable[key], key, iterable) === false) {
              break;
            }
          }
          return object;
        };
      }
      function createBind(func, bitmask, thisArg) {
        var isBind = bitmask & WRAP_BIND_FLAG, Ctor = createCtor(func);
        function wrapper() {
          var fn = this && this !== root && this instanceof wrapper ? Ctor : func;
          return fn.apply(isBind ? thisArg : this, arguments);
        }
        return wrapper;
      }
      function createCaseFirst(methodName) {
        return function(string) {
          string = toString(string);
          var strSymbols = hasUnicode(string) ? stringToArray(string) : undefined$1;
          var chr = strSymbols ? strSymbols[0] : string.charAt(0);
          var trailing = strSymbols ? castSlice(strSymbols, 1).join("") : string.slice(1);
          return chr[methodName]() + trailing;
        };
      }
      function createCompounder(callback) {
        return function(string) {
          return arrayReduce(words(deburr(string).replace(reApos, "")), callback, "");
        };
      }
      function createCtor(Ctor) {
        return function() {
          var args = arguments;
          switch (args.length) {
            case 0:
              return new Ctor();
            case 1:
              return new Ctor(args[0]);
            case 2:
              return new Ctor(args[0], args[1]);
            case 3:
              return new Ctor(args[0], args[1], args[2]);
            case 4:
              return new Ctor(args[0], args[1], args[2], args[3]);
            case 5:
              return new Ctor(args[0], args[1], args[2], args[3], args[4]);
            case 6:
              return new Ctor(args[0], args[1], args[2], args[3], args[4], args[5]);
            case 7:
              return new Ctor(args[0], args[1], args[2], args[3], args[4], args[5], args[6]);
          }
          var thisBinding = baseCreate(Ctor.prototype), result2 = Ctor.apply(thisBinding, args);
          return isObject(result2) ? result2 : thisBinding;
        };
      }
      function createCurry(func, bitmask, arity) {
        var Ctor = createCtor(func);
        function wrapper() {
          var length = arguments.length, args = Array2(length), index2 = length, placeholder = getHolder(wrapper);
          while (index2--) {
            args[index2] = arguments[index2];
          }
          var holders = length < 3 && args[0] !== placeholder && args[length - 1] !== placeholder ? [] : replaceHolders(args, placeholder);
          length -= holders.length;
          if (length < arity) {
            return createRecurry(
              func,
              bitmask,
              createHybrid,
              wrapper.placeholder,
              undefined$1,
              args,
              holders,
              undefined$1,
              undefined$1,
              arity - length
            );
          }
          var fn = this && this !== root && this instanceof wrapper ? Ctor : func;
          return apply(fn, this, args);
        }
        return wrapper;
      }
      function createFind(findIndexFunc) {
        return function(collection, predicate, fromIndex) {
          var iterable = Object2(collection);
          if (!isArrayLike(collection)) {
            var iteratee2 = getIteratee(predicate, 3);
            collection = keys(collection);
            predicate = function(key) {
              return iteratee2(iterable[key], key, iterable);
            };
          }
          var index2 = findIndexFunc(collection, predicate, fromIndex);
          return index2 > -1 ? iterable[iteratee2 ? collection[index2] : index2] : undefined$1;
        };
      }
      function createFlow(fromRight) {
        return flatRest(function(funcs) {
          var length = funcs.length, index2 = length, prereq = LodashWrapper.prototype.thru;
          if (fromRight) {
            funcs.reverse();
          }
          while (index2--) {
            var func = funcs[index2];
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            if (prereq && !wrapper && getFuncName(func) == "wrapper") {
              var wrapper = new LodashWrapper([], true);
            }
          }
          index2 = wrapper ? index2 : length;
          while (++index2 < length) {
            func = funcs[index2];
            var funcName = getFuncName(func), data = funcName == "wrapper" ? getData(func) : undefined$1;
            if (data && isLaziable(data[0]) && data[1] == (WRAP_ARY_FLAG | WRAP_CURRY_FLAG | WRAP_PARTIAL_FLAG | WRAP_REARG_FLAG) && !data[4].length && data[9] == 1) {
              wrapper = wrapper[getFuncName(data[0])].apply(wrapper, data[3]);
            } else {
              wrapper = func.length == 1 && isLaziable(func) ? wrapper[funcName]() : wrapper.thru(func);
            }
          }
          return function() {
            var args = arguments, value = args[0];
            if (wrapper && args.length == 1 && isArray(value)) {
              return wrapper.plant(value).value();
            }
            var index3 = 0, result2 = length ? funcs[index3].apply(this, args) : value;
            while (++index3 < length) {
              result2 = funcs[index3].call(this, result2);
            }
            return result2;
          };
        });
      }
      function createHybrid(func, bitmask, thisArg, partials, holders, partialsRight, holdersRight, argPos, ary2, arity) {
        var isAry = bitmask & WRAP_ARY_FLAG, isBind = bitmask & WRAP_BIND_FLAG, isBindKey = bitmask & WRAP_BIND_KEY_FLAG, isCurried = bitmask & (WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG), isFlip = bitmask & WRAP_FLIP_FLAG, Ctor = isBindKey ? undefined$1 : createCtor(func);
        function wrapper() {
          var length = arguments.length, args = Array2(length), index2 = length;
          while (index2--) {
            args[index2] = arguments[index2];
          }
          if (isCurried) {
            var placeholder = getHolder(wrapper), holdersCount = countHolders(args, placeholder);
          }
          if (partials) {
            args = composeArgs(args, partials, holders, isCurried);
          }
          if (partialsRight) {
            args = composeArgsRight(args, partialsRight, holdersRight, isCurried);
          }
          length -= holdersCount;
          if (isCurried && length < arity) {
            var newHolders = replaceHolders(args, placeholder);
            return createRecurry(
              func,
              bitmask,
              createHybrid,
              wrapper.placeholder,
              thisArg,
              args,
              newHolders,
              argPos,
              ary2,
              arity - length
            );
          }
          var thisBinding = isBind ? thisArg : this, fn = isBindKey ? thisBinding[func] : func;
          length = args.length;
          if (argPos) {
            args = reorder(args, argPos);
          } else if (isFlip && length > 1) {
            args.reverse();
          }
          if (isAry && ary2 < length) {
            args.length = ary2;
          }
          if (this && this !== root && this instanceof wrapper) {
            fn = Ctor || createCtor(fn);
          }
          return fn.apply(thisBinding, args);
        }
        return wrapper;
      }
      function createInverter(setter, toIteratee) {
        return function(object, iteratee2) {
          return baseInverter(object, setter, toIteratee(iteratee2), {});
        };
      }
      function createMathOperation(operator, defaultValue) {
        return function(value, other) {
          var result2;
          if (value === undefined$1 && other === undefined$1) {
            return defaultValue;
          }
          if (value !== undefined$1) {
            result2 = value;
          }
          if (other !== undefined$1) {
            if (result2 === undefined$1) {
              return other;
            }
            if (typeof value == "string" || typeof other == "string") {
              value = baseToString(value);
              other = baseToString(other);
            } else {
              value = baseToNumber(value);
              other = baseToNumber(other);
            }
            result2 = operator(value, other);
          }
          return result2;
        };
      }
      function createOver(arrayFunc) {
        return flatRest(function(iteratees) {
          iteratees = arrayMap(iteratees, baseUnary(getIteratee()));
          return baseRest(function(args) {
            var thisArg = this;
            return arrayFunc(iteratees, function(iteratee2) {
              return apply(iteratee2, thisArg, args);
            });
          });
        });
      }
      function createPadding(length, chars) {
        chars = chars === undefined$1 ? " " : baseToString(chars);
        var charsLength = chars.length;
        if (charsLength < 2) {
          return charsLength ? baseRepeat(chars, length) : chars;
        }
        var result2 = baseRepeat(chars, nativeCeil(length / stringSize(chars)));
        return hasUnicode(chars) ? castSlice(stringToArray(result2), 0, length).join("") : result2.slice(0, length);
      }
      function createPartial(func, bitmask, thisArg, partials) {
        var isBind = bitmask & WRAP_BIND_FLAG, Ctor = createCtor(func);
        function wrapper() {
          var argsIndex = -1, argsLength = arguments.length, leftIndex = -1, leftLength = partials.length, args = Array2(leftLength + argsLength), fn = this && this !== root && this instanceof wrapper ? Ctor : func;
          while (++leftIndex < leftLength) {
            args[leftIndex] = partials[leftIndex];
          }
          while (argsLength--) {
            args[leftIndex++] = arguments[++argsIndex];
          }
          return apply(fn, isBind ? thisArg : this, args);
        }
        return wrapper;
      }
      function createRange(fromRight) {
        return function(start, end, step) {
          if (step && typeof step != "number" && isIterateeCall(start, end, step)) {
            end = step = undefined$1;
          }
          start = toFinite(start);
          if (end === undefined$1) {
            end = start;
            start = 0;
          } else {
            end = toFinite(end);
          }
          step = step === undefined$1 ? start < end ? 1 : -1 : toFinite(step);
          return baseRange(start, end, step, fromRight);
        };
      }
      function createRelationalOperation(operator) {
        return function(value, other) {
          if (!(typeof value == "string" && typeof other == "string")) {
            value = toNumber(value);
            other = toNumber(other);
          }
          return operator(value, other);
        };
      }
      function createRecurry(func, bitmask, wrapFunc, placeholder, thisArg, partials, holders, argPos, ary2, arity) {
        var isCurry = bitmask & WRAP_CURRY_FLAG, newHolders = isCurry ? holders : undefined$1, newHoldersRight = isCurry ? undefined$1 : holders, newPartials = isCurry ? partials : undefined$1, newPartialsRight = isCurry ? undefined$1 : partials;
        bitmask |= isCurry ? WRAP_PARTIAL_FLAG : WRAP_PARTIAL_RIGHT_FLAG;
        bitmask &= ~(isCurry ? WRAP_PARTIAL_RIGHT_FLAG : WRAP_PARTIAL_FLAG);
        if (!(bitmask & WRAP_CURRY_BOUND_FLAG)) {
          bitmask &= ~(WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG);
        }
        var newData = [
          func,
          bitmask,
          thisArg,
          newPartials,
          newHolders,
          newPartialsRight,
          newHoldersRight,
          argPos,
          ary2,
          arity
        ];
        var result2 = wrapFunc.apply(undefined$1, newData);
        if (isLaziable(func)) {
          setData(result2, newData);
        }
        result2.placeholder = placeholder;
        return setWrapToString(result2, func, bitmask);
      }
      function createRound(methodName) {
        var func = Math2[methodName];
        return function(number, precision) {
          number = toNumber(number);
          precision = precision == null ? 0 : nativeMin(toInteger(precision), 292);
          if (precision && nativeIsFinite(number)) {
            var pair = (toString(number) + "e").split("e"), value = func(pair[0] + "e" + (+pair[1] + precision));
            pair = (toString(value) + "e").split("e");
            return +(pair[0] + "e" + (+pair[1] - precision));
          }
          return func(number);
        };
      }
      var createSet = !(Set && 1 / setToArray(new Set([, -0]))[1] == INFINITY) ? noop2 : function(values2) {
        return new Set(values2);
      };
      function createToPairs(keysFunc) {
        return function(object) {
          var tag = getTag(object);
          if (tag == mapTag) {
            return mapToArray(object);
          }
          if (tag == setTag) {
            return setToPairs(object);
          }
          return baseToPairs(object, keysFunc(object));
        };
      }
      function createWrap(func, bitmask, thisArg, partials, holders, argPos, ary2, arity) {
        var isBindKey = bitmask & WRAP_BIND_KEY_FLAG;
        if (!isBindKey && typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        var length = partials ? partials.length : 0;
        if (!length) {
          bitmask &= ~(WRAP_PARTIAL_FLAG | WRAP_PARTIAL_RIGHT_FLAG);
          partials = holders = undefined$1;
        }
        ary2 = ary2 === undefined$1 ? ary2 : nativeMax(toInteger(ary2), 0);
        arity = arity === undefined$1 ? arity : toInteger(arity);
        length -= holders ? holders.length : 0;
        if (bitmask & WRAP_PARTIAL_RIGHT_FLAG) {
          var partialsRight = partials, holdersRight = holders;
          partials = holders = undefined$1;
        }
        var data = isBindKey ? undefined$1 : getData(func);
        var newData = [
          func,
          bitmask,
          thisArg,
          partials,
          holders,
          partialsRight,
          holdersRight,
          argPos,
          ary2,
          arity
        ];
        if (data) {
          mergeData(newData, data);
        }
        func = newData[0];
        bitmask = newData[1];
        thisArg = newData[2];
        partials = newData[3];
        holders = newData[4];
        arity = newData[9] = newData[9] === undefined$1 ? isBindKey ? 0 : func.length : nativeMax(newData[9] - length, 0);
        if (!arity && bitmask & (WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG)) {
          bitmask &= ~(WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG);
        }
        if (!bitmask || bitmask == WRAP_BIND_FLAG) {
          var result2 = createBind(func, bitmask, thisArg);
        } else if (bitmask == WRAP_CURRY_FLAG || bitmask == WRAP_CURRY_RIGHT_FLAG) {
          result2 = createCurry(func, bitmask, arity);
        } else if ((bitmask == WRAP_PARTIAL_FLAG || bitmask == (WRAP_BIND_FLAG | WRAP_PARTIAL_FLAG)) && !holders.length) {
          result2 = createPartial(func, bitmask, thisArg, partials);
        } else {
          result2 = createHybrid.apply(undefined$1, newData);
        }
        var setter = data ? baseSetData : setData;
        return setWrapToString(setter(result2, newData), func, bitmask);
      }
      function customDefaultsAssignIn(objValue, srcValue, key, object) {
        if (objValue === undefined$1 || eq(objValue, objectProto[key]) && !hasOwnProperty.call(object, key)) {
          return srcValue;
        }
        return objValue;
      }
      function customDefaultsMerge(objValue, srcValue, key, object, source, stack) {
        if (isObject(objValue) && isObject(srcValue)) {
          stack.set(srcValue, objValue);
          baseMerge(objValue, srcValue, undefined$1, customDefaultsMerge, stack);
          stack["delete"](srcValue);
        }
        return objValue;
      }
      function customOmitClone(value) {
        return isPlainObject(value) ? undefined$1 : value;
      }
      function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
        var isPartial = bitmask & COMPARE_PARTIAL_FLAG, arrLength = array.length, othLength = other.length;
        if (arrLength != othLength && !(isPartial && othLength > arrLength)) {
          return false;
        }
        var arrStacked = stack.get(array);
        var othStacked = stack.get(other);
        if (arrStacked && othStacked) {
          return arrStacked == other && othStacked == array;
        }
        var index2 = -1, result2 = true, seen = bitmask & COMPARE_UNORDERED_FLAG ? new SetCache() : undefined$1;
        stack.set(array, other);
        stack.set(other, array);
        while (++index2 < arrLength) {
          var arrValue = array[index2], othValue = other[index2];
          if (customizer) {
            var compared = isPartial ? customizer(othValue, arrValue, index2, other, array, stack) : customizer(arrValue, othValue, index2, array, other, stack);
          }
          if (compared !== undefined$1) {
            if (compared) {
              continue;
            }
            result2 = false;
            break;
          }
          if (seen) {
            if (!arraySome(other, function(othValue2, othIndex) {
              if (!cacheHas(seen, othIndex) && (arrValue === othValue2 || equalFunc(arrValue, othValue2, bitmask, customizer, stack))) {
                return seen.push(othIndex);
              }
            })) {
              result2 = false;
              break;
            }
          } else if (!(arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
            result2 = false;
            break;
          }
        }
        stack["delete"](array);
        stack["delete"](other);
        return result2;
      }
      function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
        switch (tag) {
          case dataViewTag:
            if (object.byteLength != other.byteLength || object.byteOffset != other.byteOffset) {
              return false;
            }
            object = object.buffer;
            other = other.buffer;
          case arrayBufferTag:
            if (object.byteLength != other.byteLength || !equalFunc(new Uint8Array(object), new Uint8Array(other))) {
              return false;
            }
            return true;
          case boolTag:
          case dateTag:
          case numberTag:
            return eq(+object, +other);
          case errorTag:
            return object.name == other.name && object.message == other.message;
          case regexpTag:
          case stringTag:
            return object == other + "";
          case mapTag:
            var convert = mapToArray;
          case setTag:
            var isPartial = bitmask & COMPARE_PARTIAL_FLAG;
            convert || (convert = setToArray);
            if (object.size != other.size && !isPartial) {
              return false;
            }
            var stacked = stack.get(object);
            if (stacked) {
              return stacked == other;
            }
            bitmask |= COMPARE_UNORDERED_FLAG;
            stack.set(object, other);
            var result2 = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
            stack["delete"](object);
            return result2;
          case symbolTag:
            if (symbolValueOf) {
              return symbolValueOf.call(object) == symbolValueOf.call(other);
            }
        }
        return false;
      }
      function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
        var isPartial = bitmask & COMPARE_PARTIAL_FLAG, objProps = getAllKeys(object), objLength = objProps.length, othProps = getAllKeys(other), othLength = othProps.length;
        if (objLength != othLength && !isPartial) {
          return false;
        }
        var index2 = objLength;
        while (index2--) {
          var key = objProps[index2];
          if (!(isPartial ? key in other : hasOwnProperty.call(other, key))) {
            return false;
          }
        }
        var objStacked = stack.get(object);
        var othStacked = stack.get(other);
        if (objStacked && othStacked) {
          return objStacked == other && othStacked == object;
        }
        var result2 = true;
        stack.set(object, other);
        stack.set(other, object);
        var skipCtor = isPartial;
        while (++index2 < objLength) {
          key = objProps[index2];
          var objValue = object[key], othValue = other[key];
          if (customizer) {
            var compared = isPartial ? customizer(othValue, objValue, key, other, object, stack) : customizer(objValue, othValue, key, object, other, stack);
          }
          if (!(compared === undefined$1 ? objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack) : compared)) {
            result2 = false;
            break;
          }
          skipCtor || (skipCtor = key == "constructor");
        }
        if (result2 && !skipCtor) {
          var objCtor = object.constructor, othCtor = other.constructor;
          if (objCtor != othCtor && ("constructor" in object && "constructor" in other) && !(typeof objCtor == "function" && objCtor instanceof objCtor && typeof othCtor == "function" && othCtor instanceof othCtor)) {
            result2 = false;
          }
        }
        stack["delete"](object);
        stack["delete"](other);
        return result2;
      }
      function flatRest(func) {
        return setToString(overRest(func, undefined$1, flatten), func + "");
      }
      function getAllKeys(object) {
        return baseGetAllKeys(object, keys, getSymbols);
      }
      function getAllKeysIn(object) {
        return baseGetAllKeys(object, keysIn, getSymbolsIn);
      }
      var getData = !metaMap ? noop2 : function(func) {
        return metaMap.get(func);
      };
      function getFuncName(func) {
        var result2 = func.name + "", array = realNames[result2], length = hasOwnProperty.call(realNames, result2) ? array.length : 0;
        while (length--) {
          var data = array[length], otherFunc = data.func;
          if (otherFunc == null || otherFunc == func) {
            return data.name;
          }
        }
        return result2;
      }
      function getHolder(func) {
        var object = hasOwnProperty.call(lodash2, "placeholder") ? lodash2 : func;
        return object.placeholder;
      }
      function getIteratee() {
        var result2 = lodash2.iteratee || iteratee;
        result2 = result2 === iteratee ? baseIteratee : result2;
        return arguments.length ? result2(arguments[0], arguments[1]) : result2;
      }
      function getMapData(map2, key) {
        var data = map2.__data__;
        return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
      }
      function getMatchData(object) {
        var result2 = keys(object), length = result2.length;
        while (length--) {
          var key = result2[length], value = object[key];
          result2[length] = [key, value, isStrictComparable(value)];
        }
        return result2;
      }
      function getNative(object, key) {
        var value = getValue(object, key);
        return baseIsNative(value) ? value : undefined$1;
      }
      function getRawTag(value) {
        var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
        try {
          value[symToStringTag] = undefined$1;
          var unmasked = true;
        } catch (e) {
        }
        var result2 = nativeObjectToString.call(value);
        if (unmasked) {
          if (isOwn) {
            value[symToStringTag] = tag;
          } else {
            delete value[symToStringTag];
          }
        }
        return result2;
      }
      var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
        if (object == null) {
          return [];
        }
        object = Object2(object);
        return arrayFilter(nativeGetSymbols(object), function(symbol) {
          return propertyIsEnumerable.call(object, symbol);
        });
      };
      var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
        var result2 = [];
        while (object) {
          arrayPush(result2, getSymbols(object));
          object = getPrototype(object);
        }
        return result2;
      };
      var getTag = baseGetTag;
      if (DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag || Map && getTag(new Map()) != mapTag || Promise2 && getTag(Promise2.resolve()) != promiseTag || Set && getTag(new Set()) != setTag || WeakMap && getTag(new WeakMap()) != weakMapTag) {
        getTag = function(value) {
          var result2 = baseGetTag(value), Ctor = result2 == objectTag ? value.constructor : undefined$1, ctorString = Ctor ? toSource(Ctor) : "";
          if (ctorString) {
            switch (ctorString) {
              case dataViewCtorString:
                return dataViewTag;
              case mapCtorString:
                return mapTag;
              case promiseCtorString:
                return promiseTag;
              case setCtorString:
                return setTag;
              case weakMapCtorString:
                return weakMapTag;
            }
          }
          return result2;
        };
      }
      function getView(start, end, transforms) {
        var index2 = -1, length = transforms.length;
        while (++index2 < length) {
          var data = transforms[index2], size2 = data.size;
          switch (data.type) {
            case "drop":
              start += size2;
              break;
            case "dropRight":
              end -= size2;
              break;
            case "take":
              end = nativeMin(end, start + size2);
              break;
            case "takeRight":
              start = nativeMax(start, end - size2);
              break;
          }
        }
        return { "start": start, "end": end };
      }
      function getWrapDetails(source) {
        var match = source.match(reWrapDetails);
        return match ? match[1].split(reSplitDetails) : [];
      }
      function hasPath(object, path, hasFunc) {
        path = castPath(path, object);
        var index2 = -1, length = path.length, result2 = false;
        while (++index2 < length) {
          var key = toKey(path[index2]);
          if (!(result2 = object != null && hasFunc(object, key))) {
            break;
          }
          object = object[key];
        }
        if (result2 || ++index2 != length) {
          return result2;
        }
        length = object == null ? 0 : object.length;
        return !!length && isLength(length) && isIndex(key, length) && (isArray(object) || isArguments(object));
      }
      function initCloneArray(array) {
        var length = array.length, result2 = new array.constructor(length);
        if (length && typeof array[0] == "string" && hasOwnProperty.call(array, "index")) {
          result2.index = array.index;
          result2.input = array.input;
        }
        return result2;
      }
      function initCloneObject(object) {
        return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
      }
      function initCloneByTag(object, tag, isDeep) {
        var Ctor = object.constructor;
        switch (tag) {
          case arrayBufferTag:
            return cloneArrayBuffer(object);
          case boolTag:
          case dateTag:
            return new Ctor(+object);
          case dataViewTag:
            return cloneDataView(object, isDeep);
          case float32Tag:
          case float64Tag:
          case int8Tag:
          case int16Tag:
          case int32Tag:
          case uint8Tag:
          case uint8ClampedTag:
          case uint16Tag:
          case uint32Tag:
            return cloneTypedArray(object, isDeep);
          case mapTag:
            return new Ctor();
          case numberTag:
          case stringTag:
            return new Ctor(object);
          case regexpTag:
            return cloneRegExp(object);
          case setTag:
            return new Ctor();
          case symbolTag:
            return cloneSymbol(object);
        }
      }
      function insertWrapDetails(source, details) {
        var length = details.length;
        if (!length) {
          return source;
        }
        var lastIndex = length - 1;
        details[lastIndex] = (length > 1 ? "& " : "") + details[lastIndex];
        details = details.join(length > 2 ? ", " : " ");
        return source.replace(reWrapComment, "{\n/* [wrapped with " + details + "] */\n");
      }
      function isFlattenable(value) {
        return isArray(value) || isArguments(value) || !!(spreadableSymbol && value && value[spreadableSymbol]);
      }
      function isIndex(value, length) {
        var type = typeof value;
        length = length == null ? MAX_SAFE_INTEGER : length;
        return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
      }
      function isIterateeCall(value, index2, object) {
        if (!isObject(object)) {
          return false;
        }
        var type = typeof index2;
        if (type == "number" ? isArrayLike(object) && isIndex(index2, object.length) : type == "string" && index2 in object) {
          return eq(object[index2], value);
        }
        return false;
      }
      function isKey(value, object) {
        if (isArray(value)) {
          return false;
        }
        var type = typeof value;
        if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) {
          return true;
        }
        return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object2(object);
      }
      function isKeyable(value) {
        var type = typeof value;
        return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
      }
      function isLaziable(func) {
        var funcName = getFuncName(func), other = lodash2[funcName];
        if (typeof other != "function" || !(funcName in LazyWrapper.prototype)) {
          return false;
        }
        if (func === other) {
          return true;
        }
        var data = getData(other);
        return !!data && func === data[0];
      }
      function isMasked(func) {
        return !!maskSrcKey && maskSrcKey in func;
      }
      var isMaskable = coreJsData ? isFunction : stubFalse;
      function isPrototype(value) {
        var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto;
        return value === proto;
      }
      function isStrictComparable(value) {
        return value === value && !isObject(value);
      }
      function matchesStrictComparable(key, srcValue) {
        return function(object) {
          if (object == null) {
            return false;
          }
          return object[key] === srcValue && (srcValue !== undefined$1 || key in Object2(object));
        };
      }
      function memoizeCapped(func) {
        var result2 = memoize(func, function(key) {
          if (cache.size === MAX_MEMOIZE_SIZE) {
            cache.clear();
          }
          return key;
        });
        var cache = result2.cache;
        return result2;
      }
      function mergeData(data, source) {
        var bitmask = data[1], srcBitmask = source[1], newBitmask = bitmask | srcBitmask, isCommon = newBitmask < (WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG | WRAP_ARY_FLAG);
        var isCombo = srcBitmask == WRAP_ARY_FLAG && bitmask == WRAP_CURRY_FLAG || srcBitmask == WRAP_ARY_FLAG && bitmask == WRAP_REARG_FLAG && data[7].length <= source[8] || srcBitmask == (WRAP_ARY_FLAG | WRAP_REARG_FLAG) && source[7].length <= source[8] && bitmask == WRAP_CURRY_FLAG;
        if (!(isCommon || isCombo)) {
          return data;
        }
        if (srcBitmask & WRAP_BIND_FLAG) {
          data[2] = source[2];
          newBitmask |= bitmask & WRAP_BIND_FLAG ? 0 : WRAP_CURRY_BOUND_FLAG;
        }
        var value = source[3];
        if (value) {
          var partials = data[3];
          data[3] = partials ? composeArgs(partials, value, source[4]) : value;
          data[4] = partials ? replaceHolders(data[3], PLACEHOLDER) : source[4];
        }
        value = source[5];
        if (value) {
          partials = data[5];
          data[5] = partials ? composeArgsRight(partials, value, source[6]) : value;
          data[6] = partials ? replaceHolders(data[5], PLACEHOLDER) : source[6];
        }
        value = source[7];
        if (value) {
          data[7] = value;
        }
        if (srcBitmask & WRAP_ARY_FLAG) {
          data[8] = data[8] == null ? source[8] : nativeMin(data[8], source[8]);
        }
        if (data[9] == null) {
          data[9] = source[9];
        }
        data[0] = source[0];
        data[1] = newBitmask;
        return data;
      }
      function nativeKeysIn(object) {
        var result2 = [];
        if (object != null) {
          for (var key in Object2(object)) {
            result2.push(key);
          }
        }
        return result2;
      }
      function objectToString(value) {
        return nativeObjectToString.call(value);
      }
      function overRest(func, start, transform2) {
        start = nativeMax(start === undefined$1 ? func.length - 1 : start, 0);
        return function() {
          var args = arguments, index2 = -1, length = nativeMax(args.length - start, 0), array = Array2(length);
          while (++index2 < length) {
            array[index2] = args[start + index2];
          }
          index2 = -1;
          var otherArgs = Array2(start + 1);
          while (++index2 < start) {
            otherArgs[index2] = args[index2];
          }
          otherArgs[start] = transform2(array);
          return apply(func, this, otherArgs);
        };
      }
      function parent(object, path) {
        return path.length < 2 ? object : baseGet(object, baseSlice(path, 0, -1));
      }
      function reorder(array, indexes) {
        var arrLength = array.length, length = nativeMin(indexes.length, arrLength), oldArray = copyArray(array);
        while (length--) {
          var index2 = indexes[length];
          array[length] = isIndex(index2, arrLength) ? oldArray[index2] : undefined$1;
        }
        return array;
      }
      function safeGet(object, key) {
        if (key === "constructor" && typeof object[key] === "function") {
          return;
        }
        if (key == "__proto__") {
          return;
        }
        return object[key];
      }
      var setData = shortOut(baseSetData);
      var setTimeout2 = ctxSetTimeout || function(func, wait) {
        return root.setTimeout(func, wait);
      };
      var setToString = shortOut(baseSetToString);
      function setWrapToString(wrapper, reference, bitmask) {
        var source = reference + "";
        return setToString(wrapper, insertWrapDetails(source, updateWrapDetails(getWrapDetails(source), bitmask)));
      }
      function shortOut(func) {
        var count = 0, lastCalled = 0;
        return function() {
          var stamp = nativeNow(), remaining = HOT_SPAN - (stamp - lastCalled);
          lastCalled = stamp;
          if (remaining > 0) {
            if (++count >= HOT_COUNT) {
              return arguments[0];
            }
          } else {
            count = 0;
          }
          return func.apply(undefined$1, arguments);
        };
      }
      function shuffleSelf(array, size2) {
        var index2 = -1, length = array.length, lastIndex = length - 1;
        size2 = size2 === undefined$1 ? length : size2;
        while (++index2 < size2) {
          var rand = baseRandom(index2, lastIndex), value = array[rand];
          array[rand] = array[index2];
          array[index2] = value;
        }
        array.length = size2;
        return array;
      }
      var stringToPath = memoizeCapped(function(string) {
        var result2 = [];
        if (string.charCodeAt(0) === 46) {
          result2.push("");
        }
        string.replace(rePropName, function(match, number, quote, subString) {
          result2.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
        });
        return result2;
      });
      function toKey(value) {
        if (typeof value == "string" || isSymbol(value)) {
          return value;
        }
        var result2 = value + "";
        return result2 == "0" && 1 / value == -INFINITY ? "-0" : result2;
      }
      function toSource(func) {
        if (func != null) {
          try {
            return funcToString.call(func);
          } catch (e) {
          }
          try {
            return func + "";
          } catch (e) {
          }
        }
        return "";
      }
      function updateWrapDetails(details, bitmask) {
        arrayEach(wrapFlags, function(pair) {
          var value = "_." + pair[0];
          if (bitmask & pair[1] && !arrayIncludes(details, value)) {
            details.push(value);
          }
        });
        return details.sort();
      }
      function wrapperClone(wrapper) {
        if (wrapper instanceof LazyWrapper) {
          return wrapper.clone();
        }
        var result2 = new LodashWrapper(wrapper.__wrapped__, wrapper.__chain__);
        result2.__actions__ = copyArray(wrapper.__actions__);
        result2.__index__ = wrapper.__index__;
        result2.__values__ = wrapper.__values__;
        return result2;
      }
      function chunk(array, size2, guard) {
        if (guard ? isIterateeCall(array, size2, guard) : size2 === undefined$1) {
          size2 = 1;
        } else {
          size2 = nativeMax(toInteger(size2), 0);
        }
        var length = array == null ? 0 : array.length;
        if (!length || size2 < 1) {
          return [];
        }
        var index2 = 0, resIndex = 0, result2 = Array2(nativeCeil(length / size2));
        while (index2 < length) {
          result2[resIndex++] = baseSlice(array, index2, index2 += size2);
        }
        return result2;
      }
      function compact(array) {
        var index2 = -1, length = array == null ? 0 : array.length, resIndex = 0, result2 = [];
        while (++index2 < length) {
          var value = array[index2];
          if (value) {
            result2[resIndex++] = value;
          }
        }
        return result2;
      }
      function concat() {
        var length = arguments.length;
        if (!length) {
          return [];
        }
        var args = Array2(length - 1), array = arguments[0], index2 = length;
        while (index2--) {
          args[index2 - 1] = arguments[index2];
        }
        return arrayPush(isArray(array) ? copyArray(array) : [array], baseFlatten(args, 1));
      }
      var difference = baseRest(function(array, values2) {
        return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values2, 1, isArrayLikeObject, true)) : [];
      });
      var differenceBy = baseRest(function(array, values2) {
        var iteratee2 = last(values2);
        if (isArrayLikeObject(iteratee2)) {
          iteratee2 = undefined$1;
        }
        return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values2, 1, isArrayLikeObject, true), getIteratee(iteratee2, 2)) : [];
      });
      var differenceWith = baseRest(function(array, values2) {
        var comparator = last(values2);
        if (isArrayLikeObject(comparator)) {
          comparator = undefined$1;
        }
        return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values2, 1, isArrayLikeObject, true), undefined$1, comparator) : [];
      });
      function drop(array, n, guard) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        n = guard || n === undefined$1 ? 1 : toInteger(n);
        return baseSlice(array, n < 0 ? 0 : n, length);
      }
      function dropRight(array, n, guard) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        n = guard || n === undefined$1 ? 1 : toInteger(n);
        n = length - n;
        return baseSlice(array, 0, n < 0 ? 0 : n);
      }
      function dropRightWhile(array, predicate) {
        return array && array.length ? baseWhile(array, getIteratee(predicate, 3), true, true) : [];
      }
      function dropWhile(array, predicate) {
        return array && array.length ? baseWhile(array, getIteratee(predicate, 3), true) : [];
      }
      function fill(array, value, start, end) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        if (start && typeof start != "number" && isIterateeCall(array, value, start)) {
          start = 0;
          end = length;
        }
        return baseFill(array, value, start, end);
      }
      function findIndex(array, predicate, fromIndex) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return -1;
        }
        var index2 = fromIndex == null ? 0 : toInteger(fromIndex);
        if (index2 < 0) {
          index2 = nativeMax(length + index2, 0);
        }
        return baseFindIndex(array, getIteratee(predicate, 3), index2);
      }
      function findLastIndex(array, predicate, fromIndex) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return -1;
        }
        var index2 = length - 1;
        if (fromIndex !== undefined$1) {
          index2 = toInteger(fromIndex);
          index2 = fromIndex < 0 ? nativeMax(length + index2, 0) : nativeMin(index2, length - 1);
        }
        return baseFindIndex(array, getIteratee(predicate, 3), index2, true);
      }
      function flatten(array) {
        var length = array == null ? 0 : array.length;
        return length ? baseFlatten(array, 1) : [];
      }
      function flattenDeep(array) {
        var length = array == null ? 0 : array.length;
        return length ? baseFlatten(array, INFINITY) : [];
      }
      function flattenDepth(array, depth) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        depth = depth === undefined$1 ? 1 : toInteger(depth);
        return baseFlatten(array, depth);
      }
      function fromPairs(pairs) {
        var index2 = -1, length = pairs == null ? 0 : pairs.length, result2 = {};
        while (++index2 < length) {
          var pair = pairs[index2];
          result2[pair[0]] = pair[1];
        }
        return result2;
      }
      function head(array) {
        return array && array.length ? array[0] : undefined$1;
      }
      function indexOf(array, value, fromIndex) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return -1;
        }
        var index2 = fromIndex == null ? 0 : toInteger(fromIndex);
        if (index2 < 0) {
          index2 = nativeMax(length + index2, 0);
        }
        return baseIndexOf(array, value, index2);
      }
      function initial(array) {
        var length = array == null ? 0 : array.length;
        return length ? baseSlice(array, 0, -1) : [];
      }
      var intersection = baseRest(function(arrays) {
        var mapped = arrayMap(arrays, castArrayLikeObject);
        return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped) : [];
      });
      var intersectionBy = baseRest(function(arrays) {
        var iteratee2 = last(arrays), mapped = arrayMap(arrays, castArrayLikeObject);
        if (iteratee2 === last(mapped)) {
          iteratee2 = undefined$1;
        } else {
          mapped.pop();
        }
        return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped, getIteratee(iteratee2, 2)) : [];
      });
      var intersectionWith = baseRest(function(arrays) {
        var comparator = last(arrays), mapped = arrayMap(arrays, castArrayLikeObject);
        comparator = typeof comparator == "function" ? comparator : undefined$1;
        if (comparator) {
          mapped.pop();
        }
        return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped, undefined$1, comparator) : [];
      });
      function join(array, separator) {
        return array == null ? "" : nativeJoin.call(array, separator);
      }
      function last(array) {
        var length = array == null ? 0 : array.length;
        return length ? array[length - 1] : undefined$1;
      }
      function lastIndexOf(array, value, fromIndex) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return -1;
        }
        var index2 = length;
        if (fromIndex !== undefined$1) {
          index2 = toInteger(fromIndex);
          index2 = index2 < 0 ? nativeMax(length + index2, 0) : nativeMin(index2, length - 1);
        }
        return value === value ? strictLastIndexOf(array, value, index2) : baseFindIndex(array, baseIsNaN, index2, true);
      }
      function nth(array, n) {
        return array && array.length ? baseNth(array, toInteger(n)) : undefined$1;
      }
      var pull = baseRest(pullAll);
      function pullAll(array, values2) {
        return array && array.length && values2 && values2.length ? basePullAll(array, values2) : array;
      }
      function pullAllBy(array, values2, iteratee2) {
        return array && array.length && values2 && values2.length ? basePullAll(array, values2, getIteratee(iteratee2, 2)) : array;
      }
      function pullAllWith(array, values2, comparator) {
        return array && array.length && values2 && values2.length ? basePullAll(array, values2, undefined$1, comparator) : array;
      }
      var pullAt = flatRest(function(array, indexes) {
        var length = array == null ? 0 : array.length, result2 = baseAt(array, indexes);
        basePullAt(array, arrayMap(indexes, function(index2) {
          return isIndex(index2, length) ? +index2 : index2;
        }).sort(compareAscending));
        return result2;
      });
      function remove(array, predicate) {
        var result2 = [];
        if (!(array && array.length)) {
          return result2;
        }
        var index2 = -1, indexes = [], length = array.length;
        predicate = getIteratee(predicate, 3);
        while (++index2 < length) {
          var value = array[index2];
          if (predicate(value, index2, array)) {
            result2.push(value);
            indexes.push(index2);
          }
        }
        basePullAt(array, indexes);
        return result2;
      }
      function reverse(array) {
        return array == null ? array : nativeReverse.call(array);
      }
      function slice(array, start, end) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        if (end && typeof end != "number" && isIterateeCall(array, start, end)) {
          start = 0;
          end = length;
        } else {
          start = start == null ? 0 : toInteger(start);
          end = end === undefined$1 ? length : toInteger(end);
        }
        return baseSlice(array, start, end);
      }
      function sortedIndex(array, value) {
        return baseSortedIndex(array, value);
      }
      function sortedIndexBy(array, value, iteratee2) {
        return baseSortedIndexBy(array, value, getIteratee(iteratee2, 2));
      }
      function sortedIndexOf(array, value) {
        var length = array == null ? 0 : array.length;
        if (length) {
          var index2 = baseSortedIndex(array, value);
          if (index2 < length && eq(array[index2], value)) {
            return index2;
          }
        }
        return -1;
      }
      function sortedLastIndex(array, value) {
        return baseSortedIndex(array, value, true);
      }
      function sortedLastIndexBy(array, value, iteratee2) {
        return baseSortedIndexBy(array, value, getIteratee(iteratee2, 2), true);
      }
      function sortedLastIndexOf(array, value) {
        var length = array == null ? 0 : array.length;
        if (length) {
          var index2 = baseSortedIndex(array, value, true) - 1;
          if (eq(array[index2], value)) {
            return index2;
          }
        }
        return -1;
      }
      function sortedUniq(array) {
        return array && array.length ? baseSortedUniq(array) : [];
      }
      function sortedUniqBy(array, iteratee2) {
        return array && array.length ? baseSortedUniq(array, getIteratee(iteratee2, 2)) : [];
      }
      function tail(array) {
        var length = array == null ? 0 : array.length;
        return length ? baseSlice(array, 1, length) : [];
      }
      function take(array, n, guard) {
        if (!(array && array.length)) {
          return [];
        }
        n = guard || n === undefined$1 ? 1 : toInteger(n);
        return baseSlice(array, 0, n < 0 ? 0 : n);
      }
      function takeRight(array, n, guard) {
        var length = array == null ? 0 : array.length;
        if (!length) {
          return [];
        }
        n = guard || n === undefined$1 ? 1 : toInteger(n);
        n = length - n;
        return baseSlice(array, n < 0 ? 0 : n, length);
      }
      function takeRightWhile(array, predicate) {
        return array && array.length ? baseWhile(array, getIteratee(predicate, 3), false, true) : [];
      }
      function takeWhile(array, predicate) {
        return array && array.length ? baseWhile(array, getIteratee(predicate, 3)) : [];
      }
      var union = baseRest(function(arrays) {
        return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true));
      });
      var unionBy = baseRest(function(arrays) {
        var iteratee2 = last(arrays);
        if (isArrayLikeObject(iteratee2)) {
          iteratee2 = undefined$1;
        }
        return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true), getIteratee(iteratee2, 2));
      });
      var unionWith = baseRest(function(arrays) {
        var comparator = last(arrays);
        comparator = typeof comparator == "function" ? comparator : undefined$1;
        return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true), undefined$1, comparator);
      });
      function uniq(array) {
        return array && array.length ? baseUniq(array) : [];
      }
      function uniqBy(array, iteratee2) {
        return array && array.length ? baseUniq(array, getIteratee(iteratee2, 2)) : [];
      }
      function uniqWith(array, comparator) {
        comparator = typeof comparator == "function" ? comparator : undefined$1;
        return array && array.length ? baseUniq(array, undefined$1, comparator) : [];
      }
      function unzip(array) {
        if (!(array && array.length)) {
          return [];
        }
        var length = 0;
        array = arrayFilter(array, function(group) {
          if (isArrayLikeObject(group)) {
            length = nativeMax(group.length, length);
            return true;
          }
        });
        return baseTimes(length, function(index2) {
          return arrayMap(array, baseProperty(index2));
        });
      }
      function unzipWith(array, iteratee2) {
        if (!(array && array.length)) {
          return [];
        }
        var result2 = unzip(array);
        if (iteratee2 == null) {
          return result2;
        }
        return arrayMap(result2, function(group) {
          return apply(iteratee2, undefined$1, group);
        });
      }
      var without = baseRest(function(array, values2) {
        return isArrayLikeObject(array) ? baseDifference(array, values2) : [];
      });
      var xor = baseRest(function(arrays) {
        return baseXor(arrayFilter(arrays, isArrayLikeObject));
      });
      var xorBy = baseRest(function(arrays) {
        var iteratee2 = last(arrays);
        if (isArrayLikeObject(iteratee2)) {
          iteratee2 = undefined$1;
        }
        return baseXor(arrayFilter(arrays, isArrayLikeObject), getIteratee(iteratee2, 2));
      });
      var xorWith = baseRest(function(arrays) {
        var comparator = last(arrays);
        comparator = typeof comparator == "function" ? comparator : undefined$1;
        return baseXor(arrayFilter(arrays, isArrayLikeObject), undefined$1, comparator);
      });
      var zip = baseRest(unzip);
      function zipObject(props, values2) {
        return baseZipObject(props || [], values2 || [], assignValue);
      }
      function zipObjectDeep(props, values2) {
        return baseZipObject(props || [], values2 || [], baseSet);
      }
      var zipWith = baseRest(function(arrays) {
        var length = arrays.length, iteratee2 = length > 1 ? arrays[length - 1] : undefined$1;
        iteratee2 = typeof iteratee2 == "function" ? (arrays.pop(), iteratee2) : undefined$1;
        return unzipWith(arrays, iteratee2);
      });
      function chain(value) {
        var result2 = lodash2(value);
        result2.__chain__ = true;
        return result2;
      }
      function tap(value, interceptor) {
        interceptor(value);
        return value;
      }
      function thru(value, interceptor) {
        return interceptor(value);
      }
      var wrapperAt = flatRest(function(paths) {
        var length = paths.length, start = length ? paths[0] : 0, value = this.__wrapped__, interceptor = function(object) {
          return baseAt(object, paths);
        };
        if (length > 1 || this.__actions__.length || !(value instanceof LazyWrapper) || !isIndex(start)) {
          return this.thru(interceptor);
        }
        value = value.slice(start, +start + (length ? 1 : 0));
        value.__actions__.push({
          "func": thru,
          "args": [interceptor],
          "thisArg": undefined$1
        });
        return new LodashWrapper(value, this.__chain__).thru(function(array) {
          if (length && !array.length) {
            array.push(undefined$1);
          }
          return array;
        });
      });
      function wrapperChain() {
        return chain(this);
      }
      function wrapperCommit() {
        return new LodashWrapper(this.value(), this.__chain__);
      }
      function wrapperNext() {
        if (this.__values__ === undefined$1) {
          this.__values__ = toArray(this.value());
        }
        var done = this.__index__ >= this.__values__.length, value = done ? undefined$1 : this.__values__[this.__index__++];
        return { "done": done, "value": value };
      }
      function wrapperToIterator() {
        return this;
      }
      function wrapperPlant(value) {
        var result2, parent2 = this;
        while (parent2 instanceof baseLodash) {
          var clone2 = wrapperClone(parent2);
          clone2.__index__ = 0;
          clone2.__values__ = undefined$1;
          if (result2) {
            previous.__wrapped__ = clone2;
          } else {
            result2 = clone2;
          }
          var previous = clone2;
          parent2 = parent2.__wrapped__;
        }
        previous.__wrapped__ = value;
        return result2;
      }
      function wrapperReverse() {
        var value = this.__wrapped__;
        if (value instanceof LazyWrapper) {
          var wrapped = value;
          if (this.__actions__.length) {
            wrapped = new LazyWrapper(this);
          }
          wrapped = wrapped.reverse();
          wrapped.__actions__.push({
            "func": thru,
            "args": [reverse],
            "thisArg": undefined$1
          });
          return new LodashWrapper(wrapped, this.__chain__);
        }
        return this.thru(reverse);
      }
      function wrapperValue() {
        return baseWrapperValue(this.__wrapped__, this.__actions__);
      }
      var countBy = createAggregator(function(result2, value, key) {
        if (hasOwnProperty.call(result2, key)) {
          ++result2[key];
        } else {
          baseAssignValue(result2, key, 1);
        }
      });
      function every(collection, predicate, guard) {
        var func = isArray(collection) ? arrayEvery : baseEvery;
        if (guard && isIterateeCall(collection, predicate, guard)) {
          predicate = undefined$1;
        }
        return func(collection, getIteratee(predicate, 3));
      }
      function filter(collection, predicate) {
        var func = isArray(collection) ? arrayFilter : baseFilter;
        return func(collection, getIteratee(predicate, 3));
      }
      var find = createFind(findIndex);
      var findLast = createFind(findLastIndex);
      function flatMap(collection, iteratee2) {
        return baseFlatten(map(collection, iteratee2), 1);
      }
      function flatMapDeep(collection, iteratee2) {
        return baseFlatten(map(collection, iteratee2), INFINITY);
      }
      function flatMapDepth(collection, iteratee2, depth) {
        depth = depth === undefined$1 ? 1 : toInteger(depth);
        return baseFlatten(map(collection, iteratee2), depth);
      }
      function forEach(collection, iteratee2) {
        var func = isArray(collection) ? arrayEach : baseEach;
        return func(collection, getIteratee(iteratee2, 3));
      }
      function forEachRight(collection, iteratee2) {
        var func = isArray(collection) ? arrayEachRight : baseEachRight;
        return func(collection, getIteratee(iteratee2, 3));
      }
      var groupBy = createAggregator(function(result2, value, key) {
        if (hasOwnProperty.call(result2, key)) {
          result2[key].push(value);
        } else {
          baseAssignValue(result2, key, [value]);
        }
      });
      function includes(collection, value, fromIndex, guard) {
        collection = isArrayLike(collection) ? collection : values(collection);
        fromIndex = fromIndex && !guard ? toInteger(fromIndex) : 0;
        var length = collection.length;
        if (fromIndex < 0) {
          fromIndex = nativeMax(length + fromIndex, 0);
        }
        return isString(collection) ? fromIndex <= length && collection.indexOf(value, fromIndex) > -1 : !!length && baseIndexOf(collection, value, fromIndex) > -1;
      }
      var invokeMap = baseRest(function(collection, path, args) {
        var index2 = -1, isFunc = typeof path == "function", result2 = isArrayLike(collection) ? Array2(collection.length) : [];
        baseEach(collection, function(value) {
          result2[++index2] = isFunc ? apply(path, value, args) : baseInvoke(value, path, args);
        });
        return result2;
      });
      var keyBy = createAggregator(function(result2, value, key) {
        baseAssignValue(result2, key, value);
      });
      function map(collection, iteratee2) {
        var func = isArray(collection) ? arrayMap : baseMap;
        return func(collection, getIteratee(iteratee2, 3));
      }
      function orderBy(collection, iteratees, orders, guard) {
        if (collection == null) {
          return [];
        }
        if (!isArray(iteratees)) {
          iteratees = iteratees == null ? [] : [iteratees];
        }
        orders = guard ? undefined$1 : orders;
        if (!isArray(orders)) {
          orders = orders == null ? [] : [orders];
        }
        return baseOrderBy(collection, iteratees, orders);
      }
      var partition = createAggregator(function(result2, value, key) {
        result2[key ? 0 : 1].push(value);
      }, function() {
        return [[], []];
      });
      function reduce(collection, iteratee2, accumulator) {
        var func = isArray(collection) ? arrayReduce : baseReduce, initAccum = arguments.length < 3;
        return func(collection, getIteratee(iteratee2, 4), accumulator, initAccum, baseEach);
      }
      function reduceRight(collection, iteratee2, accumulator) {
        var func = isArray(collection) ? arrayReduceRight : baseReduce, initAccum = arguments.length < 3;
        return func(collection, getIteratee(iteratee2, 4), accumulator, initAccum, baseEachRight);
      }
      function reject(collection, predicate) {
        var func = isArray(collection) ? arrayFilter : baseFilter;
        return func(collection, negate(getIteratee(predicate, 3)));
      }
      function sample(collection) {
        var func = isArray(collection) ? arraySample : baseSample;
        return func(collection);
      }
      function sampleSize(collection, n, guard) {
        if (guard ? isIterateeCall(collection, n, guard) : n === undefined$1) {
          n = 1;
        } else {
          n = toInteger(n);
        }
        var func = isArray(collection) ? arraySampleSize : baseSampleSize;
        return func(collection, n);
      }
      function shuffle(collection) {
        var func = isArray(collection) ? arrayShuffle : baseShuffle;
        return func(collection);
      }
      function size(collection) {
        if (collection == null) {
          return 0;
        }
        if (isArrayLike(collection)) {
          return isString(collection) ? stringSize(collection) : collection.length;
        }
        var tag = getTag(collection);
        if (tag == mapTag || tag == setTag) {
          return collection.size;
        }
        return baseKeys(collection).length;
      }
      function some(collection, predicate, guard) {
        var func = isArray(collection) ? arraySome : baseSome;
        if (guard && isIterateeCall(collection, predicate, guard)) {
          predicate = undefined$1;
        }
        return func(collection, getIteratee(predicate, 3));
      }
      var sortBy = baseRest(function(collection, iteratees) {
        if (collection == null) {
          return [];
        }
        var length = iteratees.length;
        if (length > 1 && isIterateeCall(collection, iteratees[0], iteratees[1])) {
          iteratees = [];
        } else if (length > 2 && isIterateeCall(iteratees[0], iteratees[1], iteratees[2])) {
          iteratees = [iteratees[0]];
        }
        return baseOrderBy(collection, baseFlatten(iteratees, 1), []);
      });
      var now = ctxNow || function() {
        return root.Date.now();
      };
      function after(n, func) {
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        n = toInteger(n);
        return function() {
          if (--n < 1) {
            return func.apply(this, arguments);
          }
        };
      }
      function ary(func, n, guard) {
        n = guard ? undefined$1 : n;
        n = func && n == null ? func.length : n;
        return createWrap(func, WRAP_ARY_FLAG, undefined$1, undefined$1, undefined$1, undefined$1, n);
      }
      function before(n, func) {
        var result2;
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        n = toInteger(n);
        return function() {
          if (--n > 0) {
            result2 = func.apply(this, arguments);
          }
          if (n <= 1) {
            func = undefined$1;
          }
          return result2;
        };
      }
      var bind = baseRest(function(func, thisArg, partials) {
        var bitmask = WRAP_BIND_FLAG;
        if (partials.length) {
          var holders = replaceHolders(partials, getHolder(bind));
          bitmask |= WRAP_PARTIAL_FLAG;
        }
        return createWrap(func, bitmask, thisArg, partials, holders);
      });
      var bindKey = baseRest(function(object, key, partials) {
        var bitmask = WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG;
        if (partials.length) {
          var holders = replaceHolders(partials, getHolder(bindKey));
          bitmask |= WRAP_PARTIAL_FLAG;
        }
        return createWrap(key, bitmask, object, partials, holders);
      });
      function curry(func, arity, guard) {
        arity = guard ? undefined$1 : arity;
        var result2 = createWrap(func, WRAP_CURRY_FLAG, undefined$1, undefined$1, undefined$1, undefined$1, undefined$1, arity);
        result2.placeholder = curry.placeholder;
        return result2;
      }
      function curryRight(func, arity, guard) {
        arity = guard ? undefined$1 : arity;
        var result2 = createWrap(func, WRAP_CURRY_RIGHT_FLAG, undefined$1, undefined$1, undefined$1, undefined$1, undefined$1, arity);
        result2.placeholder = curryRight.placeholder;
        return result2;
      }
      function debounce(func, wait, options) {
        var lastArgs, lastThis, maxWait, result2, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        wait = toNumber(wait) || 0;
        if (isObject(options)) {
          leading = !!options.leading;
          maxing = "maxWait" in options;
          maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
          trailing = "trailing" in options ? !!options.trailing : trailing;
        }
        function invokeFunc(time) {
          var args = lastArgs, thisArg = lastThis;
          lastArgs = lastThis = undefined$1;
          lastInvokeTime = time;
          result2 = func.apply(thisArg, args);
          return result2;
        }
        function leadingEdge(time) {
          lastInvokeTime = time;
          timerId = setTimeout2(timerExpired, wait);
          return leading ? invokeFunc(time) : result2;
        }
        function remainingWait(time) {
          var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
          return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
        }
        function shouldInvoke(time) {
          var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
          return lastCallTime === undefined$1 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
        }
        function timerExpired() {
          var time = now();
          if (shouldInvoke(time)) {
            return trailingEdge(time);
          }
          timerId = setTimeout2(timerExpired, remainingWait(time));
        }
        function trailingEdge(time) {
          timerId = undefined$1;
          if (trailing && lastArgs) {
            return invokeFunc(time);
          }
          lastArgs = lastThis = undefined$1;
          return result2;
        }
        function cancel() {
          if (timerId !== undefined$1) {
            clearTimeout2(timerId);
          }
          lastInvokeTime = 0;
          lastArgs = lastCallTime = lastThis = timerId = undefined$1;
        }
        function flush() {
          return timerId === undefined$1 ? result2 : trailingEdge(now());
        }
        function debounced() {
          var time = now(), isInvoking = shouldInvoke(time);
          lastArgs = arguments;
          lastThis = this;
          lastCallTime = time;
          if (isInvoking) {
            if (timerId === undefined$1) {
              return leadingEdge(lastCallTime);
            }
            if (maxing) {
              clearTimeout2(timerId);
              timerId = setTimeout2(timerExpired, wait);
              return invokeFunc(lastCallTime);
            }
          }
          if (timerId === undefined$1) {
            timerId = setTimeout2(timerExpired, wait);
          }
          return result2;
        }
        debounced.cancel = cancel;
        debounced.flush = flush;
        return debounced;
      }
      var defer = baseRest(function(func, args) {
        return baseDelay(func, 1, args);
      });
      var delay = baseRest(function(func, wait, args) {
        return baseDelay(func, toNumber(wait) || 0, args);
      });
      function flip(func) {
        return createWrap(func, WRAP_FLIP_FLAG);
      }
      function memoize(func, resolver) {
        if (typeof func != "function" || resolver != null && typeof resolver != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        var memoized = function() {
          var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
          if (cache.has(key)) {
            return cache.get(key);
          }
          var result2 = func.apply(this, args);
          memoized.cache = cache.set(key, result2) || cache;
          return result2;
        };
        memoized.cache = new (memoize.Cache || MapCache)();
        return memoized;
      }
      memoize.Cache = MapCache;
      function negate(predicate) {
        if (typeof predicate != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        return function() {
          var args = arguments;
          switch (args.length) {
            case 0:
              return !predicate.call(this);
            case 1:
              return !predicate.call(this, args[0]);
            case 2:
              return !predicate.call(this, args[0], args[1]);
            case 3:
              return !predicate.call(this, args[0], args[1], args[2]);
          }
          return !predicate.apply(this, args);
        };
      }
      function once(func) {
        return before(2, func);
      }
      var overArgs = castRest(function(func, transforms) {
        transforms = transforms.length == 1 && isArray(transforms[0]) ? arrayMap(transforms[0], baseUnary(getIteratee())) : arrayMap(baseFlatten(transforms, 1), baseUnary(getIteratee()));
        var funcsLength = transforms.length;
        return baseRest(function(args) {
          var index2 = -1, length = nativeMin(args.length, funcsLength);
          while (++index2 < length) {
            args[index2] = transforms[index2].call(this, args[index2]);
          }
          return apply(func, this, args);
        });
      });
      var partial = baseRest(function(func, partials) {
        var holders = replaceHolders(partials, getHolder(partial));
        return createWrap(func, WRAP_PARTIAL_FLAG, undefined$1, partials, holders);
      });
      var partialRight = baseRest(function(func, partials) {
        var holders = replaceHolders(partials, getHolder(partialRight));
        return createWrap(func, WRAP_PARTIAL_RIGHT_FLAG, undefined$1, partials, holders);
      });
      var rearg = flatRest(function(func, indexes) {
        return createWrap(func, WRAP_REARG_FLAG, undefined$1, undefined$1, undefined$1, indexes);
      });
      function rest(func, start) {
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        start = start === undefined$1 ? start : toInteger(start);
        return baseRest(func, start);
      }
      function spread(func, start) {
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        start = start == null ? 0 : nativeMax(toInteger(start), 0);
        return baseRest(function(args) {
          var array = args[start], otherArgs = castSlice(args, 0, start);
          if (array) {
            arrayPush(otherArgs, array);
          }
          return apply(func, this, otherArgs);
        });
      }
      function throttle(func, wait, options) {
        var leading = true, trailing = true;
        if (typeof func != "function") {
          throw new TypeError2(FUNC_ERROR_TEXT);
        }
        if (isObject(options)) {
          leading = "leading" in options ? !!options.leading : leading;
          trailing = "trailing" in options ? !!options.trailing : trailing;
        }
        return debounce(func, wait, {
          "leading": leading,
          "maxWait": wait,
          "trailing": trailing
        });
      }
      function unary(func) {
        return ary(func, 1);
      }
      function wrap(value, wrapper) {
        return partial(castFunction(wrapper), value);
      }
      function castArray() {
        if (!arguments.length) {
          return [];
        }
        var value = arguments[0];
        return isArray(value) ? value : [value];
      }
      function clone(value) {
        return baseClone(value, CLONE_SYMBOLS_FLAG);
      }
      function cloneWith(value, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        return baseClone(value, CLONE_SYMBOLS_FLAG, customizer);
      }
      function cloneDeep(value) {
        return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
      }
      function cloneDeepWith(value, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG, customizer);
      }
      function conformsTo(object, source) {
        return source == null || baseConformsTo(object, source, keys(source));
      }
      function eq(value, other) {
        return value === other || value !== value && other !== other;
      }
      var gt = createRelationalOperation(baseGt);
      var gte = createRelationalOperation(function(value, other) {
        return value >= other;
      });
      var isArguments = baseIsArguments(function() {
        return arguments;
      }()) ? baseIsArguments : function(value) {
        return isObjectLike(value) && hasOwnProperty.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
      };
      var isArray = Array2.isArray;
      var isArrayBuffer = nodeIsArrayBuffer ? baseUnary(nodeIsArrayBuffer) : baseIsArrayBuffer;
      function isArrayLike(value) {
        return value != null && isLength(value.length) && !isFunction(value);
      }
      function isArrayLikeObject(value) {
        return isObjectLike(value) && isArrayLike(value);
      }
      function isBoolean(value) {
        return value === true || value === false || isObjectLike(value) && baseGetTag(value) == boolTag;
      }
      var isBuffer = nativeIsBuffer || stubFalse;
      var isDate = nodeIsDate ? baseUnary(nodeIsDate) : baseIsDate;
      function isElement(value) {
        return isObjectLike(value) && value.nodeType === 1 && !isPlainObject(value);
      }
      function isEmpty(value) {
        if (value == null) {
          return true;
        }
        if (isArrayLike(value) && (isArray(value) || typeof value == "string" || typeof value.splice == "function" || isBuffer(value) || isTypedArray(value) || isArguments(value))) {
          return !value.length;
        }
        var tag = getTag(value);
        if (tag == mapTag || tag == setTag) {
          return !value.size;
        }
        if (isPrototype(value)) {
          return !baseKeys(value).length;
        }
        for (var key in value) {
          if (hasOwnProperty.call(value, key)) {
            return false;
          }
        }
        return true;
      }
      function isEqual(value, other) {
        return baseIsEqual(value, other);
      }
      function isEqualWith(value, other, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        var result2 = customizer ? customizer(value, other) : undefined$1;
        return result2 === undefined$1 ? baseIsEqual(value, other, undefined$1, customizer) : !!result2;
      }
      function isError(value) {
        if (!isObjectLike(value)) {
          return false;
        }
        var tag = baseGetTag(value);
        return tag == errorTag || tag == domExcTag || typeof value.message == "string" && typeof value.name == "string" && !isPlainObject(value);
      }
      function isFinite(value) {
        return typeof value == "number" && nativeIsFinite(value);
      }
      function isFunction(value) {
        if (!isObject(value)) {
          return false;
        }
        var tag = baseGetTag(value);
        return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
      }
      function isInteger(value) {
        return typeof value == "number" && value == toInteger(value);
      }
      function isLength(value) {
        return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
      }
      function isObject(value) {
        var type = typeof value;
        return value != null && (type == "object" || type == "function");
      }
      function isObjectLike(value) {
        return value != null && typeof value == "object";
      }
      var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
      function isMatch(object, source) {
        return object === source || baseIsMatch(object, source, getMatchData(source));
      }
      function isMatchWith(object, source, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        return baseIsMatch(object, source, getMatchData(source), customizer);
      }
      function isNaN(value) {
        return isNumber(value) && value != +value;
      }
      function isNative(value) {
        if (isMaskable(value)) {
          throw new Error2(CORE_ERROR_TEXT);
        }
        return baseIsNative(value);
      }
      function isNull(value) {
        return value === null;
      }
      function isNil(value) {
        return value == null;
      }
      function isNumber(value) {
        return typeof value == "number" || isObjectLike(value) && baseGetTag(value) == numberTag;
      }
      function isPlainObject(value) {
        if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
          return false;
        }
        var proto = getPrototype(value);
        if (proto === null) {
          return true;
        }
        var Ctor = hasOwnProperty.call(proto, "constructor") && proto.constructor;
        return typeof Ctor == "function" && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
      }
      var isRegExp = nodeIsRegExp ? baseUnary(nodeIsRegExp) : baseIsRegExp;
      function isSafeInteger(value) {
        return isInteger(value) && value >= -MAX_SAFE_INTEGER && value <= MAX_SAFE_INTEGER;
      }
      var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
      function isString(value) {
        return typeof value == "string" || !isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag;
      }
      function isSymbol(value) {
        return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
      }
      var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
      function isUndefined(value) {
        return value === undefined$1;
      }
      function isWeakMap(value) {
        return isObjectLike(value) && getTag(value) == weakMapTag;
      }
      function isWeakSet(value) {
        return isObjectLike(value) && baseGetTag(value) == weakSetTag;
      }
      var lt = createRelationalOperation(baseLt);
      var lte = createRelationalOperation(function(value, other) {
        return value <= other;
      });
      function toArray(value) {
        if (!value) {
          return [];
        }
        if (isArrayLike(value)) {
          return isString(value) ? stringToArray(value) : copyArray(value);
        }
        if (symIterator && value[symIterator]) {
          return iteratorToArray(value[symIterator]());
        }
        var tag = getTag(value), func = tag == mapTag ? mapToArray : tag == setTag ? setToArray : values;
        return func(value);
      }
      function toFinite(value) {
        if (!value) {
          return value === 0 ? value : 0;
        }
        value = toNumber(value);
        if (value === INFINITY || value === -INFINITY) {
          var sign = value < 0 ? -1 : 1;
          return sign * MAX_INTEGER;
        }
        return value === value ? value : 0;
      }
      function toInteger(value) {
        var result2 = toFinite(value), remainder = result2 % 1;
        return result2 === result2 ? remainder ? result2 - remainder : result2 : 0;
      }
      function toLength(value) {
        return value ? baseClamp(toInteger(value), 0, MAX_ARRAY_LENGTH) : 0;
      }
      function toNumber(value) {
        if (typeof value == "number") {
          return value;
        }
        if (isSymbol(value)) {
          return NAN;
        }
        if (isObject(value)) {
          var other = typeof value.valueOf == "function" ? value.valueOf() : value;
          value = isObject(other) ? other + "" : other;
        }
        if (typeof value != "string") {
          return value === 0 ? value : +value;
        }
        value = baseTrim(value);
        var isBinary = reIsBinary.test(value);
        return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
      }
      function toPlainObject(value) {
        return copyObject(value, keysIn(value));
      }
      function toSafeInteger(value) {
        return value ? baseClamp(toInteger(value), -MAX_SAFE_INTEGER, MAX_SAFE_INTEGER) : value === 0 ? value : 0;
      }
      function toString(value) {
        return value == null ? "" : baseToString(value);
      }
      var assign = createAssigner(function(object, source) {
        if (isPrototype(source) || isArrayLike(source)) {
          copyObject(source, keys(source), object);
          return;
        }
        for (var key in source) {
          if (hasOwnProperty.call(source, key)) {
            assignValue(object, key, source[key]);
          }
        }
      });
      var assignIn = createAssigner(function(object, source) {
        copyObject(source, keysIn(source), object);
      });
      var assignInWith = createAssigner(function(object, source, srcIndex, customizer) {
        copyObject(source, keysIn(source), object, customizer);
      });
      var assignWith = createAssigner(function(object, source, srcIndex, customizer) {
        copyObject(source, keys(source), object, customizer);
      });
      var at = flatRest(baseAt);
      function create(prototype, properties) {
        var result2 = baseCreate(prototype);
        return properties == null ? result2 : baseAssign(result2, properties);
      }
      var defaults = baseRest(function(object, sources) {
        object = Object2(object);
        var index2 = -1;
        var length = sources.length;
        var guard = length > 2 ? sources[2] : undefined$1;
        if (guard && isIterateeCall(sources[0], sources[1], guard)) {
          length = 1;
        }
        while (++index2 < length) {
          var source = sources[index2];
          var props = keysIn(source);
          var propsIndex = -1;
          var propsLength = props.length;
          while (++propsIndex < propsLength) {
            var key = props[propsIndex];
            var value = object[key];
            if (value === undefined$1 || eq(value, objectProto[key]) && !hasOwnProperty.call(object, key)) {
              object[key] = source[key];
            }
          }
        }
        return object;
      });
      var defaultsDeep = baseRest(function(args) {
        args.push(undefined$1, customDefaultsMerge);
        return apply(mergeWith, undefined$1, args);
      });
      function findKey(object, predicate) {
        return baseFindKey(object, getIteratee(predicate, 3), baseForOwn);
      }
      function findLastKey(object, predicate) {
        return baseFindKey(object, getIteratee(predicate, 3), baseForOwnRight);
      }
      function forIn(object, iteratee2) {
        return object == null ? object : baseFor(object, getIteratee(iteratee2, 3), keysIn);
      }
      function forInRight(object, iteratee2) {
        return object == null ? object : baseForRight(object, getIteratee(iteratee2, 3), keysIn);
      }
      function forOwn(object, iteratee2) {
        return object && baseForOwn(object, getIteratee(iteratee2, 3));
      }
      function forOwnRight(object, iteratee2) {
        return object && baseForOwnRight(object, getIteratee(iteratee2, 3));
      }
      function functions(object) {
        return object == null ? [] : baseFunctions(object, keys(object));
      }
      function functionsIn(object) {
        return object == null ? [] : baseFunctions(object, keysIn(object));
      }
      function get(object, path, defaultValue) {
        var result2 = object == null ? undefined$1 : baseGet(object, path);
        return result2 === undefined$1 ? defaultValue : result2;
      }
      function has(object, path) {
        return object != null && hasPath(object, path, baseHas);
      }
      function hasIn(object, path) {
        return object != null && hasPath(object, path, baseHasIn);
      }
      var invert = createInverter(function(result2, value, key) {
        if (value != null && typeof value.toString != "function") {
          value = nativeObjectToString.call(value);
        }
        result2[value] = key;
      }, constant(identity));
      var invertBy = createInverter(function(result2, value, key) {
        if (value != null && typeof value.toString != "function") {
          value = nativeObjectToString.call(value);
        }
        if (hasOwnProperty.call(result2, value)) {
          result2[value].push(key);
        } else {
          result2[value] = [key];
        }
      }, getIteratee);
      var invoke = baseRest(baseInvoke);
      function keys(object) {
        return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
      }
      function keysIn(object) {
        return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
      }
      function mapKeys(object, iteratee2) {
        var result2 = {};
        iteratee2 = getIteratee(iteratee2, 3);
        baseForOwn(object, function(value, key, object2) {
          baseAssignValue(result2, iteratee2(value, key, object2), value);
        });
        return result2;
      }
      function mapValues(object, iteratee2) {
        var result2 = {};
        iteratee2 = getIteratee(iteratee2, 3);
        baseForOwn(object, function(value, key, object2) {
          baseAssignValue(result2, key, iteratee2(value, key, object2));
        });
        return result2;
      }
      var merge = createAssigner(function(object, source, srcIndex) {
        baseMerge(object, source, srcIndex);
      });
      var mergeWith = createAssigner(function(object, source, srcIndex, customizer) {
        baseMerge(object, source, srcIndex, customizer);
      });
      var omit = flatRest(function(object, paths) {
        var result2 = {};
        if (object == null) {
          return result2;
        }
        var isDeep = false;
        paths = arrayMap(paths, function(path) {
          path = castPath(path, object);
          isDeep || (isDeep = path.length > 1);
          return path;
        });
        copyObject(object, getAllKeysIn(object), result2);
        if (isDeep) {
          result2 = baseClone(result2, CLONE_DEEP_FLAG | CLONE_FLAT_FLAG | CLONE_SYMBOLS_FLAG, customOmitClone);
        }
        var length = paths.length;
        while (length--) {
          baseUnset(result2, paths[length]);
        }
        return result2;
      });
      function omitBy(object, predicate) {
        return pickBy(object, negate(getIteratee(predicate)));
      }
      var pick = flatRest(function(object, paths) {
        return object == null ? {} : basePick(object, paths);
      });
      function pickBy(object, predicate) {
        if (object == null) {
          return {};
        }
        var props = arrayMap(getAllKeysIn(object), function(prop) {
          return [prop];
        });
        predicate = getIteratee(predicate);
        return basePickBy(object, props, function(value, path) {
          return predicate(value, path[0]);
        });
      }
      function result(object, path, defaultValue) {
        path = castPath(path, object);
        var index2 = -1, length = path.length;
        if (!length) {
          length = 1;
          object = undefined$1;
        }
        while (++index2 < length) {
          var value = object == null ? undefined$1 : object[toKey(path[index2])];
          if (value === undefined$1) {
            index2 = length;
            value = defaultValue;
          }
          object = isFunction(value) ? value.call(object) : value;
        }
        return object;
      }
      function set(object, path, value) {
        return object == null ? object : baseSet(object, path, value);
      }
      function setWith(object, path, value, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        return object == null ? object : baseSet(object, path, value, customizer);
      }
      var toPairs = createToPairs(keys);
      var toPairsIn = createToPairs(keysIn);
      function transform(object, iteratee2, accumulator) {
        var isArr = isArray(object), isArrLike = isArr || isBuffer(object) || isTypedArray(object);
        iteratee2 = getIteratee(iteratee2, 4);
        if (accumulator == null) {
          var Ctor = object && object.constructor;
          if (isArrLike) {
            accumulator = isArr ? new Ctor() : [];
          } else if (isObject(object)) {
            accumulator = isFunction(Ctor) ? baseCreate(getPrototype(object)) : {};
          } else {
            accumulator = {};
          }
        }
        (isArrLike ? arrayEach : baseForOwn)(object, function(value, index2, object2) {
          return iteratee2(accumulator, value, index2, object2);
        });
        return accumulator;
      }
      function unset(object, path) {
        return object == null ? true : baseUnset(object, path);
      }
      function update(object, path, updater) {
        return object == null ? object : baseUpdate(object, path, castFunction(updater));
      }
      function updateWith(object, path, updater, customizer) {
        customizer = typeof customizer == "function" ? customizer : undefined$1;
        return object == null ? object : baseUpdate(object, path, castFunction(updater), customizer);
      }
      function values(object) {
        return object == null ? [] : baseValues(object, keys(object));
      }
      function valuesIn(object) {
        return object == null ? [] : baseValues(object, keysIn(object));
      }
      function clamp(number, lower, upper) {
        if (upper === undefined$1) {
          upper = lower;
          lower = undefined$1;
        }
        if (upper !== undefined$1) {
          upper = toNumber(upper);
          upper = upper === upper ? upper : 0;
        }
        if (lower !== undefined$1) {
          lower = toNumber(lower);
          lower = lower === lower ? lower : 0;
        }
        return baseClamp(toNumber(number), lower, upper);
      }
      function inRange(number, start, end) {
        start = toFinite(start);
        if (end === undefined$1) {
          end = start;
          start = 0;
        } else {
          end = toFinite(end);
        }
        number = toNumber(number);
        return baseInRange(number, start, end);
      }
      function random(lower, upper, floating) {
        if (floating && typeof floating != "boolean" && isIterateeCall(lower, upper, floating)) {
          upper = floating = undefined$1;
        }
        if (floating === undefined$1) {
          if (typeof upper == "boolean") {
            floating = upper;
            upper = undefined$1;
          } else if (typeof lower == "boolean") {
            floating = lower;
            lower = undefined$1;
          }
        }
        if (lower === undefined$1 && upper === undefined$1) {
          lower = 0;
          upper = 1;
        } else {
          lower = toFinite(lower);
          if (upper === undefined$1) {
            upper = lower;
            lower = 0;
          } else {
            upper = toFinite(upper);
          }
        }
        if (lower > upper) {
          var temp = lower;
          lower = upper;
          upper = temp;
        }
        if (floating || lower % 1 || upper % 1) {
          var rand = nativeRandom();
          return nativeMin(lower + rand * (upper - lower + freeParseFloat("1e-" + ((rand + "").length - 1))), upper);
        }
        return baseRandom(lower, upper);
      }
      var camelCase = createCompounder(function(result2, word, index2) {
        word = word.toLowerCase();
        return result2 + (index2 ? capitalize(word) : word);
      });
      function capitalize(string) {
        return upperFirst(toString(string).toLowerCase());
      }
      function deburr(string) {
        string = toString(string);
        return string && string.replace(reLatin, deburrLetter).replace(reComboMark, "");
      }
      function endsWith(string, target, position) {
        string = toString(string);
        target = baseToString(target);
        var length = string.length;
        position = position === undefined$1 ? length : baseClamp(toInteger(position), 0, length);
        var end = position;
        position -= target.length;
        return position >= 0 && string.slice(position, end) == target;
      }
      function escape(string) {
        string = toString(string);
        return string && reHasUnescapedHtml.test(string) ? string.replace(reUnescapedHtml, escapeHtmlChar) : string;
      }
      function escapeRegExp(string) {
        string = toString(string);
        return string && reHasRegExpChar.test(string) ? string.replace(reRegExpChar, "\\$&") : string;
      }
      var kebabCase = createCompounder(function(result2, word, index2) {
        return result2 + (index2 ? "-" : "") + word.toLowerCase();
      });
      var lowerCase = createCompounder(function(result2, word, index2) {
        return result2 + (index2 ? " " : "") + word.toLowerCase();
      });
      var lowerFirst = createCaseFirst("toLowerCase");
      function pad(string, length, chars) {
        string = toString(string);
        length = toInteger(length);
        var strLength = length ? stringSize(string) : 0;
        if (!length || strLength >= length) {
          return string;
        }
        var mid = (length - strLength) / 2;
        return createPadding(nativeFloor(mid), chars) + string + createPadding(nativeCeil(mid), chars);
      }
      function padEnd(string, length, chars) {
        string = toString(string);
        length = toInteger(length);
        var strLength = length ? stringSize(string) : 0;
        return length && strLength < length ? string + createPadding(length - strLength, chars) : string;
      }
      function padStart(string, length, chars) {
        string = toString(string);
        length = toInteger(length);
        var strLength = length ? stringSize(string) : 0;
        return length && strLength < length ? createPadding(length - strLength, chars) + string : string;
      }
      function parseInt2(string, radix, guard) {
        if (guard || radix == null) {
          radix = 0;
        } else if (radix) {
          radix = +radix;
        }
        return nativeParseInt(toString(string).replace(reTrimStart, ""), radix || 0);
      }
      function repeat(string, n, guard) {
        if (guard ? isIterateeCall(string, n, guard) : n === undefined$1) {
          n = 1;
        } else {
          n = toInteger(n);
        }
        return baseRepeat(toString(string), n);
      }
      function replace() {
        var args = arguments, string = toString(args[0]);
        return args.length < 3 ? string : string.replace(args[1], args[2]);
      }
      var snakeCase = createCompounder(function(result2, word, index2) {
        return result2 + (index2 ? "_" : "") + word.toLowerCase();
      });
      function split(string, separator, limit) {
        if (limit && typeof limit != "number" && isIterateeCall(string, separator, limit)) {
          separator = limit = undefined$1;
        }
        limit = limit === undefined$1 ? MAX_ARRAY_LENGTH : limit >>> 0;
        if (!limit) {
          return [];
        }
        string = toString(string);
        if (string && (typeof separator == "string" || separator != null && !isRegExp(separator))) {
          separator = baseToString(separator);
          if (!separator && hasUnicode(string)) {
            return castSlice(stringToArray(string), 0, limit);
          }
        }
        return string.split(separator, limit);
      }
      var startCase = createCompounder(function(result2, word, index2) {
        return result2 + (index2 ? " " : "") + upperFirst(word);
      });
      function startsWith(string, target, position) {
        string = toString(string);
        position = position == null ? 0 : baseClamp(toInteger(position), 0, string.length);
        target = baseToString(target);
        return string.slice(position, position + target.length) == target;
      }
      function template(string, options, guard) {
        var settings = lodash2.templateSettings;
        if (guard && isIterateeCall(string, options, guard)) {
          options = undefined$1;
        }
        string = toString(string);
        options = assignInWith({}, options, settings, customDefaultsAssignIn);
        var imports = assignInWith({}, options.imports, settings.imports, customDefaultsAssignIn), importsKeys = keys(imports), importsValues = baseValues(imports, importsKeys);
        var isEscaping, isEvaluating, index2 = 0, interpolate = options.interpolate || reNoMatch, source = "__p += '";
        var reDelimiters = RegExp2(
          (options.escape || reNoMatch).source + "|" + interpolate.source + "|" + (interpolate === reInterpolate ? reEsTemplate : reNoMatch).source + "|" + (options.evaluate || reNoMatch).source + "|$",
          "g"
        );
        var sourceURL = "//# sourceURL=" + (hasOwnProperty.call(options, "sourceURL") ? (options.sourceURL + "").replace(/\s/g, " ") : "lodash.templateSources[" + ++templateCounter + "]") + "\n";
        string.replace(reDelimiters, function(match, escapeValue, interpolateValue, esTemplateValue, evaluateValue, offset) {
          interpolateValue || (interpolateValue = esTemplateValue);
          source += string.slice(index2, offset).replace(reUnescapedString, escapeStringChar);
          if (escapeValue) {
            isEscaping = true;
            source += "' +\n__e(" + escapeValue + ") +\n'";
          }
          if (evaluateValue) {
            isEvaluating = true;
            source += "';\n" + evaluateValue + ";\n__p += '";
          }
          if (interpolateValue) {
            source += "' +\n((__t = (" + interpolateValue + ")) == null ? '' : __t) +\n'";
          }
          index2 = offset + match.length;
          return match;
        });
        source += "';\n";
        var variable = hasOwnProperty.call(options, "variable") && options.variable;
        if (!variable) {
          source = "with (obj) {\n" + source + "\n}\n";
        } else if (reForbiddenIdentifierChars.test(variable)) {
          throw new Error2(INVALID_TEMPL_VAR_ERROR_TEXT);
        }
        source = (isEvaluating ? source.replace(reEmptyStringLeading, "") : source).replace(reEmptyStringMiddle, "$1").replace(reEmptyStringTrailing, "$1;");
        source = "function(" + (variable || "obj") + ") {\n" + (variable ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (isEscaping ? ", __e = _.escape" : "") + (isEvaluating ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + source + "return __p\n}";
        var result2 = attempt(function() {
          return Function2(importsKeys, sourceURL + "return " + source).apply(undefined$1, importsValues);
        });
        result2.source = source;
        if (isError(result2)) {
          throw result2;
        }
        return result2;
      }
      function toLower(value) {
        return toString(value).toLowerCase();
      }
      function toUpper(value) {
        return toString(value).toUpperCase();
      }
      function trim(string, chars, guard) {
        string = toString(string);
        if (string && (guard || chars === undefined$1)) {
          return baseTrim(string);
        }
        if (!string || !(chars = baseToString(chars))) {
          return string;
        }
        var strSymbols = stringToArray(string), chrSymbols = stringToArray(chars), start = charsStartIndex(strSymbols, chrSymbols), end = charsEndIndex(strSymbols, chrSymbols) + 1;
        return castSlice(strSymbols, start, end).join("");
      }
      function trimEnd(string, chars, guard) {
        string = toString(string);
        if (string && (guard || chars === undefined$1)) {
          return string.slice(0, trimmedEndIndex(string) + 1);
        }
        if (!string || !(chars = baseToString(chars))) {
          return string;
        }
        var strSymbols = stringToArray(string), end = charsEndIndex(strSymbols, stringToArray(chars)) + 1;
        return castSlice(strSymbols, 0, end).join("");
      }
      function trimStart(string, chars, guard) {
        string = toString(string);
        if (string && (guard || chars === undefined$1)) {
          return string.replace(reTrimStart, "");
        }
        if (!string || !(chars = baseToString(chars))) {
          return string;
        }
        var strSymbols = stringToArray(string), start = charsStartIndex(strSymbols, stringToArray(chars));
        return castSlice(strSymbols, start).join("");
      }
      function truncate(string, options) {
        var length = DEFAULT_TRUNC_LENGTH, omission = DEFAULT_TRUNC_OMISSION;
        if (isObject(options)) {
          var separator = "separator" in options ? options.separator : separator;
          length = "length" in options ? toInteger(options.length) : length;
          omission = "omission" in options ? baseToString(options.omission) : omission;
        }
        string = toString(string);
        var strLength = string.length;
        if (hasUnicode(string)) {
          var strSymbols = stringToArray(string);
          strLength = strSymbols.length;
        }
        if (length >= strLength) {
          return string;
        }
        var end = length - stringSize(omission);
        if (end < 1) {
          return omission;
        }
        var result2 = strSymbols ? castSlice(strSymbols, 0, end).join("") : string.slice(0, end);
        if (separator === undefined$1) {
          return result2 + omission;
        }
        if (strSymbols) {
          end += result2.length - end;
        }
        if (isRegExp(separator)) {
          if (string.slice(end).search(separator)) {
            var match, substring = result2;
            if (!separator.global) {
              separator = RegExp2(separator.source, toString(reFlags.exec(separator)) + "g");
            }
            separator.lastIndex = 0;
            while (match = separator.exec(substring)) {
              var newEnd = match.index;
            }
            result2 = result2.slice(0, newEnd === undefined$1 ? end : newEnd);
          }
        } else if (string.indexOf(baseToString(separator), end) != end) {
          var index2 = result2.lastIndexOf(separator);
          if (index2 > -1) {
            result2 = result2.slice(0, index2);
          }
        }
        return result2 + omission;
      }
      function unescape(string) {
        string = toString(string);
        return string && reHasEscapedHtml.test(string) ? string.replace(reEscapedHtml, unescapeHtmlChar) : string;
      }
      var upperCase = createCompounder(function(result2, word, index2) {
        return result2 + (index2 ? " " : "") + word.toUpperCase();
      });
      var upperFirst = createCaseFirst("toUpperCase");
      function words(string, pattern, guard) {
        string = toString(string);
        pattern = guard ? undefined$1 : pattern;
        if (pattern === undefined$1) {
          return hasUnicodeWord(string) ? unicodeWords(string) : asciiWords(string);
        }
        return string.match(pattern) || [];
      }
      var attempt = baseRest(function(func, args) {
        try {
          return apply(func, undefined$1, args);
        } catch (e) {
          return isError(e) ? e : new Error2(e);
        }
      });
      var bindAll = flatRest(function(object, methodNames) {
        arrayEach(methodNames, function(key) {
          key = toKey(key);
          baseAssignValue(object, key, bind(object[key], object));
        });
        return object;
      });
      function cond(pairs) {
        var length = pairs == null ? 0 : pairs.length, toIteratee = getIteratee();
        pairs = !length ? [] : arrayMap(pairs, function(pair) {
          if (typeof pair[1] != "function") {
            throw new TypeError2(FUNC_ERROR_TEXT);
          }
          return [toIteratee(pair[0]), pair[1]];
        });
        return baseRest(function(args) {
          var index2 = -1;
          while (++index2 < length) {
            var pair = pairs[index2];
            if (apply(pair[0], this, args)) {
              return apply(pair[1], this, args);
            }
          }
        });
      }
      function conforms(source) {
        return baseConforms(baseClone(source, CLONE_DEEP_FLAG));
      }
      function constant(value) {
        return function() {
          return value;
        };
      }
      function defaultTo(value, defaultValue) {
        return value == null || value !== value ? defaultValue : value;
      }
      var flow = createFlow();
      var flowRight = createFlow(true);
      function identity(value) {
        return value;
      }
      function iteratee(func) {
        return baseIteratee(typeof func == "function" ? func : baseClone(func, CLONE_DEEP_FLAG));
      }
      function matches(source) {
        return baseMatches(baseClone(source, CLONE_DEEP_FLAG));
      }
      function matchesProperty(path, srcValue) {
        return baseMatchesProperty(path, baseClone(srcValue, CLONE_DEEP_FLAG));
      }
      var method = baseRest(function(path, args) {
        return function(object) {
          return baseInvoke(object, path, args);
        };
      });
      var methodOf = baseRest(function(object, args) {
        return function(path) {
          return baseInvoke(object, path, args);
        };
      });
      function mixin(object, source, options) {
        var props = keys(source), methodNames = baseFunctions(source, props);
        if (options == null && !(isObject(source) && (methodNames.length || !props.length))) {
          options = source;
          source = object;
          object = this;
          methodNames = baseFunctions(source, keys(source));
        }
        var chain2 = !(isObject(options) && "chain" in options) || !!options.chain, isFunc = isFunction(object);
        arrayEach(methodNames, function(methodName) {
          var func = source[methodName];
          object[methodName] = func;
          if (isFunc) {
            object.prototype[methodName] = function() {
              var chainAll = this.__chain__;
              if (chain2 || chainAll) {
                var result2 = object(this.__wrapped__), actions = result2.__actions__ = copyArray(this.__actions__);
                actions.push({ "func": func, "args": arguments, "thisArg": object });
                result2.__chain__ = chainAll;
                return result2;
              }
              return func.apply(object, arrayPush([this.value()], arguments));
            };
          }
        });
        return object;
      }
      function noConflict() {
        if (root._ === this) {
          root._ = oldDash;
        }
        return this;
      }
      function noop2() {
      }
      function nthArg(n) {
        n = toInteger(n);
        return baseRest(function(args) {
          return baseNth(args, n);
        });
      }
      var over = createOver(arrayMap);
      var overEvery = createOver(arrayEvery);
      var overSome = createOver(arraySome);
      function property(path) {
        return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
      }
      function propertyOf(object) {
        return function(path) {
          return object == null ? undefined$1 : baseGet(object, path);
        };
      }
      var range = createRange();
      var rangeRight = createRange(true);
      function stubArray() {
        return [];
      }
      function stubFalse() {
        return false;
      }
      function stubObject() {
        return {};
      }
      function stubString() {
        return "";
      }
      function stubTrue() {
        return true;
      }
      function times(n, iteratee2) {
        n = toInteger(n);
        if (n < 1 || n > MAX_SAFE_INTEGER) {
          return [];
        }
        var index2 = MAX_ARRAY_LENGTH, length = nativeMin(n, MAX_ARRAY_LENGTH);
        iteratee2 = getIteratee(iteratee2);
        n -= MAX_ARRAY_LENGTH;
        var result2 = baseTimes(length, iteratee2);
        while (++index2 < n) {
          iteratee2(index2);
        }
        return result2;
      }
      function toPath(value) {
        if (isArray(value)) {
          return arrayMap(value, toKey);
        }
        return isSymbol(value) ? [value] : copyArray(stringToPath(toString(value)));
      }
      function uniqueId(prefix) {
        var id = ++idCounter;
        return toString(prefix) + id;
      }
      var add = createMathOperation(function(augend, addend) {
        return augend + addend;
      }, 0);
      var ceil = createRound("ceil");
      var divide = createMathOperation(function(dividend, divisor) {
        return dividend / divisor;
      }, 1);
      var floor = createRound("floor");
      function max(array) {
        return array && array.length ? baseExtremum(array, identity, baseGt) : undefined$1;
      }
      function maxBy(array, iteratee2) {
        return array && array.length ? baseExtremum(array, getIteratee(iteratee2, 2), baseGt) : undefined$1;
      }
      function mean(array) {
        return baseMean(array, identity);
      }
      function meanBy(array, iteratee2) {
        return baseMean(array, getIteratee(iteratee2, 2));
      }
      function min(array) {
        return array && array.length ? baseExtremum(array, identity, baseLt) : undefined$1;
      }
      function minBy(array, iteratee2) {
        return array && array.length ? baseExtremum(array, getIteratee(iteratee2, 2), baseLt) : undefined$1;
      }
      var multiply = createMathOperation(function(multiplier, multiplicand) {
        return multiplier * multiplicand;
      }, 1);
      var round = createRound("round");
      var subtract = createMathOperation(function(minuend, subtrahend) {
        return minuend - subtrahend;
      }, 0);
      function sum(array) {
        return array && array.length ? baseSum(array, identity) : 0;
      }
      function sumBy(array, iteratee2) {
        return array && array.length ? baseSum(array, getIteratee(iteratee2, 2)) : 0;
      }
      lodash2.after = after;
      lodash2.ary = ary;
      lodash2.assign = assign;
      lodash2.assignIn = assignIn;
      lodash2.assignInWith = assignInWith;
      lodash2.assignWith = assignWith;
      lodash2.at = at;
      lodash2.before = before;
      lodash2.bind = bind;
      lodash2.bindAll = bindAll;
      lodash2.bindKey = bindKey;
      lodash2.castArray = castArray;
      lodash2.chain = chain;
      lodash2.chunk = chunk;
      lodash2.compact = compact;
      lodash2.concat = concat;
      lodash2.cond = cond;
      lodash2.conforms = conforms;
      lodash2.constant = constant;
      lodash2.countBy = countBy;
      lodash2.create = create;
      lodash2.curry = curry;
      lodash2.curryRight = curryRight;
      lodash2.debounce = debounce;
      lodash2.defaults = defaults;
      lodash2.defaultsDeep = defaultsDeep;
      lodash2.defer = defer;
      lodash2.delay = delay;
      lodash2.difference = difference;
      lodash2.differenceBy = differenceBy;
      lodash2.differenceWith = differenceWith;
      lodash2.drop = drop;
      lodash2.dropRight = dropRight;
      lodash2.dropRightWhile = dropRightWhile;
      lodash2.dropWhile = dropWhile;
      lodash2.fill = fill;
      lodash2.filter = filter;
      lodash2.flatMap = flatMap;
      lodash2.flatMapDeep = flatMapDeep;
      lodash2.flatMapDepth = flatMapDepth;
      lodash2.flatten = flatten;
      lodash2.flattenDeep = flattenDeep;
      lodash2.flattenDepth = flattenDepth;
      lodash2.flip = flip;
      lodash2.flow = flow;
      lodash2.flowRight = flowRight;
      lodash2.fromPairs = fromPairs;
      lodash2.functions = functions;
      lodash2.functionsIn = functionsIn;
      lodash2.groupBy = groupBy;
      lodash2.initial = initial;
      lodash2.intersection = intersection;
      lodash2.intersectionBy = intersectionBy;
      lodash2.intersectionWith = intersectionWith;
      lodash2.invert = invert;
      lodash2.invertBy = invertBy;
      lodash2.invokeMap = invokeMap;
      lodash2.iteratee = iteratee;
      lodash2.keyBy = keyBy;
      lodash2.keys = keys;
      lodash2.keysIn = keysIn;
      lodash2.map = map;
      lodash2.mapKeys = mapKeys;
      lodash2.mapValues = mapValues;
      lodash2.matches = matches;
      lodash2.matchesProperty = matchesProperty;
      lodash2.memoize = memoize;
      lodash2.merge = merge;
      lodash2.mergeWith = mergeWith;
      lodash2.method = method;
      lodash2.methodOf = methodOf;
      lodash2.mixin = mixin;
      lodash2.negate = negate;
      lodash2.nthArg = nthArg;
      lodash2.omit = omit;
      lodash2.omitBy = omitBy;
      lodash2.once = once;
      lodash2.orderBy = orderBy;
      lodash2.over = over;
      lodash2.overArgs = overArgs;
      lodash2.overEvery = overEvery;
      lodash2.overSome = overSome;
      lodash2.partial = partial;
      lodash2.partialRight = partialRight;
      lodash2.partition = partition;
      lodash2.pick = pick;
      lodash2.pickBy = pickBy;
      lodash2.property = property;
      lodash2.propertyOf = propertyOf;
      lodash2.pull = pull;
      lodash2.pullAll = pullAll;
      lodash2.pullAllBy = pullAllBy;
      lodash2.pullAllWith = pullAllWith;
      lodash2.pullAt = pullAt;
      lodash2.range = range;
      lodash2.rangeRight = rangeRight;
      lodash2.rearg = rearg;
      lodash2.reject = reject;
      lodash2.remove = remove;
      lodash2.rest = rest;
      lodash2.reverse = reverse;
      lodash2.sampleSize = sampleSize;
      lodash2.set = set;
      lodash2.setWith = setWith;
      lodash2.shuffle = shuffle;
      lodash2.slice = slice;
      lodash2.sortBy = sortBy;
      lodash2.sortedUniq = sortedUniq;
      lodash2.sortedUniqBy = sortedUniqBy;
      lodash2.split = split;
      lodash2.spread = spread;
      lodash2.tail = tail;
      lodash2.take = take;
      lodash2.takeRight = takeRight;
      lodash2.takeRightWhile = takeRightWhile;
      lodash2.takeWhile = takeWhile;
      lodash2.tap = tap;
      lodash2.throttle = throttle;
      lodash2.thru = thru;
      lodash2.toArray = toArray;
      lodash2.toPairs = toPairs;
      lodash2.toPairsIn = toPairsIn;
      lodash2.toPath = toPath;
      lodash2.toPlainObject = toPlainObject;
      lodash2.transform = transform;
      lodash2.unary = unary;
      lodash2.union = union;
      lodash2.unionBy = unionBy;
      lodash2.unionWith = unionWith;
      lodash2.uniq = uniq;
      lodash2.uniqBy = uniqBy;
      lodash2.uniqWith = uniqWith;
      lodash2.unset = unset;
      lodash2.unzip = unzip;
      lodash2.unzipWith = unzipWith;
      lodash2.update = update;
      lodash2.updateWith = updateWith;
      lodash2.values = values;
      lodash2.valuesIn = valuesIn;
      lodash2.without = without;
      lodash2.words = words;
      lodash2.wrap = wrap;
      lodash2.xor = xor;
      lodash2.xorBy = xorBy;
      lodash2.xorWith = xorWith;
      lodash2.zip = zip;
      lodash2.zipObject = zipObject;
      lodash2.zipObjectDeep = zipObjectDeep;
      lodash2.zipWith = zipWith;
      lodash2.entries = toPairs;
      lodash2.entriesIn = toPairsIn;
      lodash2.extend = assignIn;
      lodash2.extendWith = assignInWith;
      mixin(lodash2, lodash2);
      lodash2.add = add;
      lodash2.attempt = attempt;
      lodash2.camelCase = camelCase;
      lodash2.capitalize = capitalize;
      lodash2.ceil = ceil;
      lodash2.clamp = clamp;
      lodash2.clone = clone;
      lodash2.cloneDeep = cloneDeep;
      lodash2.cloneDeepWith = cloneDeepWith;
      lodash2.cloneWith = cloneWith;
      lodash2.conformsTo = conformsTo;
      lodash2.deburr = deburr;
      lodash2.defaultTo = defaultTo;
      lodash2.divide = divide;
      lodash2.endsWith = endsWith;
      lodash2.eq = eq;
      lodash2.escape = escape;
      lodash2.escapeRegExp = escapeRegExp;
      lodash2.every = every;
      lodash2.find = find;
      lodash2.findIndex = findIndex;
      lodash2.findKey = findKey;
      lodash2.findLast = findLast;
      lodash2.findLastIndex = findLastIndex;
      lodash2.findLastKey = findLastKey;
      lodash2.floor = floor;
      lodash2.forEach = forEach;
      lodash2.forEachRight = forEachRight;
      lodash2.forIn = forIn;
      lodash2.forInRight = forInRight;
      lodash2.forOwn = forOwn;
      lodash2.forOwnRight = forOwnRight;
      lodash2.get = get;
      lodash2.gt = gt;
      lodash2.gte = gte;
      lodash2.has = has;
      lodash2.hasIn = hasIn;
      lodash2.head = head;
      lodash2.identity = identity;
      lodash2.includes = includes;
      lodash2.indexOf = indexOf;
      lodash2.inRange = inRange;
      lodash2.invoke = invoke;
      lodash2.isArguments = isArguments;
      lodash2.isArray = isArray;
      lodash2.isArrayBuffer = isArrayBuffer;
      lodash2.isArrayLike = isArrayLike;
      lodash2.isArrayLikeObject = isArrayLikeObject;
      lodash2.isBoolean = isBoolean;
      lodash2.isBuffer = isBuffer;
      lodash2.isDate = isDate;
      lodash2.isElement = isElement;
      lodash2.isEmpty = isEmpty;
      lodash2.isEqual = isEqual;
      lodash2.isEqualWith = isEqualWith;
      lodash2.isError = isError;
      lodash2.isFinite = isFinite;
      lodash2.isFunction = isFunction;
      lodash2.isInteger = isInteger;
      lodash2.isLength = isLength;
      lodash2.isMap = isMap;
      lodash2.isMatch = isMatch;
      lodash2.isMatchWith = isMatchWith;
      lodash2.isNaN = isNaN;
      lodash2.isNative = isNative;
      lodash2.isNil = isNil;
      lodash2.isNull = isNull;
      lodash2.isNumber = isNumber;
      lodash2.isObject = isObject;
      lodash2.isObjectLike = isObjectLike;
      lodash2.isPlainObject = isPlainObject;
      lodash2.isRegExp = isRegExp;
      lodash2.isSafeInteger = isSafeInteger;
      lodash2.isSet = isSet;
      lodash2.isString = isString;
      lodash2.isSymbol = isSymbol;
      lodash2.isTypedArray = isTypedArray;
      lodash2.isUndefined = isUndefined;
      lodash2.isWeakMap = isWeakMap;
      lodash2.isWeakSet = isWeakSet;
      lodash2.join = join;
      lodash2.kebabCase = kebabCase;
      lodash2.last = last;
      lodash2.lastIndexOf = lastIndexOf;
      lodash2.lowerCase = lowerCase;
      lodash2.lowerFirst = lowerFirst;
      lodash2.lt = lt;
      lodash2.lte = lte;
      lodash2.max = max;
      lodash2.maxBy = maxBy;
      lodash2.mean = mean;
      lodash2.meanBy = meanBy;
      lodash2.min = min;
      lodash2.minBy = minBy;
      lodash2.stubArray = stubArray;
      lodash2.stubFalse = stubFalse;
      lodash2.stubObject = stubObject;
      lodash2.stubString = stubString;
      lodash2.stubTrue = stubTrue;
      lodash2.multiply = multiply;
      lodash2.nth = nth;
      lodash2.noConflict = noConflict;
      lodash2.noop = noop2;
      lodash2.now = now;
      lodash2.pad = pad;
      lodash2.padEnd = padEnd;
      lodash2.padStart = padStart;
      lodash2.parseInt = parseInt2;
      lodash2.random = random;
      lodash2.reduce = reduce;
      lodash2.reduceRight = reduceRight;
      lodash2.repeat = repeat;
      lodash2.replace = replace;
      lodash2.result = result;
      lodash2.round = round;
      lodash2.runInContext = runInContext2;
      lodash2.sample = sample;
      lodash2.size = size;
      lodash2.snakeCase = snakeCase;
      lodash2.some = some;
      lodash2.sortedIndex = sortedIndex;
      lodash2.sortedIndexBy = sortedIndexBy;
      lodash2.sortedIndexOf = sortedIndexOf;
      lodash2.sortedLastIndex = sortedLastIndex;
      lodash2.sortedLastIndexBy = sortedLastIndexBy;
      lodash2.sortedLastIndexOf = sortedLastIndexOf;
      lodash2.startCase = startCase;
      lodash2.startsWith = startsWith;
      lodash2.subtract = subtract;
      lodash2.sum = sum;
      lodash2.sumBy = sumBy;
      lodash2.template = template;
      lodash2.times = times;
      lodash2.toFinite = toFinite;
      lodash2.toInteger = toInteger;
      lodash2.toLength = toLength;
      lodash2.toLower = toLower;
      lodash2.toNumber = toNumber;
      lodash2.toSafeInteger = toSafeInteger;
      lodash2.toString = toString;
      lodash2.toUpper = toUpper;
      lodash2.trim = trim;
      lodash2.trimEnd = trimEnd;
      lodash2.trimStart = trimStart;
      lodash2.truncate = truncate;
      lodash2.unescape = unescape;
      lodash2.uniqueId = uniqueId;
      lodash2.upperCase = upperCase;
      lodash2.upperFirst = upperFirst;
      lodash2.each = forEach;
      lodash2.eachRight = forEachRight;
      lodash2.first = head;
      mixin(lodash2, function() {
        var source = {};
        baseForOwn(lodash2, function(func, methodName) {
          if (!hasOwnProperty.call(lodash2.prototype, methodName)) {
            source[methodName] = func;
          }
        });
        return source;
      }(), { "chain": false });
      lodash2.VERSION = VERSION;
      arrayEach(["bind", "bindKey", "curry", "curryRight", "partial", "partialRight"], function(methodName) {
        lodash2[methodName].placeholder = lodash2;
      });
      arrayEach(["drop", "take"], function(methodName, index2) {
        LazyWrapper.prototype[methodName] = function(n) {
          n = n === undefined$1 ? 1 : nativeMax(toInteger(n), 0);
          var result2 = this.__filtered__ && !index2 ? new LazyWrapper(this) : this.clone();
          if (result2.__filtered__) {
            result2.__takeCount__ = nativeMin(n, result2.__takeCount__);
          } else {
            result2.__views__.push({
              "size": nativeMin(n, MAX_ARRAY_LENGTH),
              "type": methodName + (result2.__dir__ < 0 ? "Right" : "")
            });
          }
          return result2;
        };
        LazyWrapper.prototype[methodName + "Right"] = function(n) {
          return this.reverse()[methodName](n).reverse();
        };
      });
      arrayEach(["filter", "map", "takeWhile"], function(methodName, index2) {
        var type = index2 + 1, isFilter = type == LAZY_FILTER_FLAG || type == LAZY_WHILE_FLAG;
        LazyWrapper.prototype[methodName] = function(iteratee2) {
          var result2 = this.clone();
          result2.__iteratees__.push({
            "iteratee": getIteratee(iteratee2, 3),
            "type": type
          });
          result2.__filtered__ = result2.__filtered__ || isFilter;
          return result2;
        };
      });
      arrayEach(["head", "last"], function(methodName, index2) {
        var takeName = "take" + (index2 ? "Right" : "");
        LazyWrapper.prototype[methodName] = function() {
          return this[takeName](1).value()[0];
        };
      });
      arrayEach(["initial", "tail"], function(methodName, index2) {
        var dropName = "drop" + (index2 ? "" : "Right");
        LazyWrapper.prototype[methodName] = function() {
          return this.__filtered__ ? new LazyWrapper(this) : this[dropName](1);
        };
      });
      LazyWrapper.prototype.compact = function() {
        return this.filter(identity);
      };
      LazyWrapper.prototype.find = function(predicate) {
        return this.filter(predicate).head();
      };
      LazyWrapper.prototype.findLast = function(predicate) {
        return this.reverse().find(predicate);
      };
      LazyWrapper.prototype.invokeMap = baseRest(function(path, args) {
        if (typeof path == "function") {
          return new LazyWrapper(this);
        }
        return this.map(function(value) {
          return baseInvoke(value, path, args);
        });
      });
      LazyWrapper.prototype.reject = function(predicate) {
        return this.filter(negate(getIteratee(predicate)));
      };
      LazyWrapper.prototype.slice = function(start, end) {
        start = toInteger(start);
        var result2 = this;
        if (result2.__filtered__ && (start > 0 || end < 0)) {
          return new LazyWrapper(result2);
        }
        if (start < 0) {
          result2 = result2.takeRight(-start);
        } else if (start) {
          result2 = result2.drop(start);
        }
        if (end !== undefined$1) {
          end = toInteger(end);
          result2 = end < 0 ? result2.dropRight(-end) : result2.take(end - start);
        }
        return result2;
      };
      LazyWrapper.prototype.takeRightWhile = function(predicate) {
        return this.reverse().takeWhile(predicate).reverse();
      };
      LazyWrapper.prototype.toArray = function() {
        return this.take(MAX_ARRAY_LENGTH);
      };
      baseForOwn(LazyWrapper.prototype, function(func, methodName) {
        var checkIteratee = /^(?:filter|find|map|reject)|While$/.test(methodName), isTaker = /^(?:head|last)$/.test(methodName), lodashFunc = lodash2[isTaker ? "take" + (methodName == "last" ? "Right" : "") : methodName], retUnwrapped = isTaker || /^find/.test(methodName);
        if (!lodashFunc) {
          return;
        }
        lodash2.prototype[methodName] = function() {
          var value = this.__wrapped__, args = isTaker ? [1] : arguments, isLazy = value instanceof LazyWrapper, iteratee2 = args[0], useLazy = isLazy || isArray(value);
          var interceptor = function(value2) {
            var result3 = lodashFunc.apply(lodash2, arrayPush([value2], args));
            return isTaker && chainAll ? result3[0] : result3;
          };
          if (useLazy && checkIteratee && typeof iteratee2 == "function" && iteratee2.length != 1) {
            isLazy = useLazy = false;
          }
          var chainAll = this.__chain__, isHybrid = !!this.__actions__.length, isUnwrapped = retUnwrapped && !chainAll, onlyLazy = isLazy && !isHybrid;
          if (!retUnwrapped && useLazy) {
            value = onlyLazy ? value : new LazyWrapper(this);
            var result2 = func.apply(value, args);
            result2.__actions__.push({ "func": thru, "args": [interceptor], "thisArg": undefined$1 });
            return new LodashWrapper(result2, chainAll);
          }
          if (isUnwrapped && onlyLazy) {
            return func.apply(this, args);
          }
          result2 = this.thru(interceptor);
          return isUnwrapped ? isTaker ? result2.value()[0] : result2.value() : result2;
        };
      });
      arrayEach(["pop", "push", "shift", "sort", "splice", "unshift"], function(methodName) {
        var func = arrayProto[methodName], chainName = /^(?:push|sort|unshift)$/.test(methodName) ? "tap" : "thru", retUnwrapped = /^(?:pop|shift)$/.test(methodName);
        lodash2.prototype[methodName] = function() {
          var args = arguments;
          if (retUnwrapped && !this.__chain__) {
            var value = this.value();
            return func.apply(isArray(value) ? value : [], args);
          }
          return this[chainName](function(value2) {
            return func.apply(isArray(value2) ? value2 : [], args);
          });
        };
      });
      baseForOwn(LazyWrapper.prototype, function(func, methodName) {
        var lodashFunc = lodash2[methodName];
        if (lodashFunc) {
          var key = lodashFunc.name + "";
          if (!hasOwnProperty.call(realNames, key)) {
            realNames[key] = [];
          }
          realNames[key].push({ "name": methodName, "func": lodashFunc });
        }
      });
      realNames[createHybrid(undefined$1, WRAP_BIND_KEY_FLAG).name] = [{
        "name": "wrapper",
        "func": undefined$1
      }];
      LazyWrapper.prototype.clone = lazyClone;
      LazyWrapper.prototype.reverse = lazyReverse;
      LazyWrapper.prototype.value = lazyValue;
      lodash2.prototype.at = wrapperAt;
      lodash2.prototype.chain = wrapperChain;
      lodash2.prototype.commit = wrapperCommit;
      lodash2.prototype.next = wrapperNext;
      lodash2.prototype.plant = wrapperPlant;
      lodash2.prototype.reverse = wrapperReverse;
      lodash2.prototype.toJSON = lodash2.prototype.valueOf = lodash2.prototype.value = wrapperValue;
      lodash2.prototype.first = lodash2.prototype.head;
      if (symIterator) {
        lodash2.prototype[symIterator] = wrapperToIterator;
      }
      return lodash2;
    };
    var _ = runInContext();
    if (freeModule) {
      (freeModule.exports = _)._ = _;
      freeExports._ = _;
    } else {
      root._ = _;
    }
  }).call(commonjsGlobal);
})(lodash, lodashExports);
function Index$9({ category, filters }) {
  const [dataCourses, setDataCourses] = useState([]);
  const [saveFilters, setSaveFilters] = useState(filters);
  const [Loading, setLoading] = useState(true);
  const getDataCourses = (params) => {
    setLoading(true);
    setDataCourses([]);
    router.reload({
      only: ["courses"],
      data: params,
      onSuccess: (result) => {
        setDataCourses(result.props.courses);
        setLoading(false);
      },
      preserveScroll: true,
      preserveState: true
    });
  };
  const search = lodashExports.debounce(
    useCallback(
      (e) => {
        setSaveFilters({
          ...saveFilters,
          kw: e.target.value
        });
      },
      [saveFilters]
    ),
    500
  );
  useEffect(() => {
    getDataCourses();
  }, []);
  useEffect(() => {
    getDataCourses(saveFilters);
  }, [saveFilters]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Semua Kursus" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(
      BreadCrumb,
      {
        page: "Kursus",
        subpage: "Semua Kursus",
        icon: "bi bi-grid-1x2-fill"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3 align-items-center", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-3 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              onChange: search,
              className: "form-control ps-5",
              type: "text",
              placeholder: "search "
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                categorie: e.target.value
              });
            },
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: "all", children: "All category" }),
              category.map((item, index2) => /* @__PURE__ */ jsxs("option", { value: item.id, children: [
                " ",
                item.name
              ] }, index2))
            ]
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                sort: e.target.value
              });
            },
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { selected: true, disabled: true, children: "Sort by" }),
              /* @__PURE__ */ jsx("option", { value: "newest", children: "Terbaru" }),
              /* @__PURE__ */ jsx("option", { value: "price_low", children: "Harga Terendah" }),
              /* @__PURE__ */ jsx("option", { value: "price_high", children: "Harga Tertinggi" })
            ]
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        Loading ? /* @__PURE__ */ jsx("div", { className: "row mt-4 p-4 spinnerwrapper", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin fa-3x fa-fw" }) }) : /* @__PURE__ */ jsx("div", { className: "product-grid", children: /* @__PURE__ */ jsx("div", { className: "row row-cols-1 row-cols-lg-4 row-cols-xl-4 row-cols-xxl-5 g-3", children: /* @__PURE__ */ jsx(Fragment, { children: dataCourses.data.map((item, index2) => /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none mb-0", children: /* @__PURE__ */ jsxs("div", { className: "card-body text-center", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: item.thumbnail,
              className: "img-fluid mb-3",
              alt: ""
            }
          ),
          /* @__PURE__ */ jsx("h6", { className: "product-title", children: item.name }),
          /* @__PURE__ */ jsxs("p", { children: [
            "By",
            " ",
            item.instructor.first_name,
            " ",
            item.instructor.last_name
          ] }),
          /* @__PURE__ */ jsx(
            "small",
            {
              className: `badge bg-${item.status === "published" ? "success" : "warning"} text-white`,
              children: item.status
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "actions d-flex align-items-center justify-content-center gap-2 mt-3", children: /* @__PURE__ */ jsxs(
            Link,
            {
              href: route(
                "admin.course.review",
                item.slug
              ),
              className: "btn btn-sm btn-outline-primary",
              children: [
                /* @__PURE__ */ jsx("i", { className: " fa fa-eye" }),
                " ",
                "Review"
              ]
            }
          ) })
        ] }) }) }, index2)) }) }) }),
        !Loading && /* @__PURE__ */ jsx(Fragment, { children: dataCourses.data.length > 0 && /* @__PURE__ */ jsx(Pagination$1, { meta: dataCourses.links }) })
      ] })
    ] })
  ] });
}
Index$9.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$9
}, Symbol.toStringTag, { value: "Module" }));
const videoJs = "";
function VideoJs({ ontimeUpdate, updateProgress, onEnded, ...props }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const { options, onReady, onPause } = props;
  const [duration, setDuration] = useState(0);
  useEffect(() => {
    const player = videojs(videoRef.current, options, () => {
    });
    player.on("ended", onEnded);
    playerRef.current = player;
    if (onReady) {
      onReady(player);
      setDuration(player.duration());
    }
    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
      }
    };
  }, [playerRef]);
  return /* @__PURE__ */ jsx("div", { ref: playerRef, "data-vjs-player": true, children: /* @__PURE__ */ jsx(
    "video",
    {
      onTimeUpdate: ontimeUpdate,
      onPause: (e) => {
        updateProgress(e.target.currentTime, e.target.duration);
      },
      style: {
        borderRadius: "10px"
      },
      ref: videoRef,
      className: "video-js vjs-big-play-centered"
    }
  ) });
}
function ReviewContent({ content, course }) {
  const [showVideo, setShowVideo] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [video, setVideo] = useState(null);
  const videoJsOptions = {
    playing,
    controls: true,
    responsive: true,
    fluid: true,
    autoplay: true,
    sources: [
      {
        src: video,
        type: "video/mp4"
      }
    ],
    poster: course.thumbnail,
    preload: "auto",
    width: "100%",
    height: "100%"
  };
  const previewVideo = (video2) => {
    setVideo(video2);
    setPlaying(true);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Modal,
      {
        show: playing,
        onHide: () => setPlaying(false),
        dialogClass: "modal-90w",
        size: "lg",
        "aria-labelledby": "contained-modal-title-vcenter",
        centered: true,
        children: [
          /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { id: "contained-modal-title-vcenter", children: course.title }) }),
          /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsx("div", { className: "rbt-course-feature-inner", children: /* @__PURE__ */ jsx(
            VideoJs,
            {
              onEnded: () => {
              },
              ontimeUpdate: () => {
              },
              options: videoJsOptions
            }
          ) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "rbt-course-feature-inner", children: [
      /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Konten Kursus" }) }),
      /* @__PURE__ */ jsx("div", { className: "", children: /* @__PURE__ */ jsx("div", { className: "", id: "accordionExampleb2", children: content.map((item, index2) => /* @__PURE__ */ jsxs("div", { className: "accordion-item card", children: [
        /* @__PURE__ */ jsx(
          "h2",
          {
            className: "accordion-header card-header",
            id: "headingTwo2",
            children: /* @__PURE__ */ jsxs(
              "button",
              {
                className: `accordion-button  `,
                type: "button",
                "data-bs-toggle": "collapse",
                "data-bs-target": `#collapseTwo${item.id}`,
                "aria-expanded": "false",
                "aria-controls": "collapseTwo2",
                children: [
                  item.section,
                  " ",
                  /* @__PURE__ */ jsx("span", { className: "rbt-badge-5 ml--10", children: item.duration })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            id: `collapseTwo${item.id}`,
            className: `accordion-collapse collapse `,
            "aria-labelledby": "headingTwo2",
            "data-bs-parent": "#accordionExampleb2",
            children: /* @__PURE__ */ jsx("div", { className: "video-wrapper", children: item.videos.map((video2, index22) => /* @__PURE__ */ jsxs(
              "div",
              {
                id: `video-${video2.id}`,
                className: "single-video-list",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "single-video-list", children: /* @__PURE__ */ jsxs("div", { className: "left", children: [
                    /* @__PURE__ */ jsxs(
                      "button",
                      {
                        href: "#",
                        onClick: () => {
                          if (showVideo == video2.id) {
                            setShowVideo(
                              0
                            );
                          } else {
                            setShowVideo(
                              video2.id
                            );
                          }
                        },
                        children: [
                          video2.title,
                          " "
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "#",
                        onClick: (e) => {
                          e.preventDefault();
                          previewVideo(
                            video2.url
                          );
                        },
                        children: /* @__PURE__ */ jsx("i", { className: "fa fa-play" })
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxs(
                    "table",
                    {
                      className: `table table-bordered table-information ${showVideo == video2.id ? "active" : ""}`,
                      children: [
                        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
                          /* @__PURE__ */ jsx("th", { scope: "col", children: "Pengaturan" }),
                          /* @__PURE__ */ jsx("th", { scope: "col", children: "Deskripsi" })
                        ] }) }),
                        /* @__PURE__ */ jsx("tbody", { children: /* @__PURE__ */ jsxs("tr", { children: [
                          /* @__PURE__ */ jsxs("td", { children: [
                            /* @__PURE__ */ jsxs("p", { children: [
                              "Duration :",
                              " ",
                              video2.duration
                            ] }),
                            /* @__PURE__ */ jsxs("p", { children: [
                              "Status :",
                              " ",
                              /* @__PURE__ */ jsx(
                                "span",
                                {
                                  className: ` ${video2.status == "active" ? "text-success" : "text-secondary"}`,
                                  children: video2.status
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxs("div", { className: "row", children: [
                              /* @__PURE__ */ jsx("div", { className: "col-2", children: /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Title" }) }),
                              /* @__PURE__ */ jsx("div", { className: "col-10", children: /* @__PURE__ */ jsx(
                                "input",
                                {
                                  type: "text",
                                  name: "title",
                                  value: video2.title,
                                  readOnly: true,
                                  className: "form-control"
                                }
                              ) })
                            ] })
                          ] }),
                          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                            "textarea",
                            {
                              className: "form-control",
                              name: "description",
                              id: "exampleFormControlTextarea1",
                              rows: "3",
                              readOnly: true,
                              value: video2.description
                            }
                          ) })
                        ] }) })
                      ]
                    }
                  )
                ]
              },
              index22
            )) })
          }
        )
      ] }, item.id)) }) })
    ] })
  ] });
}
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ReviewContent
}, Symbol.toStringTag, { value: "Module" }));
const quill_snow = "";
function Unpublish({ course, disabled, children, variant = "primary" }) {
  const [show, setShow] = React.useState(false);
  const { data, setData, put, processing } = useForm({
    status: "unpublished",
    reason: ""
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.reason == "") {
      toast.error("Alasan tidak boleh kosong");
      return;
    }
    put(
      route("admin.course.set", {
        course: course.id,
        status: data.status
      }),
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          setShow(false);
        }
      }
    );
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Modal,
      {
        onHide: () => setShow(false),
        show,
        backdrop: "static",
        keyboard: false,
        size: "lg",
        children: [
          /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { children: "Unpublish Course" }) }),
          /* @__PURE__ */ jsxs("form", { id: "unpublishedform", onSubmit: handleSubmit, children: [
            /* @__PURE__ */ jsxs(Modal.Body, { children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Masukan alasan : " }),
              /* @__PURE__ */ jsx(
                ReactQuill,
                {
                  theme: "snow",
                  onChange: (value) => setData({ ...data, reason: value }),
                  value: data.reason,
                  modules: {
                    toolbar: [
                      ["bold", "italic", "underline"],
                      [{ list: "ordered" }, { list: "bullet" }],
                      ["blockquote", "code-block"]
                    ]
                  },
                  formats: [
                    "bold",
                    "italic",
                    "underline",
                    "blockquote",
                    "list",
                    "bullet",
                    "indent"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx(Modal.Footer, { children: /* @__PURE__ */ jsx(
              "button",
              {
                type: "submit",
                disabled: processing,
                className: "btn btn-primary",
                children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : /* @__PURE__ */ jsx(Fragment, { children: "Unpublish" })
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setShow(true),
        disabled,
        type: "button",
        className: `btn btn-${variant} mx-2`,
        children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : /* @__PURE__ */ jsx(Fragment, { children })
      }
    )
  ] });
}
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Unpublish
}, Symbol.toStringTag, { value: "Module" }));
function Review({ singlecourse, content }) {
  const { data: course } = singlecourse;
  const [processing, setProcessing] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: course.name }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(
      BreadCrumb,
      {
        page: "Kursus",
        subpage: "review",
        icon: "bi bi-grid-1x2-fill"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3 align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12 col-lg-5 col-md-6 me-auto", children: [
          /* @__PURE__ */ jsxs("h5", { className: "mb-1", children: [
            course.name,
            /* @__PURE__ */ jsxs(
              "span",
              {
                className: ` text-${course.status == "published" ? "success" : "secondary"} ms-2`,
                children: [
                  "#",
                  course.status,
                  course.status == "pending" && /* @__PURE__ */ jsx("span", { className: "text-sm", children: "(Menunggu Persetujuan)" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mb-0", children: [
            __("Terakhir Update"),
            " : ",
            course.updated_at
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12 col-lg-4 col-6 col-md-3 ", children: [
          /* @__PURE__ */ jsx(
            ButtonWithConfirm,
            {
              title: `Publish ${course.name}`,
              text: `Apakah anda yakin ingin mempublish ${course.name} ?  `,
              textConfirm: "Publish",
              onConfirm: () => {
                setProcessing(true);
                router.put(
                  route("admin.course.set", {
                    course: course.id,
                    status: "published"
                  }),
                  {},
                  {
                    preserveState: true,
                    preserveScroll: true,
                    onSuccess: () => {
                      setProcessing(false);
                    }
                  }
                );
              },
              children: /* @__PURE__ */ jsx(
                "button",
                {
                  disabled: processing,
                  className: "btn btn-primary",
                  children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : /* @__PURE__ */ jsx(Fragment, { children: __("Publish") })
                }
              )
            }
          ),
          /* @__PURE__ */ jsx(
            Unpublish,
            {
              disabled: course.status == "draft" || course.status == "unpublished" || processing,
              variant: "warning",
              course,
              status: "unpublish",
              children: "Unpublish/Reject"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxs("div", { className: "row row-cols-1 row-cols-xl-2 row-cols-xxl-3", children: [
          /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none radius-10", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "icon-box bg-light-primary border-0", children: /* @__PURE__ */ jsx("i", { className: "bi bi-person text-primary" }) }),
            /* @__PURE__ */ jsxs("div", { className: "info", children: [
              /* @__PURE__ */ jsx("h6", { className: "mb-2", children: __("Instruktur") }),
              /* @__PURE__ */ jsx("p", { className: "mb-1", children: course.instructor.name }),
              /* @__PURE__ */ jsx("p", { className: "mb-1", children: course.instructor.email }),
              /* @__PURE__ */ jsx("p", { className: "mb-1", children: course.instructor.phone })
            ] })
          ] }) }) }) }),
          /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none radius-10", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "icon-box bg-light-success border-0", children: /* @__PURE__ */ jsx("i", { className: "fa fa-clipboard text-success" }) }),
            /* @__PURE__ */ jsxs("div", { className: "info", children: [
              /* @__PURE__ */ jsx("h6", { className: "mb-2", children: "Summary" }),
              /* @__PURE__ */ jsxs("p", { className: "mb-1", children: [
                /* @__PURE__ */ jsx("strong", { children: "Total Video" }),
                " :",
                " ",
                course.summary.total_videos
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "mb-1", children: [
                /* @__PURE__ */ jsx("strong", { children: "Total Peserta" }),
                " :",
                course.summary.total_students
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "mb-1", children: [
                /* @__PURE__ */ jsx("strong", { children: "Durasi" }),
                " :",
                " ",
                course.summary.total_duration
              ] })
            ] })
          ] }) }) }) }),
          /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none radius-10", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "icon-box bg-light-danger border-0", children: /* @__PURE__ */ jsx("i", { className: "bi bi-credit-card-2-front text-danger" }) }),
            /* @__PURE__ */ jsxs("div", { className: "info", children: [
              /* @__PURE__ */ jsx("h6", { className: "mb-2", children: __("Price") }),
              /* @__PURE__ */ jsxs("p", { className: "mb-1", children: [
                /* @__PURE__ */ jsx("strong", { children: "RP" }),
                " :",
                " ",
                course.price.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "mb-1", children: [
                /* @__PURE__ */ jsx("strong", { children: "Diskon" }),
                " :",
                " ",
                course.discount ? course.discount.percentage : "Tidak memiliki diskon"
              ] })
            ] })
          ] }) }) }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "row", children: [
          /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-8", children: /* @__PURE__ */ jsxs("div", { className: "card border shadow-none radius-10", children: [
            /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
              /* @__PURE__ */ jsx("h5", { children: "Tentang Kursus Ini" }),
              /* @__PURE__ */ jsx("div", { children: course.about })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
              /* @__PURE__ */ jsx("h5", { children: "Deskripsi" }),
              /* @__PURE__ */ jsx(
                "div",
                {
                  dangerouslySetInnerHTML: {
                    __html: course.details
                  }
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx(
              ReviewContent,
              {
                course,
                content
              }
            ) })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4", children: /* @__PURE__ */ jsx("div", { className: "card border shadow-none bg-light radius-10", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center mb-2", children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Requirements" }) }) }),
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center ", children: /* @__PURE__ */ jsx("div", { children: JSON.parse(
              course.requirements
            ).map((requirement, i) => /* @__PURE__ */ jsx("p", { className: "mb-0", children: requirement }, i)) }) }),
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center mb-2 mt-4", children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Yang akan di pelajari" }) }) }),
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center ", children: /* @__PURE__ */ jsx("div", { children: JSON.parse(course.will_learn).map(
              (will, i) => /* @__PURE__ */ jsx("p", { className: "mb-0", children: will }, i)
            ) }) }),
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center mb-2 mt-4", children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Lainnya" }) }) }),
            /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center ", children: /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("p", { children: [
                "Bahasa : ",
                course.language
              ] }),
              /* @__PURE__ */ jsxs("p", { children: [
                "Level : ",
                course.level
              ] }),
              /* @__PURE__ */ jsxs("p", { children: [
                "Kategori : ",
                course.category
              ] }),
              /* @__PURE__ */ jsxs("p", { children: [
                " ",
                "Sub Kategori :",
                " ",
                course.subcategories.join(
                  ", "
                )
              ] })
            ] }) })
          ] }) }) })
        ] })
      ] })
    ] })
  ] });
}
Review.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Review
}, Symbol.toStringTag, { value: "Module" }));
function NoData({ message = "No Data", button = true }) {
  return /* @__PURE__ */ jsxs("div", { className: "col-8 offset-3", children: [
    /* @__PURE__ */ jsx("img", { src: "/images/icons/empty_course.svg", alt: "" }),
    /* @__PURE__ */ jsx("h4", { className: "text-center", children: __(message) }),
    /* @__PURE__ */ jsx("div", { className: "col-8 offset-4", children: button && /* @__PURE__ */ jsxs(Link, { className: "btn btn-primary", children: [
      " ",
      /* @__PURE__ */ jsx("i", { className: "fa fa-search" }),
      " ",
      __("Cari kursus"),
      " "
    ] }) })
  ] });
}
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
    courses: route("admin.ajax.courses")
  };
  const getData = (params = {}) => {
    axios.get(url[table], {
      params
    }).then((res) => {
      const data = formatData(res.data);
      setTotalPages(res.data.last_page);
      setOptions([...options, ...data]);
      setCurrentPage(currentPage + 1);
      setProcessFirstLoad(false);
      setProcessNextLoad(false);
      setProcessSearch(false);
    }).catch((err) => {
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
        label: "Loading..."
      };
      setOptions([...options, newValue]);
    }
  }, [processNextLoad]);
  const onScrollEnd = () => {
    if (currentPage < totalPages) {
      setProcessNextLoad(true);
      setTimeout(() => {
        getData({ page: currentPage });
      }, 1e3);
    }
  };
  const search = useCallback(
    lodashExports.debounce((value) => {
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
        label: table === "users" ? item.first_name + " " + item.last_name : item.name
      };
    });
  };
  return /* @__PURE__ */ jsx(Fragment, { children: processFirstLoad ? /* @__PURE__ */ jsx("select", { className: "form-control", children: /* @__PURE__ */ jsx("option", { selected: true, value: "", disabled: true, children: "Loading..." }) }) : /* @__PURE__ */ jsx(
    Select,
    {
      ...props,
      onInputChange: search,
      onMenuScrollToBottom: onScrollEnd,
      isMulti: multi,
      options
    }
  ) });
}
function InputWithLabel({ label, value, col, type, name, errors, ...props }) {
  return /* @__PURE__ */ jsxs("div", { className: `col-${col}`, children: [
    /* @__PURE__ */ jsx("label", { className: "form-label", children: __(label) }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ...props,
        type,
        name,
        className: `form-control ${errors[name] ? "is-invalid" : ""}`,
        value
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors[name] ? errors[name] : "" })
  ] });
}
function Index$8({ discounts }) {
  const [selectedCourseId, setSelectedCourseId] = React.useState(null);
  const [selectedOptions, setSelectedOptions] = React.useState(null);
  const [show, setShow] = React.useState(false);
  const [course, setCourse] = React.useState(null);
  const { data, setData, post, processing, errors } = useForm({
    course_id: null,
    percentage: 0,
    discount_end: null
  });
  const storeDiscount = (e) => {
    e.preventDefault();
    post(route("admin.discount.store"), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
        setShow(false);
      }
    });
  };
  useEffect(() => {
    if (selectedCourseId) {
      router.reload({
        data: {
          course_id: selectedCourseId
        },
        preserveScroll: true,
        preserveState: true
      });
    }
  }, [selectedCourseId]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Reviews" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Kursus", subpage: "Diskon" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-9 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
          /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-md-6 me-auto", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Discounts" }) }),
          /* @__PURE__ */ jsx("div", { className: "col-lg-2", children: /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setShow(true),
              className: "btn btn-sm btn-dark",
              children: [
                /* @__PURE__ */ jsx("i", { className: "bi bi-plus" }),
                " Buat Diskon"
              ]
            }
          ) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
            /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Kursus" }),
              /* @__PURE__ */ jsx("th", { children: "Jumlah" }),
              /* @__PURE__ */ jsx("th", { children: "Tanggal Berakhir" }),
              /* @__PURE__ */ jsx("th", { children: "Dibuat Pada" }),
              /* @__PURE__ */ jsx("th", { children: "Action" })
            ] }) }),
            /* @__PURE__ */ jsxs("tbody", { children: [
              discounts.data.length == 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", children: /* @__PURE__ */ jsx(NoData, { button: false }) }) }),
              discounts.data.map((discount) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route(
                      "admin.course.review",
                      discount.course.slug
                    ),
                    children: discount.course.name
                  }
                ) }),
                /* @__PURE__ */ jsx("td", { children: discount.percentage }),
                /* @__PURE__ */ jsx("td", { children: discount.discount_end }),
                /* @__PURE__ */ jsx("td", { children: discount.created_at }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center gap-3 fs-6", children: /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => router.delete(
                      route(
                        "admin.discount.destroy",
                        discount.id
                      )
                    ),
                    className: "btn text-danger",
                    "data-bs-toggle": "tooltip",
                    "data-bs-placement": "bottom",
                    title: true,
                    "data-bs-original-title": "Delete",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsx("i", { className: "bi bi-trash-fill" })
                  }
                ) }) })
              ] }, discount.id))
            ] })
          ] }) }),
          /* @__PURE__ */ jsx(Pagination$1, { meta: discounts.links })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-3 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Filter Kursus" }) }),
        /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { action: "", className: "row g-3", children: [
          /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
            SelectDynamicData,
            {
              table: "courses",
              startLoad: true,
              value: selectedOptions,
              defaultValue: selectedCourseId,
              onChange: (e) => {
                setSelectedOptions(e);
                setSelectedCourseId(e.value);
              }
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-sm btn-primary",
              children: __("Reset")
            }
          ) }) })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(Modal, { show, onHide: () => setShow(false), children: [
      /* @__PURE__ */ jsx(Modal.Header, { children: /* @__PURE__ */ jsx(Modal.Title, { children: "Tambah Diskon" }) }),
      /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsxs("form", { onSubmit: storeDiscount, children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "", className: "form-label", children: "Kursus" }),
          /* @__PURE__ */ jsx(
            SelectDynamicData,
            {
              startLoad: show,
              className: "is-invalid",
              value: course,
              onChange: (e) => {
                setCourse(e);
                setData({ ...data, course_id: e.value });
              },
              table: "courses",
              multi: false
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "invalid-feedback text-danger text-muted", children: errors.course_id && errors.course_id })
        ] }),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            col: 12,
            label: "Diskon (percent)",
            errors,
            type: `number`,
            value: data.percentage,
            max: 100,
            name: `percentage`,
            onChange: (e) => {
              setData({
                ...data,
                percentage: e.target.value
              });
            }
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "col-12 mt-4", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "", className: "form-label", children: "Tanggal Berakhir" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              name: "discount_end",
              onChange: (e) => {
                setData({
                  ...data,
                  discount_end: e.target.value
                });
              },
              type: "date",
              className: `form-control ${errors.discount_end && "is-invalid"}`
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.discount_end && errors.discount_end })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsxs(
          "button",
          {
            disabled: processing,
            type: "submit",
            className: "btn btn-sm btn-dark",
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-plus" }),
              " Buat Diskon"
            ]
          }
        ) })
      ] }) })
    ] })
  ] });
}
Index$8.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$8
}, Symbol.toStringTag, { value: "Module" }));
function Index$7({ enrollments, filters }) {
  const [saveFilters, setSaveFilters] = React.useState(filters);
  const [show, setShow] = React.useState(false);
  const [selectedUsers, setSelectedUsers] = React.useState([]);
  const [selectedCourse, setSelectedCourse] = React.useState(null);
  const { data, setData, post, processing, errors } = useForm({
    users: [],
    course_id: "",
    is_completed: false
  });
  const reload = (data2) => {
    router.reload({
      data: data2,
      preserveState: true,
      preserveScroll: true
    });
  };
  const search = useCallback(
    lodashExports.debounce((e) => {
      setSaveFilters({
        ...saveFilters,
        search: e.target.value
      });
    }, 500),
    []
  );
  useEffect(() => {
    reload(saveFilters);
  }, [saveFilters]);
  const addEnrollments = (e) => {
    e.preventDefault();
    post(route("admin.enrollments.store"), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
        setShow(false);
      }
    });
  };
  const onChangeUserSelect = (e) => {
    if (e.length <= 10) {
      setSelectedUsers(e);
      const userIds = e.map((item) => {
        return item.value;
      });
      setData("users", userIds);
    } else {
      toast.error("Maksimal 10 user");
    }
  };
  const onChangeCourseSelect = (e) => {
    setSelectedCourse(e);
    setData("course_id", e.value);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Enrollments Management" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Kursus", subpage: "Enrollments" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Alert, { variant: "warning", show: true, children: /* @__PURE__ */ jsxs("p", { children: [
      " ",
      "Halaman ini untuk mengatur progress kursus user, jika kursus selesai maka user bisa men download sertifikatnya"
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-12 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              onChange: (e) => {
                search(e);
              },
              defaultValue: saveFilters.search,
              className: "form-control ps-5",
              type: "text",
              placeholder: "search enrollments"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                completed: e.target.value
              });
            },
            defaultValue: saveFilters.completed,
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: "all", children: "Semua" }),
              /* @__PURE__ */ jsx("option", { value: "completed", children: __("Selesai") }),
              /* @__PURE__ */ jsx("option", { value: "not_completed", children: __("Belum Selesai") })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => {
              router.reload({
                only: ["users"],
                preserveScroll: true,
                preserveState: true
              });
              setShow(true);
            },
            className: "btn btn-sm btn-dark",
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-plus" }),
              __("Buat Enrollment")
            ]
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
          /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "#" }),
            /* @__PURE__ */ jsx("th", { children: __("User") }),
            /* @__PURE__ */ jsx("th", { children: __("Kursus") }),
            /* @__PURE__ */ jsx("th", { children: __("Progress") }),
            /* @__PURE__ */ jsx("th", { children: __("Selesai") }),
            /* @__PURE__ */ jsx("th", { children: __("Tanggal Terdaftar") }),
            /* @__PURE__ */ jsx("th", { children: __("Terakhir diperbarui") }),
            /* @__PURE__ */ jsx("th", { children: __("Aksi") })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: enrollments.data.map(
            (enrollment, i) => /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { children: [
                "#",
                i + 1
              ] }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs(
                Link,
                {
                  href: route(
                    "admin.user.edit",
                    enrollment.user.id
                  ),
                  className: "",
                  children: [
                    enrollment.user.first_name,
                    " ",
                    enrollment.user.last_name
                  ]
                }
              ) }),
              /* @__PURE__ */ jsx("td", { children: enrollment.course.name }),
              /* @__PURE__ */ jsxs("td", { children: [
                /* @__PURE__ */ jsx("div", { className: "progress progress-sm", children: /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "progress-bar bg-success",
                    role: "progressbar",
                    style: {
                      width: enrollment.is_completed ? "100%" : enrollment.progress + "%"
                    },
                    "aria-valuenow": enrollment.progress,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100
                  }
                ) }),
                /* @__PURE__ */ jsxs("span", { className: "text-sm", children: [
                  enrollment.is_completed ? "100" : enrollment.progress,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "form-check form-switch", children: /* @__PURE__ */ jsx(
                "input",
                {
                  className: "form-check-input",
                  type: "checkbox",
                  onChange: (e) => router.put(
                    route(
                      "admin.enrollments.toggle_completed",
                      enrollment.id
                    ),
                    {},
                    {
                      preserveScroll: true,
                      preserveState: true
                    }
                  ),
                  checked: enrollment.is_completed === 1 ? true : false,
                  id: "flexSwitchCheckDefault"
                }
              ) }) }),
              /* @__PURE__ */ jsx("td", { children: enrollment.created_at }),
              /* @__PURE__ */ jsx("td", { children: enrollment.updated_at }),
              /* @__PURE__ */ jsxs("td", { children: [
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    method: "delete",
                    href: route(
                      "admin.enrollment.destroy",
                      {
                        id: enrollment.id
                      }
                    ),
                    class: "text-danger",
                    "data-bs-toggle": "tooltip",
                    "data-bs-placement": "bottom",
                    title: "",
                    "data-bs-original-title": "Delete",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsx("i", { class: "bi bi-trash-fill" })
                  }
                ),
                " "
              ] })
            ] }, enrollment.id)
          ) })
        ] }) }),
        enrollments.data.length > 0 && /* @__PURE__ */ jsx(Pagination$1, { meta: enrollments.links })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs(
      Modal,
      {
        size: "",
        show,
        onHide: () => {
          setShow(false);
        },
        children: [
          /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { children: "Tambah Enrollment" }) }),
          /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsxs("form", { onSubmit: addEnrollments, children: [
            processing ? /* @__PURE__ */ jsx("div", { className: "d-flex justify-content-center", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
                /* @__PURE__ */ jsxs(
                  "label",
                  {
                    htmlFor: "course",
                    className: "form-label",
                    children: [
                      " ",
                      "User",
                      " "
                    ]
                  }
                ),
                show && /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                  SelectDynamicData,
                  {
                    value: selectedUsers,
                    onChange: onChangeUserSelect,
                    startLoad: show,
                    multi: true,
                    table: "users"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
                /* @__PURE__ */ jsxs(
                  "label",
                  {
                    htmlFor: "course",
                    className: "form-label",
                    children: [
                      " ",
                      "Kursus",
                      " "
                    ]
                  }
                ),
                show && /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                  SelectDynamicData,
                  {
                    startLoad: show,
                    value: selectedCourse,
                    onChange: onChangeCourseSelect,
                    multi: false,
                    table: "courses"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsxs("div", { className: "form-check form-switch", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    className: "form-check-input form-control",
                    type: "checkbox",
                    onChange: (e) => {
                      setData({
                        ...data,
                        is_completed: e.target.checked
                      });
                    },
                    id: "flexSwitchCheckDefault"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_completed",
                    className: "form-label",
                    children: "Completed"
                  }
                )
              ] }) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsx(
              "button",
              {
                disabled: processing,
                type: "submit",
                className: "btn btn-sm btn-dark",
                children: __("Tambah")
              }
            ) })
          ] }) })
        ]
      }
    )
  ] });
}
Index$7.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$7
}, Symbol.toStringTag, { value: "Module" }));
function ChartStatus({ courses_count }) {
  if (typeof window === void 0) {
    return null;
  }
  var options = {
    chart: {
      height: 300,
      type: "radialBar"
    },
    plotOptions: {
      radialBar: {
        //startAngle: -135,
        //endAngle: 135,
        hollow: {
          margin: 0,
          size: "45%",
          background: "transparent",
          image: void 0,
          imageOffsetX: 0,
          imageOffsetY: 0,
          position: "front",
          dropShadow: {
            enabled: false,
            top: 3,
            left: 0,
            blur: 4,
            opacity: 0.24
          }
        },
        track: {
          background: "#eeedfb",
          strokeWidth: "50%",
          margin: 12,
          // margin is in pixels
          dropShadow: {
            enabled: false,
            top: -3,
            left: 0,
            blur: 4,
            opacity: 0.35
          }
        },
        dataLabels: {
          name: {
            color: "#000",
            fontSize: "14px",
            offsetY: -5
          },
          value: {
            color: "#000",
            fontSize: "25px",
            offsetY: 5
          },
          total: {
            show: true,
            label: "Total Kursus",
            color: "#000",
            formatter: function(w) {
              return courses_count.draft + courses_count.published + courses_count.pending + courses_count.unpublished;
            }
          }
        }
      }
    },
    stroke: {
      lineCap: "butt"
    },
    colors: ["#8932ff", "#ff6632", "#32bfff", "#32ff7e"],
    series: [
      courses_count.draft,
      courses_count.published,
      courses_count.pending,
      courses_count.unpublished
    ],
    labels: ["Draft", "Published", "Pending", "Unpublished"],
    responsive: [
      {
        breakpoint: 1280,
        options: {
          chart: {
            height: 350
          }
        }
      }
    ]
  };
  return /* @__PURE__ */ jsx(
    _default,
    {
      options,
      series: options.series,
      type: "radialBar",
      height: 300
    }
  );
}
function Index$6({ summary, courses_count, grafiktransactions }) {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { className: "row row-cols-1 row-cols-lg-2 row-cols-xl-4", children: [
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: true, children: [
          /* @__PURE__ */ jsx("p", { className: "mb-1", children: __("Total Transaksi") }),
          /* @__PURE__ */ jsxs("h4", { className: "mb-0", children: [
            "Rp ",
            summary.transactions.alltime
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mb-0 mt-2 font-13", children: /* @__PURE__ */ jsxs("span", { children: [
            "Rp",
            " ",
            summary.transactions.thismonth,
            " ",
            __("Bulan ini")
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ms-auto widget-icon bg-primary text-white", children: /* @__PURE__ */ jsx("i", { className: "bi bi-basket2" }) })
      ] }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: true, children: [
          /* @__PURE__ */ jsx("p", { className: "mb-1", children: __("Total Pendapatan") }),
          /* @__PURE__ */ jsxs("h4", { className: "mb-0", children: [
            "Rp ",
            summary.incomes.alltime
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mb-0 mt-2 font-13", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-arrow-up" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Rp ",
              summary.incomes.thismonth,
              " ",
              __("Bulan ini")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ms-auto widget-icon bg-success text-white", children: /* @__PURE__ */ jsx("i", { className: "bi bi-currency-dollar" }) })
      ] }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: true, children: [
          /* @__PURE__ */ jsx("p", { className: "mb-1", children: __("Jumlah Kursus") }),
          /* @__PURE__ */ jsx("h4", { className: "mb-0", children: summary.courses.alltime }),
          /* @__PURE__ */ jsx("p", { className: "mb-0 mt-2 font-13", children: /* @__PURE__ */ jsxs("span", { children: [
            summary.courses.thismonth,
            " ",
            __("Bulan ini")
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ms-auto widget-icon bg-orange text-white", children: /* @__PURE__ */ jsx("i", { className: "fas fa-book" }) })
      ] }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: true, children: [
          /* @__PURE__ */ jsx("p", { className: "mb-1", children: __("Jumlah User") }),
          /* @__PURE__ */ jsx("h4", { className: "mb-0", children: summary.users.alltime }),
          /* @__PURE__ */ jsx("p", { className: "mb-0 mt-2 font-13", children: /* @__PURE__ */ jsxs("span", { children: [
            summary.users.thismonth,
            " ",
            __("Bulan ini")
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ms-auto widget-icon bg-info text-white", children: /* @__PURE__ */ jsx("i", { className: "bi bi-people-fill" }) })
      ] }) }) }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-8 col-xl-8 d-flex", children: /* @__PURE__ */ jsx("div", { className: "card w-100 rounded-4", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center mb-3", children: /* @__PURE__ */ jsx("h6", { className: "mb-0", children: __("Grafik Bulanan") }) }),
        /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3", children: [
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsx("h4", { className: "text-success mb-0", children: grafiktransactions.total_count }),
            /* @__PURE__ */ jsx("p", { className: "mb-0", children: "Transaksi Sukses" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "vr" }),
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsx("h4", { className: "text-pink mb-0", children: grafiktransactions.total_trx.toLocaleString() }),
            /* @__PURE__ */ jsx("p", { className: "mb-0", children: "Transaksi Sukses (RP)" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsx("h4", { className: "text-warning mb-0", children: grafiktransactions.total_income.toLocaleString() }),
            /* @__PURE__ */ jsx("p", { className: "mb-0", children: "Pendapatan (RP)" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          ChartDashboard,
          {
            grafiktransactions
          }
        )
      ] }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4 col-xl-4 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100 rounded-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center mb-3", children: /* @__PURE__ */ jsx("h6", { className: "mb-0", children: __("Kursus Berdasarkan Status") }) }),
          /* @__PURE__ */ jsx(ChartStatus, { courses_count })
        ] }),
        /* @__PURE__ */ jsxs("ul", { className: "list-group list-group-flush mb-0 shadow-none", children: [
          /* @__PURE__ */ jsxs("li", { className: "list-group-item bg-transparent border-top", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-circle-fill me-2 font-weight-bold text-primary" }),
            " ",
            "Published",
            " ",
            /* @__PURE__ */ jsx("span", { className: "float-end", children: courses_count.published })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "list-group-item bg-transparent", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-circle-fill me-2 font-weight-bold text-orange" }),
            " ",
            "Pending",
            " ",
            /* @__PURE__ */ jsx("span", { className: "float-end", children: courses_count.pending })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "list-group-item bg-transparent", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-circle-fill me-2 font-weight-bold text-secondary" }),
            " ",
            "Draft",
            " ",
            /* @__PURE__ */ jsx("span", { className: "float-end", children: courses_count.draft })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "overlay nav-toggle-icon" }),
    /* @__PURE__ */ jsx("a", { href: "javaScript:;", className: "back-to-top", children: /* @__PURE__ */ jsx("i", { className: "bx bxs-up-arrow-alt" }) })
  ] }) });
}
Index$6.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$6
}, Symbol.toStringTag, { value: "Module" }));
function Login$1() {
  const { data, setData, processing, post, errors } = useForm({
    email: "",
    password: ""
  });
  const loginadmin = (e) => {
    e.preventDefault();
    post(route("admin.login.action"), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "wrapper", children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("main", { className: "authentication-content mt-5", children: /* @__PURE__ */ jsx("div", { className: "container-fluid", children: /* @__PURE__ */ jsx("div", { className: "row mt-4", children: /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4 mx-auto", children: /* @__PURE__ */ jsx("div", { className: "card shadow rounded-5 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "card-body p-4 p-sm-5", children: /* @__PURE__ */ jsx(
      "form",
      {
        onSubmit: loginadmin,
        className: "form-body",
        children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx(
              "label",
              {
                htmlFor: "inputEmailAddress",
                className: "form-label",
                children: "Email Address"
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
              /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "email",
                  onChange: (e) => {
                    setData({
                      ...data,
                      email: e.target.value
                    });
                  },
                  value: data.email,
                  type: "email",
                  className: "form-control radius-30 ps-5",
                  placeholder: "Email Address"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx(
              "label",
              {
                htmlFor: "inputChoosePassword",
                className: "form-label",
                children: "Enter Password"
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
              /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-lock-fill" }) }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "password",
                  name: "password",
                  onChange: (e) => {
                    setData({
                      ...data,
                      password: e.target.value
                    });
                  },
                  value: data.password,
                  className: "form-control radius-30 ps-5",
                  id: "inputChoosePassword",
                  placeholder: "Enter Password"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
            "button",
            {
              disabled: processing,
              type: "submit",
              className: "btn btn-primary radius-30",
              children: processing ? /* @__PURE__ */ jsx(
                "span",
                {
                  className: "spinner-border spinner-border-sm",
                  role: "status",
                  "aria-hidden": "true"
                }
              ) : "Login"
            }
          ) }) })
        ] })
      }
    ) }) }) }) }) }) })
  ] });
}
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Login$1
}, Symbol.toStringTag, { value: "Module" }));
function Create$1() {
  const { data, setData, errors, processing, post } = useForm({
    title: "",
    subtitle: "",
    details: "",
    status: "draft"
  });
  const handleChanges = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submit = (e) => {
    e.preventDefault();
    post(route("admin.page.update", page.id), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Admin - Buat Halaman" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Halaman", subpage: "Buat Halaman" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-10 mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Buat Halaman Baru" }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "row g-3", children: [
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Judul",
            col: "12",
            placeholder: "Judul Halaman",
            errors,
            onChange: handleChanges,
            value: data.title,
            name: "title"
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Sub Judul",
            col: "12",
            placeholder: "Sub Judul Halaman",
            errors,
            onChange: handleChanges,
            value: data.subtitle,
            name: "title"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
          ReactQuill,
          {
            value: data.details,
            onChange: (e) => setData({ ...data, details: e }),
            modules: {
              toolbar: [
                [
                  "bold",
                  "italic",
                  "underline"
                ],
                [
                  { list: "ordered" },
                  { list: "bullet" }
                ],
                [
                  "blockquote",
                  "code-block"
                ]
              ]
            },
            formats: [
              "bold",
              "italic",
              "underline",
              "blockquote",
              "list",
              "bullet",
              "indent"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
            " ",
            "Status",
            " "
          ] }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              className: "form-select",
              name: "status",
              onChange: handleChanges,
              children: [
                /* @__PURE__ */ jsx("option", { value: "draft", children: "Draft" }),
                /* @__PURE__ */ jsx("option", { value: "published", children: "Publish" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            className: "btn btn-sm btn-dark px-4",
            children: __("Simpan")
          }
        ) })
      ] }) }) })
    ] }) }) })
  ] });
}
Create$1.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create$1
}, Symbol.toStringTag, { value: "Module" }));
function Create({ page: page2 }) {
  const { data, setData, errors, processing, put } = useForm({
    title: page2.title,
    subtitle: page2.subtitle,
    details: page2.details,
    status: page2.status
  });
  const handleChanges = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submit = (e) => {
    e.preventDefault();
    put(route("admin.page.update", page2.id), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Admin - Buat Halaman" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Halaman", subpage: "Buat Halaman" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-10 mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsxs("h5", { className: "mb-0", children: [
        "Edit Halaman ",
        page2.title
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "row g-3", children: [
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Judul",
            col: "12",
            placeholder: "Judul Halaman",
            errors,
            onChange: handleChanges,
            value: data.title,
            name: "title"
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Sub Judul",
            col: "12",
            placeholder: "Sub Judul Halaman",
            errors,
            onChange: handleChanges,
            value: data.subtitle,
            name: "title"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
          ReactQuill,
          {
            value: data.details,
            onChange: (e) => setData({ ...data, details: e }),
            modules: {
              toolbar: [
                [
                  "bold",
                  "italic",
                  "underline"
                ],
                [
                  { list: "ordered" },
                  { list: "bullet" }
                ],
                [
                  "blockquote",
                  "code-block"
                ]
              ]
            },
            formats: [
              "bold",
              "italic",
              "underline",
              "blockquote",
              "list",
              "bullet",
              "indent"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "",
              className: "form-label",
              children: "Status"
            }
          ),
          /* @__PURE__ */ jsxs(
            "select",
            {
              name: "status",
              id: "status",
              className: "form-select",
              onChange: handleChanges,
              value: data.status,
              children: [
                /* @__PURE__ */ jsx("option", { value: "draft", children: "Draft" }),
                /* @__PURE__ */ jsx("option", { value: "published", children: "publish" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            className: "btn btn-sm btn-dark px-4",
            children: __("Simpan")
          }
        ) })
      ] }) }) })
    ] }) }) })
  ] });
}
Create.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create
}, Symbol.toStringTag, { value: "Module" }));
function Index$5({ pages }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Admin - Pages" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Pengaturan", subpage: "Halaman" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-12 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsx("div", { className: "ms-auto position-relative", children: /* @__PURE__ */ jsx("h5", { children: "Halaman" }) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-4 ", children: /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("admin.page.create"),
            className: "btn btn-sm btn-dark",
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-plus" }),
              " ",
              __("Tambah Halaman")
            ]
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
        /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: __("Judul") }),
          /* @__PURE__ */ jsx("th", { children: __("Status") }),
          /* @__PURE__ */ jsx("th", { children: __("Dibuat Pada") }),
          /* @__PURE__ */ jsx("th", { children: __("Terakhir diperbarui") }),
          /* @__PURE__ */ jsx("th", { children: __("Aksi") })
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          pages.length == 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "5", children: /* @__PURE__ */ jsx(NoData, { button: false }) }) }),
          pages.map((page2) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: page2.title }),
            /* @__PURE__ */ jsxs("td", { children: [
              page2.status == "draft" && /* @__PURE__ */ jsx("span", { className: "badge bg-warning", children: __("Draft") }),
              page2.status == "published" && /* @__PURE__ */ jsx("span", { className: "badge bg-success", children: __("Publish") })
            ] }),
            /* @__PURE__ */ jsx("td", { children: page2.created_at }),
            /* @__PURE__ */ jsx("td", { children: page2.updated_at }),
            /* @__PURE__ */ jsxs("td", { children: [
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: route(
                    "admin.page.edit",
                    page2.id
                  ),
                  className: "btn ",
                  children: [
                    /* @__PURE__ */ jsx("i", { className: "bi bi-pencil text-warning" }),
                    " "
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => {
                    router.delete(
                      route(
                        "admin.page.destroy",
                        page2.id
                      ),
                      {
                        preserveScroll: true,
                        preserveState: true
                      }
                    );
                  },
                  className: "btn ",
                  children: [
                    /* @__PURE__ */ jsx("i", { className: "bi bi-trash text-danger" }),
                    " "
                  ]
                }
              )
            ] })
          ] }, page2.id))
        ] })
      ] }) }) })
    ] }) }) })
  ] });
}
Index$5.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$5
}, Symbol.toStringTag, { value: "Module" }));
function Trx({ feeCheckout }) {
  const [fee, setFee] = React.useState(feeCheckout);
  return /* @__PURE__ */ jsxs("div", { className: "mt-4 row", children: [
    /* @__PURE__ */ jsx("h5", { children: "Pajak Transaksi" }),
    /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxs("div", { className: "input-group mb-3", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          onChange: (e) => setFee(e.target.value),
          className: "form-control",
          value: fee,
          placeholder: "Pajak transaksi",
          "aria-label": "Recipient's username",
          "aria-describedby": "button-addon2"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.put(
              route("admin.settings.fee"),
              {
                fee_checkout: fee
              },
              {
                preserveState: true,
                preserveScroll: true
              }
            );
          },
          className: "btn btn-dark",
          type: "button",
          id: "button-addon2",
          children: __("Perbarui")
        }
      )
    ] }) })
  ] });
}
const __vite_glob_0_21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Trx
}, Symbol.toStringTag, { value: "Module" }));
function Payments({ payment_methods, feeCheckout }) {
  const [show, setShow] = React.useState(false);
  const { data, setData, post, errors, processing } = useForm({
    bank_type: "",
    bank_number: "",
    bank_name: "",
    bank_account: "",
    status: ""
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const store = (e) => {
    e.preventDefault();
    post(route("admin.payments.store"), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
        setShow(false);
      }
    });
  };
  const setStatus = (e, id) => {
    const status = e.target.checked ? "Active" : "Inactive";
    router.put(
      route("admin.payment.setStatus", id),
      {
        status
      },
      {
        preserveScroll: true,
        preserveState: true
      }
    );
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Pengaturan Pembayaran" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Admin", subpage: "Pengaturan pembayaran" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs(
      Modal,
      {
        show,
        onHide: () => setShow(false),
        backdrop: "static",
        keyboard: false,
        children: [
          /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { children: "Tambah Rekening" }) }),
          /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsxs("form", { onSubmit: store, children: [
            /* @__PURE__ */ jsx("div", { className: "", children: /* @__PURE__ */ jsx(
              InputWithLabel,
              {
                col: 12,
                label: "Bank",
                type: "text",
                onChange: handleChange,
                errors,
                name: "bank_type",
                placeholder: "BCA/BRI/DANA/OVO/ETC"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsx(
              InputWithLabel,
              {
                col: 12,
                label: "No Rekening/Ewallet",
                type: "number",
                onChange: handleChange,
                errors,
                name: "bank_number",
                placeholder: "no rekening"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsx(
              InputWithLabel,
              {
                col: 12,
                label: "Atas Nama",
                type: "text",
                onChange: handleChange,
                errors,
                name: "bank_name",
                placeholder: "Ilman s"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
              /* @__PURE__ */ jsxs(
                "select",
                {
                  className: `form-control ${errors.status ? "is-invalid" : ""}`,
                  name: "status",
                  onChange: handleChange,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Pilih Status" }),
                    /* @__PURE__ */ jsx("option", { value: "Active", children: "Aktif" }),
                    /* @__PURE__ */ jsx("option", { value: "Inactive", children: "Tidak Aktif" })
                  ]
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.status ? errors.status : "" })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsx(
              "button",
              {
                disabled: processing,
                type: "submit",
                className: "btn btn-dark btn-sm",
                children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : "Simpan"
              }
            ) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsx("div", { className: "col-12", "col-lg-12": true, children: /* @__PURE__ */ jsx("div", { className: "card w-100", children: /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx(Trx, { feeCheckout }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-12 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("div", { className: "row g-3", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative d-flex justify-content-between", children: [
          /* @__PURE__ */ jsx("h5", { children: "Daftar Rekening" }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setShow(true),
              className: "btn btn-sm btn-dark",
              children: "Tambah Rekening"
            }
          )
        ] }) }) }) }),
        /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
          /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", {}),
            /* @__PURE__ */ jsx("th", { children: __("Bank") }),
            /* @__PURE__ */ jsx("th", { children: __("Nomor Rek/Bank") }),
            /* @__PURE__ */ jsx("th", { children: __("Nama Pemilik") }),
            /* @__PURE__ */ jsx("th", { children: __("Status") }),
            /* @__PURE__ */ jsx("th", { children: __("Aksi") })
          ] }) }),
          /* @__PURE__ */ jsxs("tbody", { children: [
            payment_methods.data.length == 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", children: /* @__PURE__ */ jsx(NoData, { button: false }) }) }),
            payment_methods.data.map(
              (paymentMethod, i) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("td", { children: i + 1 }),
                /* @__PURE__ */ jsx("td", { children: paymentMethod.bank_type }),
                /* @__PURE__ */ jsx("td", { children: paymentMethod.bank_number }),
                /* @__PURE__ */ jsx("td", { children: paymentMethod.bank_name }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "form-check form-switch", children: /* @__PURE__ */ jsx(
                  "input",
                  {
                    className: "form-check-input",
                    type: "checkbox",
                    onChange: (e) => setStatus(
                      e,
                      paymentMethod.id
                    ),
                    checked: paymentMethod.status == "Active",
                    id: "flexSwitchCheckDefault"
                  }
                ) }) }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    method: "delete",
                    href: route(
                      "admin.payment.destroy",
                      {
                        id: paymentMethod.id
                      }
                    ),
                    class: "text-danger",
                    "data-bs-toggle": "tooltip",
                    "data-bs-placement": "bottom",
                    title: "",
                    "data-bs-original-title": "Delete",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsx("i", { class: "bi bi-trash-fill" })
                  }
                ) })
              ] }, i)
            )
          ] })
        ] }) }) })
      ] }) })
    ] })
  ] });
}
Payments.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Payments
}, Symbol.toStringTag, { value: "Module" }));
function Index$4({ payouts, filters }) {
  const [detailPayout, setDetailPayout] = React.useState(null);
  const [processing, setProcessing] = React.useState(false);
  const [saveFilters, setSaveFilters] = React.useState(filters);
  const reload = (params) => {
    router.reload({
      data: params,
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
      }
    });
  };
  const search = useCallback(
    lodashExports.debounce((e) => {
      reload({
        ...saveFilters,
        search: e.target.value
      });
    }, 500),
    []
  );
  const setStatus = (status) => {
    if (detailPayout) {
      setProcessing(true);
      router.put(
        route("admin.payout.setStatus", detailPayout.id),
        {
          status
        },
        {
          preserveState: true,
          preserveScroll: true,
          onSuccess: () => {
            setProcessing(false);
            setDetailPayout(null);
          }
        }
      );
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Payouts" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Admin", subpage: "Payouts" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-12 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "form-control ps-5",
              type: "text",
              onChange: search,
              defaultValue: saveFilters.search,
              placeholder: "search transactions"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2  col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              reload({
                ...saveFilters,
                status: e.target.value
              });
            },
            defaultValue: saveFilters.status,
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: "all", children: "All Status" }),
              /* @__PURE__ */ jsx("option", { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsx("option", { value: "approved", children: "Success" }),
              /* @__PURE__ */ jsxs("option", { value: "processing", children: [
                " ",
                "Processing"
              ] })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
          /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: __("User") }),
            /* @__PURE__ */ jsx("th", { children: __("Jumlah") }),
            /* @__PURE__ */ jsx("th", { children: __("Tanggal") }),
            /* @__PURE__ */ jsx("th", { children: __("Status") }),
            /* @__PURE__ */ jsx("th", { children: __("Aksi") })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: payouts.data.map((payout) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("td", { children: payout.user.username }),
            /* @__PURE__ */ jsx("td", { children: payout.amount }),
            /* @__PURE__ */ jsx("td", { children: payout.created_at }),
            /* @__PURE__ */ jsxs("td", { children: [
              payout.status == "pending" && /* @__PURE__ */ jsx("span", { className: "badge bg-warning", children: __(
                "Menunggu Konfirmasi"
              ) }),
              payout.status == "approved" && /* @__PURE__ */ jsx("span", { className: "badge bg-success", children: __("Berhasil") }),
              payout.status == "processing" && /* @__PURE__ */ jsx("span", { className: "badge bg-info", children: __("Di Proses") })
            ] }),
            /* @__PURE__ */ jsxs("td", { children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    router.delete(
                      route(
                        "admin.payout.destroy",
                        payout.id
                      ),
                      {
                        preserveState: true,
                        preserveScroll: true
                      }
                    );
                  },
                  className: "btn",
                  children: /* @__PURE__ */ jsx("i", { className: "bi bi-trash text-danger" })
                }
              ),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => {
                    setDetailPayout(
                      payout
                    );
                  },
                  className: "btn btn-sm btn-primary ",
                  children: [
                    /* @__PURE__ */ jsx("i", { className: "bi bi-eye " }),
                    " ",
                    __("Lihat Detail")
                  ]
                }
              )
            ] })
          ] }, payout.id)) })
        ] }) }),
        payouts.data.length > 0 && /* @__PURE__ */ jsx(Pagination$1, { meta: payouts.links })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs(Modal, { show: detailPayout, onHide: () => setDetailPayout(null), children: [
      /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsxs(Modal.Title, { children: [
        "Detail Payout #",
        detailPayout && detailPayout.id
      ] }) }),
      /* @__PURE__ */ jsxs(Modal.Body, { children: [
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Bank",
            col: 12,
            name: "Bank",
            value: detailPayout && detailPayout.bank_name,
            readOnly: true,
            errors: {}
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Nomor Rekening",
            col: 12,
            name: "Nomor Rekening",
            value: detailPayout && detailPayout.bank_account_number,
            readOnly: true,
            errors: {}
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Nama Pemilik Rekening",
            col: 12,
            name: "Nama Pemilik Rekening",
            value: detailPayout && detailPayout.bank_account_name,
            readOnly: true,
            errors: {}
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Jumlah",
            col: 12,
            name: "Jumlah",
            value: detailPayout && detailPayout.amount,
            readOnly: true,
            errors: {}
          }
        ),
        /* @__PURE__ */ jsx(
          InputWithLabel,
          {
            label: "Tanggal",
            col: 12,
            name: "Tanggal",
            value: detailPayout && detailPayout.created_at,
            readOnly: true,
            errors: {}
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "col-12 mt-4 mb-4 ", children: /* @__PURE__ */ jsx("div", { className: "d-flex justify-content-center", children: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            disabled: processing,
            onClick: () => {
              setStatus("approved");
            },
            className: "btn btn-sm btn-success me-2",
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-check-circle" }),
              " ",
              __("Setujui")
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            disabled: processing,
            onClick: () => {
              setStatus("processing");
            },
            className: "btn btn-sm btn-primary ms-2",
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-arrow-repeat" }),
              " ",
              __("Tandai Sedang Diproses")
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            disabled: processing,
            onClick: () => {
              setStatus("pending");
            },
            className: "btn btn-sm btn-warning ms-2",
            children: [
              /* @__PURE__ */ jsx("i", { className: "fa fa-clock-o" }),
              " ",
              __("Tandai Pending")
            ]
          }
        )
      ] }) }) })
    ] })
  ] });
}
Index$4.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$4
}, Symbol.toStringTag, { value: "Module" }));
function RatingStar({ rating, ...props }) {
  return /* @__PURE__ */ jsxs("div", { className: "rating", children: [
    /* @__PURE__ */ jsx("i", { className: `fas fa-star ${rating >= 1 ? "" : "off"}` }),
    /* @__PURE__ */ jsx("i", { className: `fas fa-star ${rating >= 2 ? "" : "off"}` }),
    /* @__PURE__ */ jsx("i", { className: `fas fa-star ${rating >= 3 ? "" : "off"}` }),
    /* @__PURE__ */ jsx("i", { className: `fas fa-star ${rating >= 4 ? "" : "off"}` }),
    /* @__PURE__ */ jsx("i", { className: `fas fa-star ${rating >= 5 ? "" : "off"}` })
  ] });
}
function AlertBootstrap({
  variant = "danger",
  isShow = false,
  dismissable = true,
  children,
  ...props
}) {
  const [show, setShow] = useState(isShow);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    Alert,
    {
      ...props,
      show,
      variant,
      dismissible: dismissable,
      onClose: () => setShow(!show),
      children
    }
  ) });
}
function AbsoluteLoad() {
  return /* @__PURE__ */ jsx(
    "div",
    {
      style: {
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        zIndex: "999",
        backgroundColor: "rgba(0,0,0,0.2)"
      },
      children: /* @__PURE__ */ jsx(
        "i",
        {
          className: "spinner-border",
          style: {
            position: "absolute",
            top: "20%",
            left: "20%",
            color: "#fff",
            fontWeight: "50px",
            width: "15rem",
            height: "15rem"
          }
        }
      )
    }
  );
}
function FormReview({
  showPopup,
  setShowPopup,
  review,
  setReview,
  type = "course"
}) {
  const { flash } = usePage().props;
  const clickStar = (rating) => {
    setReview({ ...review, rating });
  };
  const { data, setData, processing, post } = useForm({
    review: "",
    rating: 0,
    reviewable_id: review.reviewable_id,
    reviewable_type: type === "instructor" ? "App\\Models\\User" : "App\\Models\\Course"
  });
  useEffect(() => {
    setData({
      ...data,
      rating: review.rating,
      review: review.review,
      reviewable_id: review.reviewable_id
    });
  }, [review]);
  const submitReview = () => {
    post(route("review.store"), {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {
      }
    });
  };
  return /* @__PURE__ */ jsx(
    Popup,
    {
      modal: true,
      open: showPopup,
      onClose: () => setShowPopup(false),
      position: " center",
      children: /* @__PURE__ */ jsx("div", { className: "modall", children: /* @__PURE__ */ jsx("div", { className: "card", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header", children: /* @__PURE__ */ jsxs("p", { className: "card-title", children: [
          "Review ",
          review.name
        ] }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          !processing && flash && flash.message && /* @__PURE__ */ jsx(
            AlertBootstrap,
            {
              className: "mt-4 mb-4",
              variant: flash.type,
              isShow: true,
              dismissable: false,
              children: /* @__PURE__ */ jsx("p", { children: flash.message })
            }
          ),
          processing ? /* @__PURE__ */ jsx("div", { className: "col-12 text-center mt-4 mb-4", children: /* @__PURE__ */ jsx("i", { className: "fas fa-spinner fa-spin" }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Rating" }),
            /* @__PURE__ */ jsxs("div", { className: "rating", children: [
              /* @__PURE__ */ jsx(
                "i",
                {
                  onClick: () => clickStar(1),
                  className: `fas fa-star  ${review.rating >= 1 ? "" : "off"}`
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  onClick: () => clickStar(2),
                  className: `fas fa-star ${review.rating >= 2 ? "" : "off"}`
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  onClick: () => clickStar(3),
                  className: `fas fa-star ${review.rating >= 3 ? "" : "off"}`
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  onClick: () => clickStar(4),
                  className: `fas fa-star ${review.rating >= 4 ? "" : "off"}`
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  onClick: () => clickStar(5),
                  className: `fas fa-star ${review.rating >= 5 ? "" : "off"}`
                }
              )
            ] }),
            /* @__PURE__ */ jsx("label", { htmlFor: "", children: " Review" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                onChange: (e) => {
                  setReview({
                    ...review,
                    review: e.target.value
                  });
                },
                name: "",
                id: "",
                cols: "30",
                rows: "10",
                children: review.review
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => {
                  submitReview();
                },
                className: "btn btn-primary",
                children: __("Kirim Review")
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => {
                  setShowPopup(false);
                },
                className: "btn btn-danger",
                children: __("Batal")
              }
            )
          ] })
        ] })
      ] }) }) })
    }
  );
}
const __vite_glob_0_53 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: FormReview
}, Symbol.toStringTag, { value: "Module" }));
function Index$3({ reviews, filters }) {
  const [saveParams, setSaveParams] = React.useState(filters);
  const [loading, setLoading] = React.useState(false);
  const reload = (data2) => {
    setLoading(true);
    setTimeout(() => {
      router.reload({
        data: data2,
        preserveScroll: true,
        onSuccess: () => {
          setLoading(false);
        }
      });
    }, 500);
  };
  const debouncedSave = useCallback(
    lodashExports.debounce((nextValue) => reload(nextValue), 500),
    []
  );
  const changeParams = (e) => {
    const { name, value } = e.target;
    setSaveParams({ ...saveParams, [name]: value });
    debouncedSave({ ...saveParams, [name]: value });
  };
  const filter = (e) => {
    e.preventDefault();
    if (saveParams.destination && !saveParams.type) {
      toast.error("Pilih tipe review untuk filter destinasi");
    } else {
      reload(saveParams);
    }
  };
  const [showPopup, setShowPopup] = React.useState(false);
  const { data, setData, put, processing } = useForm({
    review: "",
    rating: 0,
    id: 0
  });
  const updatereview = (e) => {
    e.preventDefault();
    put(route("admin.review.update", data.id), {
      preserveState: true,
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Reviews" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Reviews", subpage: "list" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs(Modal, { show: showPopup, onHide: () => setShowPopup(false), children: [
      /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsxs(Modal.Title, { children: [
        "Edit Review #",
        data.id
      ] }) }),
      /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsxs("form", { onSubmit: updatereview, children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Rating" }),
          /* @__PURE__ */ jsxs("div", { className: "d-flex justify-content-center", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "hidden",
                name: "rating",
                value: data.rating
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "rating", children: [
              /* @__PURE__ */ jsx(
                "i",
                {
                  className: `fa fa-star ${data.rating >= 1 ? "" : "off"}`,
                  onClick: () => setData({ ...data, rating: 1 })
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  className: `fa fa-star ${data.rating >= 2 ? "" : "off"}`,
                  onClick: () => setData({ ...data, rating: 2 })
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  className: `fa fa-star ${data.rating >= 3 ? "" : "off"}`,
                  onClick: () => setData({ ...data, rating: 3 })
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  className: `fa fa-star ${data.rating >= 4 ? "" : "off"}`,
                  onClick: () => setData({ ...data, rating: 4 })
                }
              ),
              /* @__PURE__ */ jsx(
                "i",
                {
                  className: `fa fa-star ${data.rating >= 5 ? "" : "off"}`,
                  onClick: () => setData({ ...data, rating: 5 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Review" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              className: "form-control",
              name: "",
              id: "",
              cols: "30",
              rows: "10",
              onChange: (e) => setData({ ...data, review: e.target.value }),
              value: data.review
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            disabled: processing,
            className: "btn btn-primary mt-4",
            children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : "Update"
          }
        ) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-9 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("div", { className: "row g-3", children: /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              onChange: changeParams,
              value: saveParams.search,
              name: "search",
              className: "form-control ps-5",
              type: "text",
              placeholder: __("Cari  review")
            }
          )
        ] }) }) }) }),
        /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
            /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "User" }),
              /* @__PURE__ */ jsx("th", { children: "Rating" }),
              /* @__PURE__ */ jsx("th", { children: "Review Ke" }),
              /* @__PURE__ */ jsx("th", { children: "Type" }),
              /* @__PURE__ */ jsx("th", { children: "Created At" }),
              /* @__PURE__ */ jsx("th", { children: "Action" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: loading ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", children: /* @__PURE__ */ jsx("div", { className: "d-flex justify-content-center", children: /* @__PURE__ */ jsx("i", { className: "fas fa-spinner fa-spin fa-2x" }) }) }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              reviews.data.length == 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", children: /* @__PURE__ */ jsx(
                NoData,
                {
                  button: false
                }
              ) }) }),
              reviews.data.map((review) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: route(
                      "admin.user.edit",
                      review.user.id
                    ),
                    children: [
                      review.user.first_name,
                      " ",
                      review.user.last_name
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                  RatingStar,
                  {
                    rating: review.rating
                  }
                ) }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { className: "text-dark", children: review.reviewable.name ? review.reviewable.name : review.reviewable.username }) }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { className: "badge rounded-pill bg-success", children: review.reviewable_type == "App\\Models\\Course" ? "Kursus" : "Instruktor" }) }),
                /* @__PURE__ */ jsx("td", { children: review.created_at }),
                /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3 fs-6", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      onClick: () => {
                        setData(
                          {
                            ...data,
                            review: review.review,
                            rating: review.rating,
                            id: review.id
                          }
                        );
                        setShowPopup(
                          true
                        );
                      },
                      className: "btn text-warning",
                      "data-bs-toggle": "tooltip",
                      "data-bs-placement": "bottom",
                      title: true,
                      "data-bs-original-title": "View detail",
                      "aria-label": "Views",
                      children: /* @__PURE__ */ jsx("i", { className: "bi bi-pencil-fill" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      onClick: () => router.delete(
                        route(
                          "admin.review.destroy",
                          review.id
                        )
                      ),
                      className: "btn text-danger",
                      "data-bs-toggle": "tooltip",
                      "data-bs-placement": "bottom",
                      title: true,
                      "data-bs-original-title": "Delete",
                      "aria-label": "Delete",
                      children: /* @__PURE__ */ jsx("i", { className: "bi bi-trash-fill" })
                    }
                  )
                ] }) })
              ] }, review.id))
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsx(Pagination$1, { meta: reviews.links })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-3 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Filter by" }) }),
        /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { onSubmit: filter, className: "row g-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx("label", { className: "form-label", children: "Tujuan Review" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                defaultValue: saveParams.destination || "",
                onChange: (e) => {
                  setSaveParams({
                    ...saveParams,
                    destination: e.target.value
                  });
                },
                type: "text",
                name: "destination",
                className: "form-control",
                placeholder: __("Tujuan Review")
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx("label", { className: "form-label", children: "Type Review" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                onChange: (e) => {
                  setSaveParams({
                    ...saveParams,
                    type: e.target.value
                  });
                },
                defaultValue: saveParams.type || "",
                name: "type",
                className: "form-select",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Pilih type" }),
                  /* @__PURE__ */ jsx("option", { value: "course", children: "Kursus" }),
                  /* @__PURE__ */ jsx("option", { value: "instructor", children: "Instruktor" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx("label", { className: "form-label", children: "Rating" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                defaultValue: saveParams.rating || "",
                onChange: (e) => {
                  setSaveParams({
                    ...saveParams,
                    rating: e.target.value
                  });
                },
                name: "rating",
                className: "form-select",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Pilih rating" }),
                  /* @__PURE__ */ jsx("option", { value: "1", children: "1" }),
                  /* @__PURE__ */ jsx("option", { value: "2", children: "2" }),
                  /* @__PURE__ */ jsx("option", { value: "3", children: "3" }),
                  /* @__PURE__ */ jsx("option", { value: "4", children: "4" }),
                  /* @__PURE__ */ jsx("option", { value: "5", children: "5" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs("div", { className: "d-grid", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "submit",
                className: "btn btn-primary",
                children: "Filter Review"
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: route("admin.reviews"),
                type: "submit",
                className: "btn btn-secondary mt-4",
                children: "Reset filter"
              }
            )
          ] }) })
        ] }) })
      ] }) })
    ] })
  ] });
}
Index$3.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$3
}, Symbol.toStringTag, { value: "Module" }));
function AwsSetting({ settings }) {
  const { data, setData, put, errors, processing } = useForm({
    aws_access_key_id: settings.aws_access_key_id,
    aws_secret_access_key: settings.aws_secret_access_key,
    aws_default_region: settings.aws_default_region,
    aws_bucket: settings.aws_bucket,
    aws_url: settings.aws_url
  });
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const updateAws = (e) => {
    e.preventDefault();
    put(route("admin.settings.put"), {
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "card", children: [
    /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Amazon AWS" }) }),
    /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs("form", { onSubmit: updateAws, className: "row g-3", children: [
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "aws_access_key_id",
          value: data.aws_access_key_id,
          label: "AWS Access Key ID",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "aws_secret_access_key",
          value: data.aws_secret_access_key,
          label: "AWS Secret Access Key",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "aws_default_region",
          value: data.aws_default_region,
          label: "AWS Default Region",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "aws_bucket",
          value: data.aws_bucket,
          label: "AWS Bucket",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "aws_url",
          value: data.aws_url,
          label: "AWS URL",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "submit",
          disabled: processing,
          className: "btn btn-sm btn-dark px-4",
          children: [
            __("Perbarui"),
            " Aws"
          ]
        }
      ) })
    ] }) }) })
  ] });
}
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: AwsSetting
}, Symbol.toStringTag, { value: "Module" }));
function Google({ settings }) {
  const { data, setData, put, errors, processing } = useForm({
    google_client_id: settings.google_client_id,
    google_client_secret: settings.google_client_secret,
    google_redirect: settings.google_redirect
  });
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const updateAws = (e) => {
    e.preventDefault();
    put(route("admin.settings.put"), {
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "card", children: [
    /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Google Settings" }) }),
    /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs("form", { onSubmit: updateAws, className: "row g-3", children: [
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "google_client_id",
          value: data.google_client_id,
          label: "Google Client ID",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "google_client_secret",
          value: data.google_client_secret,
          label: "Google Client Secret",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "google_redirect",
          value: data.google_redirect,
          label: "Google Redirect",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "submit",
          disabled: processing,
          className: "btn btn-sm btn-dark px-4",
          children: [
            __("Perbarui"),
            " Google Settings"
          ]
        }
      ) })
    ] }) }) })
  ] });
}
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Google
}, Symbol.toStringTag, { value: "Module" }));
function Index$2({ settings }) {
  const [siteImage, setSiteImage] = React.useState(
    `/images/logo/${settings.site_logo}`
  );
  const { data, setData, post, processing, errors } = useForm({
    site_name: settings.site_name || "",
    site_logo: settings.site_logo || "",
    new_site_logo: null,
    site_description: settings.site_description || "",
    site_email: settings.site_email || "",
    site_phone: settings.site_phone || "",
    site_address: settings.site_address || "",
    facebook: settings.facebook || "",
    twitter: settings.twitter || "",
    instagram: settings.instagram || "",
    site_linkedin: settings.site_linkedin || ""
  });
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  console.log(data);
  const onUploadImage = (e) => {
    e.preventDefault();
    setSiteImage(URL.createObjectURL(e.target.files[0]));
    setData({ ...data, new_site_logo: e.target.files[0] });
  };
  const onSubmit = (e) => {
    e.preventDefault();
    post(route("admin.settings.update"), {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Pengaturan Website" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Website", subpage: "Pengaturan" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12 mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsxs("div", { className: "d-sm-flex align-items-center", children: [
        /* @__PURE__ */ jsx("h5", { className: "mb-2 mb-sm-0", children: __("Pengaturan Umum") }),
        /* @__PURE__ */ jsx("div", { class: "ms-auto", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            onClick: onSubmit,
            type: "button",
            class: "btn btn-primary",
            children: __("Simpan Perubahan")
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-8", children: /* @__PURE__ */ jsx("div", { className: "card shadow-none bg-light border", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { className: "row g-3", children: [
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              label: "Nama Website",
              col: 12,
              placeholder: "Nama Website",
              type: "text",
              name: "site_name",
              value: data.site_name,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "col-12 col-lg-12", children: [
            /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
              " ",
              "Logo",
              " "
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "d-flex gap-4 align-items-center", children: [
              /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: siteImage,
                  alt: "Logo"
                }
              ) }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "file",
                  onChange: onUploadImage,
                  accept: "image/*",
                  name: "site_logo",
                  className: "form-control"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx("label", { className: "form-label", children: __(
              "Deskripsi Website"
            ) }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                className: "form-control",
                placeholder: "Full description",
                rows: 4,
                cols: 4,
                value: data.site_description,
                name: "site_description",
                onChange
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4", children: /* @__PURE__ */ jsx("div", { className: "card shadow-none bg-light border", children: /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Site Email",
              placeholder: "Site Email",
              type: "email",
              name: "site_email",
              value: data.site_email,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Site Phone",
              placeholder: "Site Phone",
              type: "number",
              name: "site_phone",
              value: data.site_phone,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
              " ",
              "Site Address",
              " "
            ] }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                className: "form-control",
                placeholder: "site address",
                rows: 4,
                cols: 4,
                value: data.site_address,
                name: "site_address",
                onChange
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Facebook",
              placeholder: "Facebook",
              type: "text",
              name: "facebook",
              value: data.facebook,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Twitter",
              placeholder: "Twitter",
              type: "text",
              name: "twitter",
              value: data.twitter,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Instagram",
              placeholder: "Instagram",
              type: "text",
              name: "instagram",
              value: data.instagram,
              onChange,
              errors
            }
          ),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              col: 12,
              label: "Linkedin",
              placeholder: "Linkedin",
              type: "text",
              name: "linkedin",
              value: data.linkedin,
              onChange,
              errors
            }
          )
        ] }) }) }) })
      ] }) })
    ] }) }) })
  ] });
}
Index$2.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$2
}, Symbol.toStringTag, { value: "Module" }));
function Smtp({ settings }) {
  const { data, setData, put, errors, processing } = useForm({
    mail_driver: settings.mail_driver,
    mail_host: settings.mail_host,
    mail_port: settings.mail_port,
    mail_username: settings.mail_username,
    mail_password: settings.mail_password,
    mail_encryption: settings.mail_encryption
  });
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const updateAws = (e) => {
    e.preventDefault();
    put(route("admin.settings.put"), {
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "card", children: [
    /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Mail Settings" }) }),
    /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs("form", { onSubmit: updateAws, className: "row g-3", children: [
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "mail_driver",
          value: data.mail_driver,
          label: "Mail Driver",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "mail_host",
          value: data.mail_host,
          label: "Mail Host",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "mail_port",
          value: data.mail_port,
          label: "Mail Port",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "mail_username",
          value: data.mail_username,
          label: "Mail Username",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsx(
        InputWithLabel,
        {
          col: 12,
          name: "mail_password",
          value: data.mail_password,
          label: "Mail Password",
          errors,
          onChange
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
        /* @__PURE__ */ jsx(
          "label",
          {
            htmlFor: "mail_encryption",
            className: "form-label",
            children: __("Mail Encryption")
          }
        ),
        /* @__PURE__ */ jsxs(
          "select",
          {
            name: "mail_encryption",
            id: "mail_encryption",
            className: "form-select",
            value: data.mail_encryption,
            onChange,
            children: [
              /* @__PURE__ */ jsx("option", { value: "tls", children: "TLS" }),
              /* @__PURE__ */ jsx("option", { value: "ssl", children: "SSL" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "submit",
          disabled: processing,
          className: "btn btn-sm btn-dark px-4",
          children: [
            __("Perbarui"),
            " Mail"
          ]
        }
      ) })
    ] }) }) })
  ] });
}
const __vite_glob_0_19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Smtp
}, Symbol.toStringTag, { value: "Module" }));
function ThirdParty({ settings }) {
  const [midtransProduction, setMidtransProduction] = React.useState(
    settings.midtrans_is_production
  );
  const { data, setData, put, processing, errors } = useForm({
    midtrans_client_key: settings.midtrans_client_key,
    midtrans_server_key: settings.midtrans_server_key,
    midtrans_is_production: midtransProduction
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const updateMidtrans = (e) => {
    e.preventDefault();
    put(route("admin.settings.put"), {
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Pengaturan Third Party" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Pengaturan", subpage: "Third Party" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-lg-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "card", children: [
          /* @__PURE__ */ jsx("div", { className: "card-header py-3 bg-transparent", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Midtrans" }) }),
          /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "border p-3 rounded", children: /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: updateMidtrans,
              className: "row g-3",
              children: [
                /* @__PURE__ */ jsx(
                  InputWithLabel,
                  {
                    col: 12,
                    label: "Midtrans Client Key",
                    placeholder: "Midtrans Client Key",
                    name: "midtrans_client_key",
                    errors,
                    value: data.midtrans_client_key,
                    onChange: handleChange
                  }
                ),
                /* @__PURE__ */ jsx(
                  InputWithLabel,
                  {
                    col: 12,
                    label: "Midtrans Server Key",
                    placeholder: "Midtrans Server Key",
                    name: "midtrans_server_key",
                    errors,
                    value: data.midtrans_server_key,
                    onChange: handleChange
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "mt-4 col-12", children: /* @__PURE__ */ jsxs("div", { className: "form-check form-switch", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      className: "form-check-input",
                      type: "checkbox",
                      id: "midtrans_is_production",
                      name: "midtrans_is_production",
                      checked: midtransProduction == "on",
                      onChange: (e) => {
                        setMidtransProduction(
                          e.target.checked ? "on" : "off"
                        );
                        setData({
                          ...data,
                          midtrans_is_production: e.target.checked ? "on" : "off"
                        });
                      }
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "label",
                    {
                      className: "form-check-label",
                      htmlFor: "midtrans_is_production",
                      children: "Midtrans Production"
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "submit",
                    disabled: processing,
                    className: "btn btn-sm btn-dark px-4",
                    children: [
                      __("Perbarui"),
                      " Midtrans"
                    ]
                  }
                ) })
              ]
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "card", children: /* @__PURE__ */ jsx(Smtp, { settings }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "col-lg-6", children: [
        /* @__PURE__ */ jsx(AwsSetting, { settings }),
        /* @__PURE__ */ jsx(Google, { settings })
      ] })
    ] })
  ] });
}
ThirdParty.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ThirdParty
}, Symbol.toStringTag, { value: "Module" }));
function Show$1({ showHistory, setShowHistory }) {
  return /* @__PURE__ */ jsxs(
    Modal,
    {
      show: showHistory,
      onHide: () => setShowHistory(null),
      size: "md",
      "aria-labelledby": "contained-modal-title-vcenter",
      centered: true,
      children: [
        /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { id: "contained-modal-title-vcenter", children: "Detail Transaksi" }) }),
        /* @__PURE__ */ jsxs(Modal.Body, { children: [
          /* @__PURE__ */ jsxs("div", { className: "d-flex", children: [
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsx("label", { className: "form-label", children: "Transaksi" }) }) }),
            /* @__PURE__ */ jsxs("div", { className: "col-6", children: [
              /* @__PURE__ */ jsx("label", { className: "", children: "Order ID" }),
              /* @__PURE__ */ jsxs("p", { className: "text-bold", children: [
                "#",
                showHistory.order_reference
              ] }),
              /* @__PURE__ */ jsx("label", { className: "form-label", children: "Harga" }),
              /* @__PURE__ */ jsxs("p", { className: "", children: [
                "Rp ",
                showHistory.price.toLocaleString(),
                " + Tax Rp",
                " ",
                showHistory.tax.toLocaleString()
              ] }),
              /* @__PURE__ */ jsx("label", { className: "form-label", children: "Metode" }),
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx("p", { className: "badge bg-secondary", children: showHistory.payment_details == null ? "MANUAL" : "MIDTRANS" }),
              " ",
              "-",
              " ",
              /* @__PURE__ */ jsx(
                "span",
                {
                  className: `text-${showHistory.status == "success" ? "success" : "warning"}`,
                  children: showHistory.status == "success" ? __("Sudah Dibayar") : __("Belum Dibayar")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx("hr", {}),
          /* @__PURE__ */ jsxs("div", { className: "d-flex", children: [
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsx("label", { className: "form-label", children: "Lainnya" }) }) }),
            /* @__PURE__ */ jsxs("div", { className: "col-6", children: [
              /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
                __("Pembeli"),
                " : "
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "text-bold", children: [
                showHistory.user.email,
                /* @__PURE__ */ jsx("br", {}),
                showHistory.user.phone
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "form-label", children: [
                __("Penjual"),
                "/Kursus Author"
              ] }),
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsxs("p", { className: "text-bold", children: [
                showHistory.seller.email,
                " ",
                /* @__PURE__ */ jsx("br", {}),
                showHistory.seller.phone
              ] }),
              /* @__PURE__ */ jsx("label", { className: "form-label", children: __("Kursus") }),
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx("p", { className: "text-bold", children: showHistory.course.name })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Modal.Footer, { children: /* @__PURE__ */ jsx(
          "button",
          {
            className: "btn btn-danger",
            onClick: () => setShowHistory(null),
            children: "Tutup"
          }
        ) })
      ]
    }
  );
}
const __vite_glob_0_23 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Show$1
}, Symbol.toStringTag, { value: "Module" }));
function Index$1({ order_histories, filters }) {
  const [saveFilters, setSaveFilters] = React.useState(filters);
  const [showHistory, setShowHistory] = React.useState(null);
  const getData = (data) => {
    router.reload({
      data,
      only: ["order_histories"]
    });
  };
  const search = lodashExports.debounce(
    useCallback((e) => {
      setSaveFilters({ ...saveFilters, search: e.target.value });
    }, []),
    500
  );
  React.useEffect(() => {
    if (saveFilters != filters) {
      getData(saveFilters);
    }
  }, [saveFilters]);
  const setStatus = (e, id) => {
    const status = e.target.checked ? "success" : "pending";
    router.put(
      route("admin.transaction.set", { id, status }),
      {}
    );
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Daftar Transaksi" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Admin", subpage: __("Daftar Transaksi") }),
    /* @__PURE__ */ jsx(Toaster, {}),
    showHistory && /* @__PURE__ */ jsx(
      Show$1,
      {
        showHistory,
        setShowHistory
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-12 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "form-control ps-5",
              type: "text",
              onChange: search,
              defaultValue: saveFilters.search,
              placeholder: "search transactions"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                status: e.target.value
              });
            },
            defaultValue: saveFilters.status,
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: "all", children: "All Status" }),
              /* @__PURE__ */ jsx("option", { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsx("option", { value: "success", children: "Success" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-6 col-md-3", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                show: e.target.value
              });
            },
            defaultValue: saveFilters.show,
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: 10, children: "Show 10" }),
              /* @__PURE__ */ jsx("option", { value: 30, children: "Show 30" }),
              /* @__PURE__ */ jsx("option", { value: 50, children: "Show 50" }),
              /* @__PURE__ */ jsx("option", { value: "100", children: "Show 100" })
            ]
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
          /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Order ID" }),
            /* @__PURE__ */ jsx("th", { children: __("Pembeli") }),
            /* @__PURE__ */ jsx("th", { children: __("Kursus") }),
            /* @__PURE__ */ jsx("th", { children: __("Harga") }),
            /* @__PURE__ */ jsx("th", { children: __("Sukses") }),
            /* @__PURE__ */ jsx("th", { children: __("Metode") }),
            /* @__PURE__ */ jsx("th", { children: __("Tanggal") }),
            /* @__PURE__ */ jsx("th", { children: __("Aksi") })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: order_histories.data.map((history) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsxs("td", { children: [
              "#",
              history.order_reference
            ] }),
            /* @__PURE__ */ jsx("td", { children: history.user.username }),
            /* @__PURE__ */ jsx("td", { children: history.course.name }),
            /* @__PURE__ */ jsx("td", { children: history.price.toLocaleString() }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "form-check form-switch", children: /* @__PURE__ */ jsx(
              "input",
              {
                className: "form-check-input",
                type: "checkbox",
                onChange: (e) => setStatus(
                  e,
                  history.id
                ),
                checked: history.status == "success",
                id: "flexSwitchCheckDefault"
              }
            ) }) }),
            /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { className: "badge bg-success", children: history.payment_details === null ? "Manual" : "MIDTRANS" }) }),
            /* @__PURE__ */ jsx("td", { children: history.created_at.split("T")[0].split("-").reverse().join("-") }),
            /* @__PURE__ */ jsxs("td", { children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    setShowHistory(
                      history
                    );
                  },
                  className: "btn",
                  children: /* @__PURE__ */ jsx("i", { className: "bi bi-eye-fill text-primary" })
                }
              ),
              /* @__PURE__ */ jsx(
                Link,
                {
                  method: "delete",
                  href: route(
                    "admin.transaction.destroy",
                    {
                      id: history.id
                    }
                  ),
                  class: "text-danger",
                  "data-bs-toggle": "tooltip",
                  "data-bs-placement": "bottom",
                  title: "",
                  "data-bs-original-title": "Delete",
                  "aria-label": "Delete",
                  children: /* @__PURE__ */ jsx("i", { class: "bi bi-trash-fill" })
                }
              )
            ] })
          ] }, history.id)) })
        ] }) }),
        order_histories.data.length > 0 && /* @__PURE__ */ jsx(Pagination$1, { meta: order_histories.links })
      ] })
    ] }) }) })
  ] });
}
Index$1.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$1
}, Symbol.toStringTag, { value: "Module" }));
function Edit({ singleuser }) {
  const { data: user } = singleuser;
  console.log(user);
  const { data, setData, processing, put, errors } = useForm({
    email: user.email,
    username: user.username,
    first_name: user.first_name,
    last_name: user.last_name,
    phone: user.phone,
    work_as: user.work_as,
    bio: user.bio,
    skills: user.skills,
    balance: user.balance,
    new_password: ""
  });
  const submit = (e) => {
    e.preventDefault();
    put(route("admin.user.update", user.id), {
      preserveScroll: true,
      preserveState: true
    });
  };
  const onChange = (e) => {
    setData(e.target.name, e.target.value);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: `Edit ${user.name}` }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Users", subpage: `Edit ${user.name}` }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "profile-cover",
          style: { backgroundImage: `url(${user.cover})` }
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "row", children: [
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-8", children: /* @__PURE__ */ jsx("div", { className: "card shadow-sm border-0", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("h5", { className: "mb-0", children: data.name }),
          /* @__PURE__ */ jsx("hr", {}),
          /* @__PURE__ */ jsxs("div", { className: "card shadow-none border", children: [
            /* @__PURE__ */ jsx("div", { className: "card-header", children: /* @__PURE__ */ jsx("h6", { className: "mb-0", children: "USER INFORMATION" }) }),
            /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { className: "row g-3  needs-validations", children: [
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  label: "Email Adress",
                  value: data.email,
                  type: "email",
                  name: "email",
                  errors,
                  col: 6,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Username",
                  value: data.username,
                  type: "text",
                  name: "phone",
                  col: 6,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Nama Depan",
                  value: data.first_name,
                  type: "text",
                  name: "first_name",
                  col: 6,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Nama Belakang",
                  value: data.last_name,
                  type: "text",
                  name: "last_name",
                  col: 6,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Nomor HP",
                  value: data.phone,
                  type: "number",
                  name: "phone",
                  col: 6,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Jumlah Saldo",
                  value: data.balance,
                  type: "number",
                  name: "balance",
                  col: 6,
                  onChange
                }
              )
            ] }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "card shadow-none border", children: [
            /* @__PURE__ */ jsx("div", { className: "card-header", children: /* @__PURE__ */ jsx("h6", { className: "mb-0", children: __("LAINNYA") }) }),
            /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { className: "row g-3", children: [
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Pekerjaan",
                  col: 12,
                  type: "text",
                  name: "work_as",
                  value: data.work_as,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Skills",
                  col: 12,
                  type: "text",
                  name: "skills",
                  value: data.skills,
                  onChange
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
                /* @__PURE__ */ jsx("label", { className: "form-label", children: __("Bio") }),
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    className: `form-control ${errors.bio ? "is-invalid" : ""}`,
                    rows: 4,
                    cols: 4,
                    value: data.bio,
                    name: "bio",
                    onChange
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.bio ? errors.bio : "" })
              ] }),
              /* @__PURE__ */ jsx(
                InputWithLabel,
                {
                  errors,
                  label: "Password Baru",
                  type: "password",
                  name: "new_password",
                  col: 12,
                  onChange
                }
              ),
              /* @__PURE__ */ jsx("p", { children: "Biarkan kosong jika tidak ingin mengubah password" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-start", children: /* @__PURE__ */ jsxs(
            "button",
            {
              disabled: processing,
              type: "submit",
              onClick: submit,
              className: "btn btn-primary px-4",
              children: [
                processing && /* @__PURE__ */ jsx("i", { className: "bi bi-arrow-clockwise animate-spin me-2" }),
                __("Simpan Perubahan")
              ]
            }
          ) })
        ] }) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-4", children: /* @__PURE__ */ jsxs("div", { className: "card shadow-sm border-0 overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => {
                  router.get(
                    route(
                      "admin.user.login_as",
                      user.id
                    )
                  );
                },
                className: "btn btn-primary btn-sm mb-4",
                children: [
                  /* @__PURE__ */ jsx("i", { className: "bi bi-arrow-right" }),
                  " Masuk ke area instruktur sebagai ",
                  user.username
                ]
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "profile-avatar text-center", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: user.image,
                className: "rounded-circle shadow",
                width: 120,
                height: 120,
                alt: ""
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center justify-content-around mt-5 gap-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsx("h4", { className: "mb-0", children: user.summary.enrolled_courses_count }),
                /* @__PURE__ */ jsx("p", { className: "mb-0 text-secondary", children: __("Kursus diikuti") })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsx("h4", { className: "mb-0", children: user.summary.courses_count }),
                /* @__PURE__ */ jsx("p", { className: "mb-0 text-secondary", children: __("Kursus dibuat") })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "text-center mt-4", children: [
              /* @__PURE__ */ jsx("h4", { className: "mb-1", children: user.name }),
              /* @__PURE__ */ jsx("p", { className: "mb-0 text-secondary", children: user.username }),
              /* @__PURE__ */ jsx("div", { className: "mt-4" }),
              /* @__PURE__ */ jsx("h6", { className: "mb-1", children: user.work_as || "Tidak ada data pekerjaan" }),
              /* @__PURE__ */ jsx("p", { children: user.skills || "Tidak ada data skills" })
            ] }),
            /* @__PURE__ */ jsx("hr", {}),
            /* @__PURE__ */ jsxs("div", { className: "text-start", children: [
              /* @__PURE__ */ jsx("h5", { className: true, children: "About" }),
              /* @__PURE__ */ jsx("p", { className: "mb-0", children: user.bio || "Tidak ada data bio" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("ul", { className: "list-group list-group-flush", children: [
            /* @__PURE__ */ jsxs("li", { className: "list-group-item d-flex justify-content-between align-items-center bg-transparent border-top", children: [
              "Total Review ( Instruktur )",
              /* @__PURE__ */ jsx("span", { className: "badge bg-primary rounded-pill", children: user.summary.reviews_count })
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "list-group-item d-flex justify-content-between align-items-center bg-transparent", children: [
              "Total Review ( Kursus )",
              /* @__PURE__ */ jsx("span", { className: "badge bg-primary rounded-pill", children: user.summary.course_reviews_count })
            ] })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
Edit.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit
}, Symbol.toStringTag, { value: "Module" }));
function Index({ users, filters }) {
  const search = lodashExports.debounce(
    useCallback((e) => {
      router.reload({
        only: ["users"],
        data: { search: e.target.value }
      });
    }, 500),
    500
  );
  useEffect(() => {
    setTimeout(() => {
      router.reload({
        only: ["users"]
      });
    }, 0);
  }, [filters.sort]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Users" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Users", subpage: "List" }),
    /* @__PURE__ */ jsx("div", { className: "card", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
      /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center", children: [
        /* @__PURE__ */ jsx("h5", { className: "mb-0", children: __("Daftar Pengguna") }),
        /* @__PURE__ */ jsxs("form", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "form-control ps-5",
              type: "text",
              onChange: search,
              placeholder: "search",
              defaultValue: filters.search
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "table-responsive mt-3", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
        /* @__PURE__ */ jsx("thead", { className: "table-secondary", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "#" }),
          /* @__PURE__ */ jsxs("th", { children: [
            __("Nama"),
            " "
          ] }),
          /* @__PURE__ */ jsxs("th", { children: [
            __("Email"),
            " "
          ] }),
          /* @__PURE__ */ jsxs("th", { children: [
            __("Nomor hp"),
            " "
          ] }),
          /* @__PURE__ */ jsxs("th", { children: [
            __("Level"),
            " "
          ] }),
          /* @__PURE__ */ jsxs("th", { children: [
            __("Aksi"),
            " "
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: users == void 0 ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "row mt-4 p-4 d-flex justify-content-center", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin fa-3x fa-fw" }) }) }) : /* @__PURE__ */ jsx(Fragment, { children: users.data.map((user) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { children: "1" }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center gap-3 cursor-pointer", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: user.image,
                className: "rounded-circle",
                width: 44,
                height: 44,
                alt: ""
              }
            ),
            /* @__PURE__ */ jsx("div", { className: true, children: /* @__PURE__ */ jsx("p", { className: "mb-0", children: user.name }) })
          ] }) }),
          /* @__PURE__ */ jsx("td", { children: user.email }),
          /* @__PURE__ */ jsx("td", { children: user.phone }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
            "span",
            {
              className: `badge bg-${user.role === "instructor" ? "success" : "primary"}`,
              children: user.role
            }
          ) }),
          /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("div", { className: "table-actions d-flex align-items-center gap-3 fs-6", children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                href: route(
                  "admin.user.edit",
                  user.id
                ),
                className: "text-warning",
                "data-bs-toggle": "tooltip",
                "data-bs-placement": "bottom",
                title: "Edit",
                children: /* @__PURE__ */ jsx("i", { className: "bi bi-pencil-fill" })
              }
            ),
            /* @__PURE__ */ jsx(
              ButtonWithConfirm,
              {
                text: "Anda yakin ingin menghapus user ini? semua data terkait user ini akan terhapus",
                title: `Hapus ${user.name}`,
                onConfirm: () => {
                  router.delete(
                    route(
                      "admin.user.destroy",
                      user.id
                    ),
                    {
                      preserveState: true,
                      preserveScroll: true,
                      only: [
                        "users",
                        "flash"
                      ],
                      replace: true
                    }
                  );
                },
                children: /* @__PURE__ */ jsx(
                  "butotn",
                  {
                    className: "text-danger",
                    "data-bs-toggle": "tooltip",
                    "data-bs-placement": "bottom",
                    title: "delete",
                    children: /* @__PURE__ */ jsx("i", { className: "bi bi-trash-fill" })
                  }
                )
              }
            )
          ] }) })
        ] }, user.id)) }) })
      ] }) })
    ] }) })
  ] });
}
Index.layout = (page2) => /* @__PURE__ */ jsx(Admin, { children: page2 });
const __vite_glob_0_25 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index
}, Symbol.toStringTag, { value: "Module" }));
const style = "";
function Categories$1() {
  const { categoriesHeader } = usePage().props;
  const [activeTab, setActiveTab] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [subcategories, setSubcategories] = useState([]);
  useEffect(() => {
    if (activeTab != 0) {
      let findindex = categoriesHeader.findIndex(
        (category) => category.id == activeTab
      );
      setSubcategories(categoriesHeader[findindex].children);
      setActiveCategory(categoriesHeader[findindex]);
    }
  }, [activeTab]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "category-dropdown-menu d-none d-xl-block", children: /* @__PURE__ */ jsxs("div", { className: "category-menu-item", children: [
    /* @__PURE__ */ jsx("div", { className: "rbt-vertical-nav", children: /* @__PURE__ */ jsx("ul", { className: "rbt-vertical-nav-list-wrapper vertical-nav-menu", children: categoriesHeader.map((category, i) => /* @__PURE__ */ jsx(
      "li",
      {
        className: `vertical-nav-item ${activeTab == category.id ? "active" : ""}`,
        children: /* @__PURE__ */ jsx(
          Link,
          {
            href: route(
              "courses.topic",
              category.slug
            ),
            onMouseEnter: () => setActiveTab(category.id),
            onMouseLeave: () => setActiveTab(0),
            children: category.name
          }
        )
      },
      category.id
    )) }) }),
    /* @__PURE__ */ jsx("div", { className: "rbt-vertical-nav-content", children: /* @__PURE__ */ jsx(
      "div",
      {
        className: "rbt-vertical-inner tab-content",
        id: "tab1",
        style: { display: "block" },
        children: /* @__PURE__ */ jsx("div", { className: "", children: /* @__PURE__ */ jsx("div", { className: "row ", children: /* @__PURE__ */ jsx("div", { className: "", children: /* @__PURE__ */ jsxs("div", { className: "vartical-nav-content-menu  ", children: [
          /* @__PURE__ */ jsx("h3", { className: "rbt-short-title", children: activeTab != 0 && /* @__PURE__ */ jsx(Fragment, { children: categoriesHeader.filter(
            (category) => category.id == activeTab
          ).name }) }),
          /* @__PURE__ */ jsx("ul", { className: "rbt-vertical-nav-list-wrapper  list-category   ", children: subcategories.map(
            (subcategory, i) => /* @__PURE__ */ jsx(
              "li",
              {
                className: "vertical-nav-item ",
                children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route(
                      "courses.topic",
                      activeCategory.slug
                    ) + `?&subcategorie=${subcategory.id}`,
                    children: subcategory.name
                  }
                )
              },
              i
            )
          ) })
        ] }) }) }) })
      }
    ) })
  ] }) }) });
}
function HeaderTop() {
  const { locale, config } = usePage().props;
  const setLocale = (locale2) => {
    router.post(route("locale"), { locale: locale2 });
  };
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "rbt-header-top rbt-header-top-1 header-space-betwween bg-not-transparent bg-color-darker top-expended-activation", children: /* @__PURE__ */ jsx("div", { className: "container-fluid", children: /* @__PURE__ */ jsxs("div", { className: "top-expended-wrapper", children: [
    /* @__PURE__ */ jsxs("div", { className: "top-expended-inner rbt-header-sec align-items-center ", children: [
      /* @__PURE__ */ jsx("div", { className: "rbt-header-sec-col rbt-header-left d-none d-xl-block", children: /* @__PURE__ */ jsx("div", { className: "rbt-header-content", children: /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsxs("ul", { className: "rbt-information-list", children: [
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "#", children: [
          /* @__PURE__ */ jsx("i", { className: "feather-phone" }),
          config.site_phone
        ] }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "#", children: [
          /* @__PURE__ */ jsx("i", { className: "feather-mail" }),
          config.site_email
        ] }) })
      ] }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "rbt-header-sec-col rbt-header-center", children: /* @__PURE__ */ jsx("div", { className: "rbt-header-content justify-content-start justify-content-xl-center", children: /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsx("div", { className: "rbt-header-top-news", children: /* @__PURE__ */ jsx("div", { className: "inner", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsx("span", { className: "rbt-badge variation-02 bg-color-primary color-white radius-round", children: "Hot" }),
        /* @__PURE__ */ jsxs("span", { className: "news-text", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "/images/icons/hand-emojji.svg",
              alt: "Hand Emojji Images"
            }
          ),
          " ",
          "Intro price. Get",
          " ",
          config.site_name,
          " for Big Sale -95% off."
        ] })
      ] }) }) }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "rbt-header-sec-col rbt-header-right mt_md--10 mt_sm--10", children: /* @__PURE__ */ jsxs("div", { className: "rbt-header-content justify-content-start justify-content-lg-end", children: [
        /* @__PURE__ */ jsx("div", { className: "header-info d-none d-xl-block", children: /* @__PURE__ */ jsxs("ul", { className: "social-share-transparent", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.facebook, children: /* @__PURE__ */ jsx("i", { className: "fab fa-facebook-f" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.twitter, children: /* @__PURE__ */ jsx("i", { className: "fab fa-twitter" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.linkedin, children: /* @__PURE__ */ jsx("i", { className: "fab fa-linkedin-in" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.instagram, children: /* @__PURE__ */ jsx("i", { className: "fab fa-instagram" }) }) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "rbt-separator d-none d-xl-block" }),
        /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsx("ul", { className: "rbt-dropdown-menu switcher-language", children: /* @__PURE__ */ jsxs("li", { className: "has-child-menu", children: [
          /* @__PURE__ */ jsxs(Link, { href: "#", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                className: "left-image",
                src: `/images/icons/${locale}.png`,
                alt: "Language Images"
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "menu-item", children: locale.toUpperCase() }),
            /* @__PURE__ */ jsx("i", { className: "right-icon feather-chevron-down" })
          ] }),
          /* @__PURE__ */ jsx("ul", { className: "sub-menu", children: /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setLocale(
                locale == "id" ? "en" : "id"
              ),
              style: {
                background: "none",
                border: "none",
                outline: "none",
                cursor: "pointer"
              },
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    className: "left-image",
                    src: `/images/icons/${locale == "id" ? "en" : "id"}.png`,
                    width: "20",
                    height: 20,
                    alt: "Language Images"
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "menu-item", children: locale == "id" ? "En" : "Id" })
              ]
            }
          ) }) })
        ] }) }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsx("div", { className: "top-bar-expended d-block d-lg-none", children: /* @__PURE__ */ jsx("button", { className: "topbar-expend-button rbt-round-btn", children: /* @__PURE__ */ jsx("i", { className: "feather-plus" }) }) }) })
  ] }) }) }) });
}
function MobileCategory({ categories, show, setShow }) {
  const [activeCategory, setActiveCategory] = useState(0);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    "div",
    {
      className: `rbt-offcanvas-side-menu popup-mobile-menu ${show ? "active" : ""} rbt-category-sidemenu  `,
      children: /* @__PURE__ */ jsxs("div", { className: "inner-wrapper", children: [
        /* @__PURE__ */ jsxs("div", { className: "inner-top", children: [
          /* @__PURE__ */ jsx("div", { className: "inner-title", children: /* @__PURE__ */ jsx("h4", { className: "title", children: "Kategori Kursus" }) }),
          /* @__PURE__ */ jsx(
            "div",
            {
              onClick: () => {
                setShow(false);
              },
              className: "rbt-btn-close",
              children: /* @__PURE__ */ jsx("button", { className: "rbt-close-offcanvas rbt-round-btn", children: /* @__PURE__ */ jsx("i", { className: "feather-x" }) })
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("nav", { className: "side-nav w-100", children: [
          /* @__PURE__ */ jsx("ul", { className: "rbt-vertical-nav-list-wrapper vertical-nav-menu", children: categories.map((category, index2) => /* @__PURE__ */ jsxs("li", { className: "vertical-nav-item", children: [
            /* @__PURE__ */ jsx(
              "a",
              {
                onClick: () => {
                  setActiveCategory((prev) => {
                    return prev === category.id ? 0 : category.id;
                  });
                },
                className: `${activeCategory === category.id ? "active" : ""}`,
                href: "#",
                children: category.name
              }
            ),
            /* @__PURE__ */ jsx(
              "div",
              {
                className: `list     ${activeCategory === category.id ? "show" : ""} `,
                children: /* @__PURE__ */ jsx("div", { className: "vartical-nav-content-menu ", children: /* @__PURE__ */ jsx("ul", { className: "rbt-vertical-nav-list-wrapper   ", children: category.children.map(
                  (child, index22) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "#", children: child.name }) }, index22)
                ) }) })
              }
            )
          ] }, index2)) }),
          /* @__PURE__ */ jsx("div", { className: "read-more-btn", children: /* @__PURE__ */ jsx("div", { className: "rbt-btn-wrapper mt--20", children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "rbt-btn btn-border-gradient radius-round btn-sm hover-transform-none w-100 justify-content-center text-center",
              href: route("courses.search"),
              children: /* @__PURE__ */ jsx("span", { children: "Jelajahi Semua Kursus" })
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "rbt-offcanvas-footer" })
      ] })
    }
  ) });
}
function Nav() {
  return /* @__PURE__ */ jsx("nav", { className: "mainmenu-nav", children: /* @__PURE__ */ jsxs("ul", { className: "mainmenu", children: [
    /* @__PURE__ */ jsx("li", { className: "with-megamenu  position-static", children: /* @__PURE__ */ jsx("a", { target: "__blank", href: route("instructor.courses"), children: __("Instructor") }) }),
    /* @__PURE__ */ jsx("li", { className: "with-megamenu  position-static", children: /* @__PURE__ */ jsx(Link, { href: route("student.courses"), children: __("Pembelajaran Anda") }) })
  ] }) });
}
function MobileMenu({ showMobileMenu, setShowMobileMenu }) {
  const { config } = usePage().props;
  const popupMenuRef = useRef(null);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: popupMenuRef,
      className: `popup-mobile-menu  ${showMobileMenu ? "active" : ""}`,
      children: /* @__PURE__ */ jsxs("div", { className: "inner-wrapper ", children: [
        /* @__PURE__ */ jsxs("div", { className: "inner-top", children: [
          /* @__PURE__ */ jsxs("div", { className: "content", children: [
            /* @__PURE__ */ jsx(Logo, {}),
            /* @__PURE__ */ jsx("div", { className: "rbt-btn-close", children: /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setShowMobileMenu(false),
                className: "close-button rbt-round-btn",
                children: /* @__PURE__ */ jsx("i", { className: "feather-x" })
              }
            ) })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "description", children: config.site_description }),
          /* @__PURE__ */ jsxs("ul", { className: "navbar-top-left rbt-information-list justify-content-start", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "mailto:hello@example.com", children: [
              /* @__PURE__ */ jsx("i", { className: "feather-mail" }),
              config.site_email
            ] }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "#", children: [
              /* @__PURE__ */ jsx("i", { className: "feather-phone" }),
              config.site_phone
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Nav, {}),
        /* @__PURE__ */ jsxs("div", { className: "mobile-menu-bottom", children: [
          /* @__PURE__ */ jsx("div", { className: "rbt-btn-wrapper mb--20", children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "rbt-btn btn-border-gradient radius-round btn-sm hover-transform-none w-100 justify-content-center text-center",
              href: "#",
              children: /* @__PURE__ */ jsx("span", { children: "Enroll Now" })
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "social-share-wrapper", children: [
            /* @__PURE__ */ jsx("span", { className: "rbt-short-title d-block", children: "Find With Us" }),
            /* @__PURE__ */ jsxs("ul", { className: "social-icon social-default transparent-with-border justify-content-start mt--20", children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.facebook, children: /* @__PURE__ */ jsx("i", { className: "feather-facebook" }) }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.twitter, children: /* @__PURE__ */ jsx("i", { className: "feather-twitter" }) }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.instagram, children: /* @__PURE__ */ jsx("i", { className: "feather-instagram" }) }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.linkedin, children: /* @__PURE__ */ jsx("i", { className: "feather-linkedin" }) }) })
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function UserNavMenu({ user }) {
  return /* @__PURE__ */ jsx("div", { className: "rbt-user-menu-list-wrapper ", children: /* @__PURE__ */ jsxs("div", { className: "inner", children: [
    /* @__PURE__ */ jsxs("div", { className: "rbt-admin-profile", children: [
      /* @__PURE__ */ jsx("div", { className: "admin-thumbnail", children: /* @__PURE__ */ jsx("img", { src: user.image, alt: "User Images" }) }),
      /* @__PURE__ */ jsxs("div", { className: "admin-info", children: [
        /* @__PURE__ */ jsx("span", { className: "name", children: user.name }),
        /* @__PURE__ */ jsx(
          "a",
          {
            className: "rbt-btn-link color-primary",
            href: route("user.show", user.username),
            children: "View Profile"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("ul", { className: "user-list-wrapper", children: [
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, { href: route("student.courses"), children: [
        /* @__PURE__ */ jsx("i", { className: "feather-shopping-bag" }),
        /* @__PURE__ */ jsx("span", { children: __("Kelas Saya") })
      ] }) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, { href: route("student.wishlists"), children: [
        /* @__PURE__ */ jsx("i", { className: "feather-heart" }),
        /* @__PURE__ */ jsx("span", { children: __("Daftar Keinginan") })
      ] }) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, { href: route("student.order.histories"), children: [
        /* @__PURE__ */ jsx("i", { className: "feather-clock" }),
        /* @__PURE__ */ jsx("span", { children: __("Riwayat Transaksi") })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("hr", { className: "mt--10 mb--10" }),
    /* @__PURE__ */ jsx("hr", { className: "mt--10 mb--10" }),
    /* @__PURE__ */ jsxs("ul", { className: "user-list-wrapper", children: [
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, { href: route("user.settings"), children: [
        /* @__PURE__ */ jsx("i", { className: "feather-settings" }),
        /* @__PURE__ */ jsx("span", { children: __("Pengaturan") })
      ] }) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "", children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: "btn",
          as: "button",
          method: "post",
          href: route("logout"),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-log-out" }),
            /* @__PURE__ */ jsx("span", { children: "Logout" })
          ]
        }
      ) }) })
    ] })
  ] }) });
}
function SearchDropdown({ showDropdownSearch, setShowDropdownSearch }) {
  const { popularCoursesGlobal } = usePage().props;
  const [keyword, setKeyword] = useState("");
  const areasearch = useRef();
  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (areasearch.current && !areasearch.current.contains(e.target)) {
        setShowDropdownSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [areasearch]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: areasearch,
      className: `rbt-search-dropdown  ${showDropdownSearch ? "active" : ""} `,
      children: /* @__PURE__ */ jsxs("div", { className: "wrapper", children: [
        /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              setShowDropdownSearch(false);
              router.visit(
                route("courses.search", { kw: keyword })
              );
            },
            children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  value: keyword,
                  onChange: (e) => setKeyword(e.target.value),
                  type: "text",
                  placeholder: __(
                    "Apa yang ingin kamu pelajari?"
                  )
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "submit-btn", children: /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  className: "rbt-btn btn-gradient btn-md",
                  children: __("Cari")
                }
              ) })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "rbt-separator-mid", children: /* @__PURE__ */ jsx("hr", { className: "rbt-separator m-0" }) }),
        /* @__PURE__ */ jsxs("div", { className: "row g-4 pt--30 pb--60", children: [
          /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h5", { className: "rbt-title-style-2", children: __("Top kursus kami") }) }) }),
          popularCoursesGlobal.data.map((course) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "col-lg-3 col-md-4 col-sm-6 col-12",
              children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover", children: [
                /* @__PURE__ */ jsx("div", { className: "rbt-card-img", children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route("course.show", course.slug),
                    children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: course.thumbnail,
                        alt: course.name
                      }
                    )
                  }
                ) }),
                /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
                  /* @__PURE__ */ jsx("h5", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: route(
                        "course.show",
                        course.slug
                      ),
                      children: course.name
                    }
                  ) }),
                  /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
                    /* @__PURE__ */ jsx(RatingStar, { rating: course.rating }),
                    /* @__PURE__ */ jsxs("span", { className: "rating-count", children: [
                      " ",
                      "(",
                      course.summary.total_reviews,
                      " ",
                      "Reviews)"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "rbt-card-bottom", children: /* @__PURE__ */ jsxs("div", { className: "rbt-price", children: [
                    "Rp.",
                    " ",
                    /* @__PURE__ */ jsx("span", { className: "current-price", children: course.discount != null ? course.discount.price.toLocaleString() : course.price.toLocaleString() }),
                    /* @__PURE__ */ jsx("span", { className: "off-price", children: course.discount != null ? course.price.toLocaleString() : "" })
                  ] }) })
                ] })
              ] })
            },
            course.id
          ))
        ] })
      ] })
    }
  );
}
const Header$1 = ({ headerTop = true }) => {
  const { categoriesHeader } = usePage().props;
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileCategory, setShowMobileCategory] = useState(false);
  const [showDropdownSearch, setShowDropdownSearch] = useState(false);
  const { user } = usePage().props;
  useEffect(() => {
    setShowDropdownSearch(false);
  }, [route$1().current()]);
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("header", { className: "rbt-header rbt-header-10 ", children: [
      /* @__PURE__ */ jsx("div", { className: "rbt-sticky-placeholder" }),
      headerTop && /* @__PURE__ */ jsx(HeaderTop, {}),
      /* @__PURE__ */ jsx("div", { className: "rbt-header-wrapper header-space-betwween header-sticky", children: /* @__PURE__ */ jsx("div", { className: "container-fluid", children: /* @__PURE__ */ jsxs("div", { className: "mainbar-row rbt-navigation-center align-items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "header-left rbt-header-content", children: [
          /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsx(Logo, {}) }),
          /* @__PURE__ */ jsx("div", { className: "header-info", children: /* @__PURE__ */ jsxs("div", { className: "rbt-category-menu-wrapper", children: [
            /* @__PURE__ */ jsxs("div", { className: "rbt-category-btn rbt-side-offcanvas-activation", children: [
              /* @__PURE__ */ jsxs(
                "div",
                {
                  onClick: () => {
                    setShowMobileCategory(
                      !showMobileCategory
                    );
                  },
                  className: "rbt-offcanvas-trigger md-size icon",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "d-none d-xl-block", children: /* @__PURE__ */ jsx("i", { className: "feather-grid" }) }),
                    /* @__PURE__ */ jsx(
                      "i",
                      {
                        title: "Category",
                        className: "feather-grid d-block d-xl-none"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "category-text d-none d-xl-block", children: __("Topik") })
            ] }),
            /* @__PURE__ */ jsx(Categories$1, {})
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "rbt-main-navigation d-none d-xl-block", children: /* @__PURE__ */ jsx(Nav, {}) }),
        /* @__PURE__ */ jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ jsxs("ul", { className: "quick-access", children: [
            /* @__PURE__ */ jsxs("li", { className: "access-icon", children: [
              /* @__PURE__ */ jsx("div", { className: "rbt-search-field icon-search-for-desktop", children: /* @__PURE__ */ jsxs(
                "div",
                {
                  onClick: () => {
                    setShowDropdownSearch(
                      (prev) => !prev
                    );
                  },
                  className: "search-field",
                  children: [
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        autoFocus: true,
                        readOnly: true,
                        type: "text",
                        placeholder: "Search Course "
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        className: "rbt-round-btn serach-btn",
                        type: "submit",
                        children: /* @__PURE__ */ jsx("i", { className: "feather-search" })
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ jsx(
                Link,
                {
                  onClick: (e) => {
                    e.preventDefault();
                    setShowDropdownSearch(
                      (prev) => !prev
                    );
                  },
                  className: "search-trigger-active rbt-round-btn icon-search-for-mobile",
                  children: showDropdownSearch ? /* @__PURE__ */ jsx("i", { className: "feather-x" }) : /* @__PURE__ */ jsx("i", { className: "feather-search" })
                }
              )
            ] }),
            /* @__PURE__ */ jsx("li", { className: "access-icon", children: /* @__PURE__ */ jsx(
              Link,
              {
                href: route$1("student.wishlists"),
                className: "search-trigger-active rbt-round-btn",
                children: /* @__PURE__ */ jsx("i", { className: "feather-heart" })
              }
            ) }),
            /* @__PURE__ */ jsxs("li", { className: "access-icon rbt-user-wrapper d-block d-xl-none", children: [
              /* @__PURE__ */ jsx(
                Link,
                {
                  className: "rbt-round-btn",
                  href: user ? "#" : route$1("login"),
                  children: /* @__PURE__ */ jsx("i", { className: "feather-user" })
                }
              ),
              user && /* @__PURE__ */ jsx(
                "div",
                {
                  id: "mobilemenu",
                  className: "rbt-user-menu-list-wrapper active",
                  children: /* @__PURE__ */ jsx(UserNavMenu, { user })
                }
              )
            ] }),
            user ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("li", { className: "account-access rbt-user-wrapper d-none d-xl-block", children: [
              /* @__PURE__ */ jsxs(Link, { href: "#", children: [
                /* @__PURE__ */ jsx("i", { className: "feather-user" }),
                user.username
              ] }),
              /* @__PURE__ */ jsx(UserNavMenu, { user })
            ] }) }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("li", { className: "account-access rbt-user-wrapper d-none d-xl-block", children: /* @__PURE__ */ jsxs(Link, { href: route$1("login"), children: [
              /* @__PURE__ */ jsx("i", { className: "feather-log-in" }),
              " ",
              __("Sign In")
            ] }) }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "rbt-btn-wrapper d-none d-xl-block", children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "a rbt-btn rbt-marquee-btn marquee-auto btn-border-gradient radius-round btn-sm hover-transform-none",
              href: route$1("courses.search"),
              children: /* @__PURE__ */ jsx("span", { "data-text": "Enroll Now", children: "Enroll Now" })
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: "mobile-menu-bar d-block d-xl-none", children: /* @__PURE__ */ jsx("div", { className: "hamberger", children: /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setShowMobileMenu(
                !showMobileMenu
              ),
              className: "hamberger-button rbt-round-btn",
              children: /* @__PURE__ */ jsx("i", { className: "feather-menu" })
            }
          ) }) }),
          /* @__PURE__ */ jsx(
            SearchDropdown,
            {
              showDropdownSearch,
              setShowDropdownSearch
            }
          )
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsx(
        MobileCategory,
        {
          show: showMobileCategory,
          setShow: setShowMobileCategory,
          categories: categoriesHeader
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      MobileMenu,
      {
        showMobileMenu,
        setShowMobileMenu
      }
    )
  ] });
};
function Footer() {
  const { config, pages, user } = usePage().props;
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("footer", { className: "rbt-footer footer-style-1 bg-color-white overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "footer-top", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 col-sm-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "footer-widget", children: [
        /* @__PURE__ */ jsx(Logo, {}),
        /* @__PURE__ */ jsx("p", { className: "description mt--20", children: config.site_description }),
        /* @__PURE__ */ jsxs("ul", { className: "social-icon social-default justify-content-start", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.facebook, children: /* @__PURE__ */ jsx("i", { className: "feather-facebook" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.twitter, children: /* @__PURE__ */ jsx("i", { className: "feather-twitter" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.instagram, children: /* @__PURE__ */ jsx("i", { className: "feather-instagram" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: config.linkedin, children: /* @__PURE__ */ jsx("i", { className: "feather-linkedin" }) }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "contact-btn mt--30", children: /* @__PURE__ */ jsx(
          Link,
          {
            className: "rbt-btn hover-icon-reverse btn-border-gradient radius-round",
            href: route("contact_us"),
            children: /* @__PURE__ */ jsxs("div", { className: "icon-reverse-wrapper", children: [
              /* @__PURE__ */ jsx("span", { className: "btn-text", children: "Contact With Us" }),
              /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) }),
              /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
            ] })
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-md-6 col-sm-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "footer-widget", children: [
        /* @__PURE__ */ jsx("h5", { className: "ft-title", children: "Useful Links" }),
        /* @__PURE__ */ jsx("ul", { className: "ft-link", children: pages.map((p) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          Link,
          {
            href: route("page", p.slug),
            children: p.title
          }
        ) }, p.id)) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-2 col-md-6 col-sm-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "footer-widget", children: [
        /* @__PURE__ */ jsx("h5", { className: "ft-title", children: "Our Company" }),
        /* @__PURE__ */ jsxs("ul", { className: "ft-link", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: route("contact_us"), children: __("Kontak Kami") }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              href: route(
                "instructor.courses"
              ),
              children: __("Buat Kursus")
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              href: route(
                "instructor.dashboard"
              ),
              children: "Instructor"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: route("courses.search"), children: "Cari Kursus" }) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 col-sm-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "footer-widget", children: [
        /* @__PURE__ */ jsx("h5", { className: "ft-title", children: __("Kontak") }),
        /* @__PURE__ */ jsxs("ul", { className: "ft-link", children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: "Phone:" }),
            " ",
            /* @__PURE__ */ jsx("a", { href: "#", children: config.site_phone })
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("span", { children: "E-mail:" }),
            " ",
            /* @__PURE__ */ jsx("a", { href: "mailto:hr@example.com", children: config.site_email })
          ] }),
          /* @__PURE__ */ jsx("li", { children: config.site_address })
        ] })
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "rbt-separator-mid", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("hr", { className: "rbt-separator m-0" }) }) }),
    /* @__PURE__ */ jsx("div", { className: "copyright-area copyright-style-1 ptb--20", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "row align-items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-12", children: /* @__PURE__ */ jsxs("p", { className: "rbt-link-hover text-center text-lg-start", children: [
        "Copyright © 2023",
        " ",
        /* @__PURE__ */ jsx("a", { href: "https://m-pedia.co.id", children: "M Pedia" }),
        " ",
        "All Rights Reserved"
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-12", children: /* @__PURE__ */ jsxs("ul", { className: "copyright-link rbt-link-hover justify-content-center justify-content-lg-end mt_sm--10 mt_md--10", children: [
        pages.map((p) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: route("page", p.slug), children: p.title }) }, p.id)),
        !user && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: route("login"), children: "Login & Register" }) })
      ] }) })
    ] }) }) })
  ] }) });
}
function App({ footer = true, children, headerTop = true }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Header$1, { headerTop }),
    children,
    /* @__PURE__ */ jsx("div", { className: "rbt-separator-mid", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("hr", { className: "rbt-separator m-0" }) }) }),
    footer && /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function Auth({ children, title }) {
  return /* @__PURE__ */ jsx("div", { className: "rbt-elements-area bg-color-white rbt-section-gap", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row gy-5 row--30", children: /* @__PURE__ */ jsx("div", { className: "col-lg-6 mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "rbt-contact-form contact-form-style-1 max-width-auto", children: [
    /* @__PURE__ */ jsx("h3", { className: "title", children: title }),
    children
  ] }) }) }) }) });
}
function ForgotPassword$1() {
  usePage().props;
  const { data, setData, post, processing, errors } = useForm({
    email: ""
  });
  const handleChanged = (e) => {
    setData(
      e.target.name,
      e.target.type === "checkbox" ? e.target.checked : e.target.value
    );
  };
  const submitForm = (e) => {
    e.preventDefault();
    post(route("password.email"), {
      preserveState: true,
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Auth, { title: "Login", children: /* @__PURE__ */ jsx("form", { onSubmit: submitForm, className: "", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
        /* @__PURE__ */ jsx(
          "label",
          {
            htmlFor: "inputEmailAddress",
            className: "form-label",
            children: __("Alamat Email")
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "email",
              onChange: handleChanged,
              value: data.email,
              name: "email",
              className: `form-control radius-30 ps-5 ${errors.email ? "is-invalid" : ""} `,
              id: "inputEmailAddress",
              placeholder: "Email Address"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "invalid-feedbac text-sm text-danger ", children: errors.email ? errors.email : "" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
        "button",
        {
          disabled: processing,
          type: "submit",
          className: "btn btn-md btn-primary radius-30",
          children: processing ? /* @__PURE__ */ jsx(
            "span",
            {
              className: "spinner-border spinner-border-sm",
              role: "status",
              "aria-hidden": "true"
            }
          ) : /* @__PURE__ */ jsxs(Fragment, { children: [
            " ",
            __("Reset Password")
          ] })
        }
      ) }) })
    ] }) }) })
  ] });
}
ForgotPassword$1.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, headerTop: false });
const __vite_glob_0_26 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ForgotPassword$1
}, Symbol.toStringTag, { value: "Module" }));
function Login() {
  usePage().props;
  const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
    rememberme: false
  });
  const handleChanged = (e) => {
    setData(
      e.target.name,
      e.target.type === "checkbox" ? e.target.checked : e.target.value
    );
  };
  const submitForm = (e) => {
    e.preventDefault();
    post(route("authenticate"), {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {
        setData({ ...data, password: "" });
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Auth, { title: "Login", children: /* @__PURE__ */ jsxs("form", { onSubmit: submitForm, className: "", children: [
      /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
        "a",
        {
          className: "btn btn-white btn-md radius-30",
          href: route("google.login"),
          children: /* @__PURE__ */ jsxs("span", { className: "d-flex justify-content-center align-items-center", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-google me-2" }),
            /* @__PURE__ */ jsx("span", { children: __("Login / Register dengan Google") })
          ] })
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "login-separater text-center mb-4", children: [
        " ",
        /* @__PURE__ */ jsx("span", { children: "OR SIGN IN WITH EMAIL" }),
        /* @__PURE__ */ jsx("hr", {})
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputEmailAddress",
              className: "form-label",
              children: __("Alamat Email")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "email",
                onChange: handleChanged,
                value: data.email,
                name: "email",
                className: `form-control radius-30 ps-5 ${errors.email ? "is-invalid" : ""} `,
                id: "inputEmailAddress",
                placeholder: "Email Address"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "invalid-feedbac text-sm text-danger ", children: errors.email ? errors.email : "" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputChoosePassword",
              className: "form-label",
              children: __("Masukan Password")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-lock-fill" }) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "password",
                onChange: handleChanged,
                value: data.password,
                name: "password",
                className: "form-control radius-30 ps-5",
                id: "inputChoosePassword",
                placeholder: "Enter Password"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsxs("div", { className: "form-check form-switch", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "form-check-input",
              type: "checkbox",
              id: "flexSwitchCheckChecked",
              defaultChecked: true
            }
          ),
          /* @__PURE__ */ jsx(
            "label",
            {
              className: "form-check-label",
              htmlFor: "flexSwitchCheckChecked",
              children: "Remember Me"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "col-6 text-end", children: [
          " ",
          /* @__PURE__ */ jsx(
            "a",
            {
              href: route("password.request"),
              className: "text-dark",
              children: "Forgot Password ?"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            type: "submit",
            className: "btn btn-md btn-primary radius-30",
            children: processing ? /* @__PURE__ */ jsx(
              "span",
              {
                className: "spinner-border spinner-border-sm",
                role: "status",
                "aria-hidden": "true"
              }
            ) : /* @__PURE__ */ jsxs(Fragment, { children: [
              " ",
              __("Login")
            ] })
          }
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs("p", { className: "mb-0", children: [
          __("Belum punya akun?"),
          " ",
          /* @__PURE__ */ jsx(Link, { href: route("register"), children: __("Daftar Sekarang") })
        ] }) })
      ] })
    ] }) })
  ] });
}
Login.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, headerTop: false });
const __vite_glob_0_27 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Login
}, Symbol.toStringTag, { value: "Module" }));
function Register() {
  usePage().props;
  const { data, setData, post, processing, errors } = useForm({
    username: "",
    email: "",
    password: "",
    password_confirmation: ""
  });
  const handleChanged = (e) => {
    setData(
      e.target.name,
      e.target.type === "checkbox" ? e.target.checked : e.target.value
    );
  };
  const submitForm = (e) => {
    e.preventDefault();
    post(route("register"), {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {
        setData({ ...data, password: "" });
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Auth, { title: "Login", children: /* @__PURE__ */ jsxs("form", { onSubmit: submitForm, className: "", children: [
      /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
        "a",
        {
          className: "btn btn-white btn-md radius-30",
          href: route("google.login"),
          children: /* @__PURE__ */ jsxs("span", { className: "d-flex justify-content-center align-items-center", children: [
            /* @__PURE__ */ jsx("i", { className: "bi bi-google me-2" }),
            /* @__PURE__ */ jsx("span", { children: __("Login / Register dengan Google") })
          ] })
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "login-separater text-center mb-4", children: [
        " ",
        /* @__PURE__ */ jsx("span", { children: __("Atau Register") }),
        /* @__PURE__ */ jsx("hr", {})
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputEmailAddress",
              className: "form-label",
              children: __("Alamat Email")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "email",
                onChange: handleChanged,
                value: data.email,
                name: "email",
                className: `form-control radius-30 ps-5 ${errors.email ? "is-invalid" : ""} `,
                id: "inputEmailAddress",
                placeholder: __("Masukan Email")
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-danger", children: errors.email && /* @__PURE__ */ jsx("span", { children: errors.email }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputEmailAddress",
              className: "form-label",
              children: __("Username")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx(
              "i",
              {
                className: "fa fa-user",
                "aria-hidden": "true"
              }
            ) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                onChange: handleChanged,
                value: data.username,
                name: "username",
                className: `form-control radius-30 ps-5 ${errors.username ? "is-invalid" : ""} `,
                placeholder: __("Username")
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-danger", children: errors.username && /* @__PURE__ */ jsx("span", { children: errors.username }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputChoosePassword",
              className: "form-label",
              children: __("Masukan Password")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-lock-fill" }) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "password",
                onChange: handleChanged,
                value: data.password,
                name: "password",
                className: `form-control radius-30 ps-5 ${errors.password ? "is-invalid" : ""}`,
                placeholder: __("Masukan Password")
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-danger", children: errors.password && /* @__PURE__ */ jsx("span", { children: errors.password }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "inputChoosePassword",
              className: "form-label",
              children: __("Konfirmasi Password")
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
            /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-lock-fill" }) }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "password",
                onChange: handleChanged,
                value: data.password_confirmation,
                name: "password_confirmation",
                className: `form-control radius-30 ps-5 ${errors.password_confirmation ? "is-invalid" : ""}`,
                placeholder: __("Konfirmasi Password")
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-danger", children: errors.password_confirmation && /* @__PURE__ */ jsx("span", { children: errors.password_confirmation }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            type: "submit",
            className: "btn btn-md btn-primary radius-30",
            children: processing ? /* @__PURE__ */ jsx(
              "span",
              {
                className: "spinner-border spinner-border-sm",
                role: "status",
                "aria-hidden": "true"
              }
            ) : /* @__PURE__ */ jsxs(Fragment, { children: [
              " ",
              __("Daftar")
            ] })
          }
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsxs("p", { className: "mb-0", children: [
          __("Sudah punya akun?"),
          " ",
          /* @__PURE__ */ jsx("a", { href: route("login"), children: __("Login") })
        ] }) })
      ] })
    ] }) })
  ] });
}
Register.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, headerTop: false });
const __vite_glob_0_28 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Register
}, Symbol.toStringTag, { value: "Module" }));
function ForgotPassword({ token, email }) {
  usePage().props;
  const { data, setData, post, processing, errors } = useForm({
    email,
    token,
    password: "",
    password_confirmation: ""
  });
  const handleChanged = (e) => {
    setData(
      e.target.name,
      e.target.type === "checkbox" ? e.target.checked : e.target.value
    );
  };
  const submitForm = (e) => {
    e.preventDefault();
    post(route("password.update", token), {
      preserveState: true,
      preserveScroll: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx(Auth, { title: "Login", children: /* @__PURE__ */ jsx("form", { onSubmit: submitForm, className: "", children: /* @__PURE__ */ jsxs("div", { className: "row g-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
        /* @__PURE__ */ jsx(
          "label",
          {
            htmlFor: "inputEmailAddress",
            className: "form-label",
            children: __("Password Baru")
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "email",
              onChange: handleChanged,
              value: data.email,
              readOnly: true,
              name: "password",
              className: `form-control radius-30 ps-5 ${errors.email ? "is-invalid" : ""} `,
              id: "inputEmailAddress",
              placeholder: "Email Address"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
        /* @__PURE__ */ jsx(
          "label",
          {
            htmlFor: "inputEmailAddress",
            className: "form-label",
            children: __("Password Baru")
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "password",
              onChange: handleChanged,
              value: data.password,
              name: "password",
              className: `form-control radius-30 ps-5 ${errors.password ? "is-invalid" : ""} `,
              id: "inputEmailAddress",
              placeholder: __("Password Baru")
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "invalid-feedbac text-sm text-danger ", children: errors.password ? errors.password : "" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
        /* @__PURE__ */ jsx(
          "label",
          {
            htmlFor: "inputEmailAddress",
            className: "form-label",
            children: __("Konfirmasi Password Baru")
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ms-auto position-relative", children: [
          /* @__PURE__ */ jsx("div", { className: "position-absolute top-50 translate-middle-y search-icon px-3", children: /* @__PURE__ */ jsx("i", { className: "bi bi-envelope-fill" }) }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "password",
              onChange: handleChanged,
              value: data.password_confirmation,
              name: "password_confirmation",
              className: `form-control radius-30 ps-5 ${errors.password_confirmation ? "is-invalid" : ""} `,
              id: "inputEmailAddress",
              placeholder: __("Konfirmasi Password Baru")
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "invalid-feedbac text-sm text-danger ", children: errors.password_confirmation ? errors.password_confirmation : "" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "d-grid", children: /* @__PURE__ */ jsx(
        "button",
        {
          disabled: processing,
          type: "submit",
          className: "btn btn-md btn-primary radius-30",
          children: processing ? /* @__PURE__ */ jsx(
            "span",
            {
              className: "spinner-border spinner-border-sm",
              role: "status",
              "aria-hidden": "true"
            }
          ) : /* @__PURE__ */ jsxs(Fragment, { children: [
            " ",
            __("Reset Password")
          ] })
        }
      ) }) })
    ] }) }) })
  ] });
}
ForgotPassword.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, headerTop: false });
const __vite_glob_0_29 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ForgotPassword
}, Symbol.toStringTag, { value: "Module" }));
function ContactUs() {
  const { config } = usePage().props;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: __("Kontak Kami") }),
    /* @__PURE__ */ jsx("div", { className: "rbt-conatct-area bg-gradient-11 rbt-section-gap", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "section-title text-center mb--60", children: [
        /* @__PURE__ */ jsx("span", { className: "subtitle bg-secondary-opacity", children: __("Kontak Kami") }),
        /* @__PURE__ */ jsx("h2", { className: "title", children: __("Kami senang untuk membantu Anda") })
      ] }) }) }),
      /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "col-lg-4 col-md-6 col-sm-6 col-12 sal-animate",
            "data-sal": "slide-up",
            "data-sal-delay": 150,
            "data-sal-duration": 800,
            children: /* @__PURE__ */ jsxs("div", { className: "rbt-address", children: [
              /* @__PURE__ */ jsx("div", { className: "icon", children: /* @__PURE__ */ jsx("i", { className: "feather-headphones" }) }),
              /* @__PURE__ */ jsxs("div", { className: "inner", children: [
                /* @__PURE__ */ jsx("h4", { className: "title", children: "Contact Phone Number" }),
                /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { href: "#", children: config.site_phone }) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "col-lg-4 col-md-6 col-sm-6 col-12 sal-animate",
            "data-sal": "slide-up",
            "data-sal-delay": 200,
            "data-sal-duration": 800,
            children: /* @__PURE__ */ jsxs("div", { className: "rbt-address", children: [
              /* @__PURE__ */ jsx("div", { className: "icon", children: /* @__PURE__ */ jsx("i", { className: "feather-mail" }) }),
              /* @__PURE__ */ jsxs("div", { className: "inner", children: [
                /* @__PURE__ */ jsx("h4", { className: "title", children: "Our Email Address" }),
                /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { href: `mailto:${config.site_email}`, children: config.site_email }) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "col-lg-4 col-md-6 col-sm-6 col-12 sal-animate",
            "data-sal": "slide-up",
            "data-sal-delay": 250,
            "data-sal-duration": 800,
            children: /* @__PURE__ */ jsxs("div", { className: "rbt-address", children: [
              /* @__PURE__ */ jsx("div", { className: "icon", children: /* @__PURE__ */ jsx("i", { className: "feather-map-pin" }) }),
              /* @__PURE__ */ jsxs("div", { className: "inner", children: [
                /* @__PURE__ */ jsx("h4", { className: "title", children: "Our Location" }),
                /* @__PURE__ */ jsx("p", { children: config.site_address })
              ] })
            ] })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "rbt-contact-address", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx("div", { className: "col-lg-6", children: /* @__PURE__ */ jsx("div", { className: "thumbnail", children: /* @__PURE__ */ jsx(
        "img",
        {
          className: "w-100 radius-6",
          src: "https://buildwithangga.com/themes/front/images/ill_contactus.svg",
          alt: "Contact Images"
        }
      ) }) }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-6", children: /* @__PURE__ */ jsxs("div", { className: "rbt-contact-form contact-form-style-1 max-width-auto", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: /* @__PURE__ */ jsx("span", { className: "subtitle bg-primary-opacity", children: "EDUCATION FOR EVERYONE" }) }),
        /* @__PURE__ */ jsx("h3", { className: "title", children: "Get a Free Course You Can Contact With Me" }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            id: "contact-form",
            method: "POST",
            action: "mail.php",
            className: "rainbow-dynamic-form max-width-auto",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "contact-name",
                    id: "contact-name",
                    type: "text"
                  }
                ),
                /* @__PURE__ */ jsx("label", { children: "Name" }),
                /* @__PURE__ */ jsx("span", { className: "focus-border" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "contact-phone",
                    type: "email"
                  }
                ),
                /* @__PURE__ */ jsx("label", { children: "Email" }),
                /* @__PURE__ */ jsx("span", { className: "focus-border" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "text",
                    id: "subject",
                    name: "subject"
                  }
                ),
                /* @__PURE__ */ jsx("label", { children: "Your Subject" }),
                /* @__PURE__ */ jsx("span", { className: "focus-border" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    name: "contact-message",
                    id: "contact-message",
                    defaultValue: ""
                  }
                ),
                /* @__PURE__ */ jsx("label", { children: "Message" }),
                /* @__PURE__ */ jsx("span", { className: "focus-border" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "form-submit-group", children: /* @__PURE__ */ jsx(
                "button",
                {
                  name: "submit",
                  type: "submit",
                  id: "submit",
                  className: "rbt-btn btn-md btn-gradient hover-icon-reverse w-100",
                  children: /* @__PURE__ */ jsxs("span", { className: "icon-reverse-wrapper", children: [
                    /* @__PURE__ */ jsx("span", { className: "btn-text", children: "GET IT NOW" }),
                    /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) }),
                    /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
                  ] })
                }
              ) })
            ]
          }
        )
      ] }) })
    ] }) }) })
  ] });
}
ContactUs.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_30 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ContactUs
}, Symbol.toStringTag, { value: "Module" }));
function useLoading({ data = [] }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (data.length > 0) {
      setLoading(false);
    } else {
      setTimeout(
        () => {
          setLoading(false);
        },
        500
      );
    }
  }, [data]);
  return loading;
}
function Breadcrumb({ data, instructor, label }) {
  const loading = useLoading(data);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { className: "rbt-breadcrumb-default rbt-breadcrumb-style-3", children: [
    loading ? /* @__PURE__ */ jsx(
      Skeleton,
      {
        style: {
          position: "absolute",
          top: 0,
          margin: "10px"
        },
        count: 1,
        height: 600
      }
    ) : /* @__PURE__ */ jsx("div", { className: "breadcrumb-inner", children: /* @__PURE__ */ jsx(
      "img",
      {
        src: "/images/bg/bg-image-10.jpg",
        alt: "Education Images"
      }
    ) }),
    /* @__PURE__ */ jsx("div", { className: "container", children: loading ? /* @__PURE__ */ jsx(Fragment, {}) : /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-8", children: /* @__PURE__ */ jsxs("div", { className: "content text-start", children: [
      /* @__PURE__ */ jsxs("ul", { className: "page-list", children: [
        /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item", children: /* @__PURE__ */ jsx("a", { href: "index.html", children: "Kursus" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("div", { className: "icon-right", children: /* @__PURE__ */ jsx("i", { className: "feather-chevron-right" }) }) }),
        /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item active", children: data.category })
      ] }),
      /* @__PURE__ */ jsx("h2", { className: "title", children: data.name }),
      /* @__PURE__ */ jsx("p", { className: "description", children: data.about }),
      /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center mb--20 flex-wrap rbt-course-details-feature", children: [
        label != null && /* @__PURE__ */ jsx("div", { className: "feature-sin best-seller-badge", children: /* @__PURE__ */ jsxs("span", { className: "rbt-badge-2", children: [
          /* @__PURE__ */ jsx("span", { className: "image", children: /* @__PURE__ */ jsx(
            "i",
            {
              className: `${label.icon} text-danger`
            }
          ) }),
          " ",
          label.text
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "feature-sin rating", children: /* @__PURE__ */ jsxs("div", { className: "d-flex gap-2", children: [
          data.rating,
          /* @__PURE__ */ jsx(
            RatingStar,
            {
              rating: data.rating
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "feature-sin total-rating", children: /* @__PURE__ */ jsxs("a", { className: "rbt-badge-4", href: "#", children: [
          "( ",
          data.summary.total_reviews,
          " ",
          "Reviews )"
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "feature-sin total-student", children: /* @__PURE__ */ jsxs("span", { children: [
          data.summary.total_students,
          " ",
          "students"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "rbt-author-meta mb--20", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-avater", children: /* @__PURE__ */ jsx("a", { href: "#", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: instructor.image,
            alt: "Sophia Jaymes"
          }
        ) }) }),
        /* @__PURE__ */ jsxs("div", { className: "rbt-author-info", children: [
          "Oleh",
          " ",
          /* @__PURE__ */ jsx("a", { href: "profile.html", children: instructor.name }),
          " ",
          "Di ",
          /* @__PURE__ */ jsx("a", { href: "#", children: data.category })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("i", { className: "feather-calendar" }),
          "Last updated ",
          data.updated_at
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("i", { className: "feather-globe" }),
          data.language
        ] }),
        data.certificate ? /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("i", { className: "feather-award" }),
          "Certified Course"
        ] }) : "",
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(
            "i",
            {
              className: `${data.level == "beginner" ? "feather-activity" : data.level == "intermediate" ? "feather-activity" : "feather-activity"}`
            }
          ),
          data.level
        ] })
      ] }),
      /* @__PURE__ */ jsx("ul", { className: "d-flex gap-4 mt-2 ", children: data.subcategories.map(
        (subcategory, index2) => /* @__PURE__ */ jsx(
          "li",
          {
            className: "rbt-badge-5 text-sm",
            children: subcategory
          },
          index2
        )
      ) })
    ] }) }) }) })
  ] }) });
}
const __vite_glob_0_31 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Breadcrumb
}, Symbol.toStringTag, { value: "Module" }));
function FilterSection({ title, children }) {
  return /* @__PURE__ */ jsx("div", { className: "rbt-single-widget rbt-widget-prices", children: /* @__PURE__ */ jsxs("div", { className: "inner", children: [
    /* @__PURE__ */ jsx("h4", { className: "rbt-widget-title", children: title }),
    children
  ] }) });
}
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
    setSelectedLevels((selectedLevels2) => newlevels);
    setSaveFilters((saveFilters2) => ({
      ...saveFilters2,
      levels: newlevels
    }));
  };
  useEffect(() => {
    if (saveFilters.levels == null) {
      setSelectedLevels(null);
    }
  }, [saveFilters.levels]);
  return /* @__PURE__ */ jsx(FilterSection, { title: "Levels", children: /* @__PURE__ */ jsx("ul", { className: "rbt-sidebar-list-wrapper lavels-list-check", children: /* @__PURE__ */ jsx(Fragment, { children: Object.keys(levels).map((level, index2) => /* @__PURE__ */ jsxs(
    "li",
    {
      className: `rbt-check-group ${levels[level] == 0 ? "noactive" : ""}`,
      children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            id: `level-${level}`,
            value: level,
            onChange: handleLevels,
            disabled: levels[level] == 0,
            checked: selectedLevels == level,
            type: "checkbox",
            name: "lavels-list-1"
          }
        ),
        /* @__PURE__ */ jsxs("label", { htmlFor: `level-${level}`, children: [
          level,
          /* @__PURE__ */ jsx("span", { className: "rbt-lable count", children: levels[level] })
        ] })
      ]
    },
    index2
  )) }) }) });
}
function FilterByPrices({ prices, setSaveFilters, loading, saveFilters }) {
  const [selectedPrices, setSelectedPrices] = useState(saveFilters.prices || null);
  const handlePrices = (e) => {
    let newprices = selectedPrices;
    if (e.target.checked) {
      newprices = e.target.value;
    } else {
      newprices = null;
    }
    setSelectedPrices((selectedPrices2) => newprices);
    setSaveFilters((saveFilters2) => ({
      ...saveFilters2,
      prices: newprices
    }));
  };
  useEffect(() => {
    if (saveFilters.prices == null) {
      setSelectedPrices(null);
    }
  }, [saveFilters.prices]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(FilterSection, { title: __("Harga"), children: /* @__PURE__ */ jsx("ul", { className: "rbt-sidebar-list-wrapper prices-list-check", children: /* @__PURE__ */ jsx(Fragment, { children: Object.keys(prices).map((price, index2) => /* @__PURE__ */ jsxs("li", { className: `rbt-check-group ${prices[price] == 0 ? "noactive" : ""}`, children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        id: price,
        type: "checkbox",
        value: price,
        disabled: prices[price] == 0,
        onChange: handlePrices,
        checked: selectedPrices == price,
        name: "prices"
      }
    ),
    /* @__PURE__ */ jsxs("label", { htmlFor: price, children: [
      price,
      " ",
      /* @__PURE__ */ jsx("span", { className: "rbt-lable count", children: prices[price] })
    ] })
  ] }, index2)) }) }) }) });
}
function Rating({ rating, loading, setSaveFilters, saveFilters }) {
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
        rating: newSelectedRating
      };
    });
  };
  useEffect(() => {
    if (saveFilters.rating == null) {
      setSelectedRating(null);
    }
  }, [saveFilters.rating]);
  return /* @__PURE__ */ jsx(FilterSection, { title: "Rating", children: /* @__PURE__ */ jsx("ul", { className: "rbt-sidebar-list-wrapper rating-list-check", children: loading ? /* @__PURE__ */ jsx(Fragment, {}) : /* @__PURE__ */ jsx(Fragment, { children: Object.keys(rating).map((item, index2) => /* @__PURE__ */ jsxs("li", { className: `rbt-check-group ${rating[item] == 0 ? "noactive" : ""}`, children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        id: `cat-radio-${item}`,
        type: "radio",
        name: "rating",
        value: item,
        disabled: rating[item] == 0,
        onChange: handleSelectRating,
        checked: selectedRating == item
      }
    ),
    /* @__PURE__ */ jsxs("label", { htmlFor: `cat-radio-${item}`, children: [
      /* @__PURE__ */ jsx(RatingStar, { rating: item }),
      "ke atas",
      /* @__PURE__ */ jsx("span", { className: "rbt-lable count", children: rating[item] })
    ] })
  ] }, index2)) }) }) });
}
function FilterCourse({
  rute,
  subcategories = void 0,
  setSaveFilters,
  saveFilters,
  rating,
  loading,
  prices,
  levels
}) {
  const [kw, setKw] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [subcategorie, setSubcategorie] = useState(subcategories == void 0 ? [] : subcategories);
  const [checkedSubCategories, setCheckedSubCategories] = useState(
    saveFilters.subcategorie ? saveFilters.subcategorie.split(",") : []
  );
  const handleCheckSubcategories = (e) => {
    let newCheckedSubCategories = [...checkedSubCategories];
    if (e.target.checked) {
      newCheckedSubCategories.push(e.target.value);
    } else {
      newCheckedSubCategories = newCheckedSubCategories.filter(
        (item) => item != e.target.value
      );
    }
    setCheckedSubCategories((prev) => newCheckedSubCategories);
    setSaveFilters((prev) => {
      return {
        ...prev,
        subcategorie: newCheckedSubCategories.join(","),
        page: null
      };
    });
  };
  const onSearchClick = (e) => {
    e.preventDefault();
    setSaveFilters((prev) => {
      return {
        ...prev,
        kw,
        page: null
      };
    });
  };
  const [showToggleMobile, setShowToggleMobile] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        onClick: () => {
          setShowToggleMobile(!showToggleMobile);
        },
        className: "toggle-mobile",
        children: [
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("i", { className: "feather-filter" }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("p", { children: "Toggle Menu" }) }),
          /* @__PURE__ */ jsx("div", { children: showToggleMobile ? (
            //    arrow up
            /* @__PURE__ */ jsx("i", { className: "feather-chevron-up" })
          ) : (
            //    arrow down
            /* @__PURE__ */ jsx("i", { className: "feather-chevron-down" })
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      "aside",
      {
        className: `rbt-sidebar-widget-wrapper sidebar-desktop ${showToggleMobile ? "show" : ""}`,
        children: [
          loading && /* @__PURE__ */ jsx(AbsoluteLoad, {}),
          /* @__PURE__ */ jsxs("div", { className: "rbt-single-widget rbt-widget-search ", children: [
            /* @__PURE__ */ jsx("div", { className: "inner", children: /* @__PURE__ */ jsxs(
              "form",
              {
                onSubmit: onSearchClick,
                className: "rbt-search-style-1",
                children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      onChange: (e) => {
                        setKw(e.target.value);
                      },
                      type: "text",
                      setValue: saveFilters.kw,
                      placeholder: "Search Courses"
                    }
                  ),
                  /* @__PURE__ */ jsx("button", { className: "search-btn", children: /* @__PURE__ */ jsx("i", { className: "feather-search" }) })
                ]
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "my-4 filter-option", children: /* @__PURE__ */ jsx(
              Link,
              {
                onClick: () => {
                  setSaveFilters((prev) => {
                    return {
                      ...prev,
                      kw: null,
                      page: null,
                      subcategorie: null,
                      levels: null,
                      prices: null,
                      rating: null
                    };
                  });
                  setCheckedSubCategories([]);
                },
                style: {
                  textDecoration: "none",
                  color: "#001",
                  fontWeight: "bold",
                  fontSize: "12px",
                  marginLeft: "2px",
                  marginTop: "5px"
                },
                children: "Reset Filter"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mobile-section-filter ", children: [
            subcategories != void 0 && /* @__PURE__ */ jsxs(
              "div",
              {
                className: `rbt-single-widget rbt-widget-categories ${subcategorie.length > 5 && !showAll ? "has-show-more" : ""}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "inner", children: [
                    /* @__PURE__ */ jsx("h4", { className: "rbt-widget-title", children: "Subkategori" }),
                    /* @__PURE__ */ jsx(
                      "ul",
                      {
                        className: `rbt-sidebar-list-wrapper categories-list-check ${subcategorie.length > 5 && !showAll ? "has-show-more-inner-content" : ""}`,
                        children: subcategories.map((category, i) => /* @__PURE__ */ jsxs("li", { className: "rbt-check-group", children: [
                          /* @__PURE__ */ jsx(
                            "input",
                            {
                              id: category.id,
                              disabled: category.courses_count == 0 ? true : false,
                              type: "checkbox",
                              checked: checkedSubCategories.includes(
                                category.id.toString()
                              ),
                              onChange: handleCheckSubcategories,
                              value: category.id,
                              name: category.name
                            }
                          ),
                          /* @__PURE__ */ jsxs("label", { htmlFor: category.id, children: [
                            category.name,
                            " ",
                            /* @__PURE__ */ jsx("span", { className: "rbt-lable count", children: category.courses_count })
                          ] })
                        ] }, i))
                      }
                    )
                  ] }),
                  subcategorie.length > 5 && /* @__PURE__ */ jsx(
                    "div",
                    {
                      onClick: () => {
                        setShowAll(!showAll);
                      },
                      className: `rbt-show-more-btn ${showAll ? "active" : ""} `,
                      children: showAll ? "Show Less" : "Show More"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Rating,
              {
                rating,
                saveFilters,
                setSaveFilters
              }
            ),
            /* @__PURE__ */ jsx(
              FilterByPrices,
              {
                prices,
                saveFilters,
                setSaveFilters,
                loading
              }
            ),
            /* @__PURE__ */ jsx(
              FilterByLevels,
              {
                levels,
                saveFilters,
                setSaveFilters,
                loading
              }
            )
          ] })
        ]
      }
    )
  ] });
}
var buildExports = {};
var build = {
  get exports() {
    return buildExports;
  },
  set exports(v) {
    buildExports = v;
  }
};
(() => {
  var e = { 296: (e2, t2, r2) => {
    var o2 = /^\s+|\s+$/g, n = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, c = /^0o[0-7]+$/i, s2 = parseInt, u = "object" == typeof r2.g && r2.g && r2.g.Object === Object && r2.g, l = "object" == typeof self && self && self.Object === Object && self, a = u || l || Function("return this")(), f = Object.prototype.toString, p = Math.max, y = Math.min, d = function() {
      return a.Date.now();
    };
    function b(e3) {
      var t3 = typeof e3;
      return !!e3 && ("object" == t3 || "function" == t3);
    }
    function h(e3) {
      if ("number" == typeof e3)
        return e3;
      if (function(e4) {
        return "symbol" == typeof e4 || function(e5) {
          return !!e5 && "object" == typeof e5;
        }(e4) && "[object Symbol]" == f.call(e4);
      }(e3))
        return NaN;
      if (b(e3)) {
        var t3 = "function" == typeof e3.valueOf ? e3.valueOf() : e3;
        e3 = b(t3) ? t3 + "" : t3;
      }
      if ("string" != typeof e3)
        return 0 === e3 ? e3 : +e3;
      e3 = e3.replace(o2, "");
      var r3 = i.test(e3);
      return r3 || c.test(e3) ? s2(e3.slice(2), r3 ? 2 : 8) : n.test(e3) ? NaN : +e3;
    }
    e2.exports = function(e3, t3, r3) {
      var o3, n2, i2, c2, s3, u2, l2 = 0, a2 = false, f2 = false, v = true;
      if ("function" != typeof e3)
        throw new TypeError("Expected a function");
      function m(t4) {
        var r4 = o3, i3 = n2;
        return o3 = n2 = void 0, l2 = t4, c2 = e3.apply(i3, r4);
      }
      function O(e4) {
        return l2 = e4, s3 = setTimeout(g, t3), a2 ? m(e4) : c2;
      }
      function w(e4) {
        var r4 = e4 - u2;
        return void 0 === u2 || r4 >= t3 || r4 < 0 || f2 && e4 - l2 >= i2;
      }
      function g() {
        var e4 = d();
        if (w(e4))
          return P(e4);
        s3 = setTimeout(g, function(e5) {
          var r4 = t3 - (e5 - u2);
          return f2 ? y(r4, i2 - (e5 - l2)) : r4;
        }(e4));
      }
      function P(e4) {
        return s3 = void 0, v && o3 ? m(e4) : (o3 = n2 = void 0, c2);
      }
      function j() {
        var e4 = d(), r4 = w(e4);
        if (o3 = arguments, n2 = this, u2 = e4, r4) {
          if (void 0 === s3)
            return O(u2);
          if (f2)
            return s3 = setTimeout(g, t3), m(u2);
        }
        return void 0 === s3 && (s3 = setTimeout(g, t3)), c2;
      }
      return t3 = h(t3) || 0, b(r3) && (a2 = !!r3.leading, i2 = (f2 = "maxWait" in r3) ? p(h(r3.maxWait) || 0, t3) : i2, v = "trailing" in r3 ? !!r3.trailing : v), j.cancel = function() {
        void 0 !== s3 && clearTimeout(s3), l2 = 0, o3 = u2 = n2 = s3 = void 0;
      }, j.flush = function() {
        return void 0 === s3 ? c2 : P(d());
      }, j;
    };
  }, 96: (e2, t2, r2) => {
    var o2 = "Expected a function", n = /^\s+|\s+$/g, i = /^[-+]0x[0-9a-f]+$/i, c = /^0b[01]+$/i, s2 = /^0o[0-7]+$/i, u = parseInt, l = "object" == typeof r2.g && r2.g && r2.g.Object === Object && r2.g, a = "object" == typeof self && self && self.Object === Object && self, f = l || a || Function("return this")(), p = Object.prototype.toString, y = Math.max, d = Math.min, b = function() {
      return f.Date.now();
    };
    function h(e3) {
      var t3 = typeof e3;
      return !!e3 && ("object" == t3 || "function" == t3);
    }
    function v(e3) {
      if ("number" == typeof e3)
        return e3;
      if (function(e4) {
        return "symbol" == typeof e4 || function(e5) {
          return !!e5 && "object" == typeof e5;
        }(e4) && "[object Symbol]" == p.call(e4);
      }(e3))
        return NaN;
      if (h(e3)) {
        var t3 = "function" == typeof e3.valueOf ? e3.valueOf() : e3;
        e3 = h(t3) ? t3 + "" : t3;
      }
      if ("string" != typeof e3)
        return 0 === e3 ? e3 : +e3;
      e3 = e3.replace(n, "");
      var r3 = c.test(e3);
      return r3 || s2.test(e3) ? u(e3.slice(2), r3 ? 2 : 8) : i.test(e3) ? NaN : +e3;
    }
    e2.exports = function(e3, t3, r3) {
      var n2 = true, i2 = true;
      if ("function" != typeof e3)
        throw new TypeError(o2);
      return h(r3) && (n2 = "leading" in r3 ? !!r3.leading : n2, i2 = "trailing" in r3 ? !!r3.trailing : i2), function(e4, t4, r4) {
        var n3, i3, c2, s3, u2, l2, a2 = 0, f2 = false, p2 = false, m = true;
        if ("function" != typeof e4)
          throw new TypeError(o2);
        function O(t5) {
          var r5 = n3, o3 = i3;
          return n3 = i3 = void 0, a2 = t5, s3 = e4.apply(o3, r5);
        }
        function w(e5) {
          return a2 = e5, u2 = setTimeout(P, t4), f2 ? O(e5) : s3;
        }
        function g(e5) {
          var r5 = e5 - l2;
          return void 0 === l2 || r5 >= t4 || r5 < 0 || p2 && e5 - a2 >= c2;
        }
        function P() {
          var e5 = b();
          if (g(e5))
            return j(e5);
          u2 = setTimeout(P, function(e6) {
            var r5 = t4 - (e6 - l2);
            return p2 ? d(r5, c2 - (e6 - a2)) : r5;
          }(e5));
        }
        function j(e5) {
          return u2 = void 0, m && n3 ? O(e5) : (n3 = i3 = void 0, s3);
        }
        function T() {
          var e5 = b(), r5 = g(e5);
          if (n3 = arguments, i3 = this, l2 = e5, r5) {
            if (void 0 === u2)
              return w(l2);
            if (p2)
              return u2 = setTimeout(P, t4), O(l2);
          }
          return void 0 === u2 && (u2 = setTimeout(P, t4)), s3;
        }
        return t4 = v(t4) || 0, h(r4) && (f2 = !!r4.leading, c2 = (p2 = "maxWait" in r4) ? y(v(r4.maxWait) || 0, t4) : c2, m = "trailing" in r4 ? !!r4.trailing : m), T.cancel = function() {
          void 0 !== u2 && clearTimeout(u2), a2 = 0, n3 = l2 = i3 = u2 = void 0;
        }, T.flush = function() {
          return void 0 === u2 ? s3 : j(b());
        }, T;
      }(e3, t3, { leading: n2, maxWait: t3, trailing: i2 });
    };
  }, 703: (e2, t2, r2) => {
    var o2 = r2(414);
    function n() {
    }
    function i() {
    }
    i.resetWarningCache = n, e2.exports = function() {
      function e3(e4, t4, r4, n2, i2, c) {
        if (c !== o2) {
          var s2 = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw s2.name = "Invariant Violation", s2;
        }
      }
      function t3() {
        return e3;
      }
      e3.isRequired = e3;
      var r3 = { array: e3, bool: e3, func: e3, number: e3, object: e3, string: e3, symbol: e3, any: e3, arrayOf: t3, element: e3, elementType: e3, instanceOf: t3, node: e3, objectOf: t3, oneOf: t3, oneOfType: t3, shape: t3, exact: t3, checkPropTypes: i, resetWarningCache: n };
      return r3.PropTypes = r3, r3;
    };
  }, 697: (e2, t2, r2) => {
    e2.exports = r2(703)();
  }, 414: (e2) => {
    e2.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  } }, t = {};
  function r(o2) {
    var n = t[o2];
    if (void 0 !== n)
      return n.exports;
    var i = t[o2] = { exports: {} };
    return e[o2](i, i.exports, r), i.exports;
  }
  r.n = (e2) => {
    var t2 = e2 && e2.__esModule ? () => e2.default : () => e2;
    return r.d(t2, { a: t2 }), t2;
  }, r.d = (e2, t2) => {
    for (var o2 in t2)
      r.o(t2, o2) && !r.o(e2, o2) && Object.defineProperty(e2, o2, { enumerable: true, get: t2[o2] });
  }, r.g = function() {
    if ("object" == typeof globalThis)
      return globalThis;
    try {
      return this || new Function("return this")();
    } catch (e2) {
      if ("object" == typeof window)
        return window;
    }
  }(), r.o = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2), r.r = (e2) => {
    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
  };
  var o = {};
  (() => {
    r.r(o), r.d(o, { LazyLoadComponent: () => J, LazyLoadImage: () => ue, trackWindowScroll: () => C });
    const e2 = React;
    var t2 = r.n(e2), n = r(697);
    const i = require$$1;
    var c = r.n(i);
    function s2() {
      return "undefined" != typeof window && "IntersectionObserver" in window && "isIntersecting" in window.IntersectionObserverEntry.prototype;
    }
    function u(e3) {
      return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      })(e3);
    }
    function l(e3, t3) {
      var r2 = Object.keys(e3);
      if (Object.getOwnPropertySymbols) {
        var o2 = Object.getOwnPropertySymbols(e3);
        t3 && (o2 = o2.filter(function(t4) {
          return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
        })), r2.push.apply(r2, o2);
      }
      return r2;
    }
    function a(e3, t3, r2) {
      return t3 in e3 ? Object.defineProperty(e3, t3, { value: r2, enumerable: true, configurable: true, writable: true }) : e3[t3] = r2, e3;
    }
    function f(e3, t3) {
      for (var r2 = 0; r2 < t3.length; r2++) {
        var o2 = t3[r2];
        o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
      }
    }
    function p(e3, t3) {
      return (p = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    function y(e3, t3) {
      if (t3 && ("object" === u(t3) || "function" == typeof t3))
        return t3;
      if (void 0 !== t3)
        throw new TypeError("Derived constructors may only return object or undefined");
      return function(e4) {
        if (void 0 === e4)
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e4;
      }(e3);
    }
    function d(e3) {
      return (d = Object.setPrototypeOf ? Object.getPrototypeOf : function(e4) {
        return e4.__proto__ || Object.getPrototypeOf(e4);
      })(e3);
    }
    var b = function(e3) {
      e3.forEach(function(e4) {
        e4.isIntersecting && e4.target.onVisible();
      });
    }, h = {}, v = function(e3) {
      !function(e4, t3) {
        if ("function" != typeof t3 && null !== t3)
          throw new TypeError("Super expression must either be null or a function");
        e4.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e4, writable: true, configurable: true } }), t3 && p(e4, t3);
      }(v2, e3);
      var r2, o2, n2, i2, u2 = (n2 = v2, i2 = function() {
        if ("undefined" == typeof Reflect || !Reflect.construct)
          return false;
        if (Reflect.construct.sham)
          return false;
        if ("function" == typeof Proxy)
          return true;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          })), true;
        } catch (e4) {
          return false;
        }
      }(), function() {
        var e4, t3 = d(n2);
        if (i2) {
          var r3 = d(this).constructor;
          e4 = Reflect.construct(t3, arguments, r3);
        } else
          e4 = t3.apply(this, arguments);
        return y(this, e4);
      });
      function v2(e4) {
        var t3;
        if (function(e5, t4) {
          if (!(e5 instanceof t4))
            throw new TypeError("Cannot call a class as a function");
        }(this, v2), (t3 = u2.call(this, e4)).supportsObserver = !e4.scrollPosition && e4.useIntersectionObserver && s2(), t3.supportsObserver) {
          var r3 = e4.threshold;
          t3.observer = function(e5) {
            return h[e5] = h[e5] || new IntersectionObserver(b, { rootMargin: e5 + "px" }), h[e5];
          }(r3);
        }
        return t3;
      }
      return r2 = v2, (o2 = [{ key: "componentDidMount", value: function() {
        this.placeholder && this.observer && (this.placeholder.onVisible = this.props.onVisible, this.observer.observe(this.placeholder)), this.supportsObserver || this.updateVisibility();
      } }, { key: "componentWillUnmount", value: function() {
        this.observer && this.placeholder && this.observer.unobserve(this.placeholder);
      } }, { key: "componentDidUpdate", value: function() {
        this.supportsObserver || this.updateVisibility();
      } }, { key: "getPlaceholderBoundingBox", value: function() {
        var e4 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props.scrollPosition, t3 = this.placeholder.getBoundingClientRect(), r3 = c().findDOMNode(this.placeholder).style, o3 = { left: parseInt(r3.getPropertyValue("margin-left"), 10) || 0, top: parseInt(r3.getPropertyValue("margin-top"), 10) || 0 };
        return { bottom: e4.y + t3.bottom + o3.top, left: e4.x + t3.left + o3.left, right: e4.x + t3.right + o3.left, top: e4.y + t3.top + o3.top };
      } }, { key: "isPlaceholderInViewport", value: function() {
        if ("undefined" == typeof window || !this.placeholder)
          return false;
        var e4 = this.props, t3 = e4.scrollPosition, r3 = e4.threshold, o3 = this.getPlaceholderBoundingBox(t3), n3 = t3.y + window.innerHeight, i3 = t3.x, c2 = t3.x + window.innerWidth, s3 = t3.y;
        return Boolean(s3 - r3 <= o3.bottom && n3 + r3 >= o3.top && i3 - r3 <= o3.right && c2 + r3 >= o3.left);
      } }, { key: "updateVisibility", value: function() {
        this.isPlaceholderInViewport() && this.props.onVisible();
      } }, { key: "render", value: function() {
        var e4 = this, r3 = this.props, o3 = r3.className, n3 = r3.height, i3 = r3.placeholder, c2 = r3.style, s3 = r3.width;
        if (i3 && "function" != typeof i3.type)
          return t2().cloneElement(i3, { ref: function(t3) {
            return e4.placeholder = t3;
          } });
        var u3 = function(e5) {
          for (var t3 = 1; t3 < arguments.length; t3++) {
            var r4 = null != arguments[t3] ? arguments[t3] : {};
            t3 % 2 ? l(Object(r4), true).forEach(function(t4) {
              a(e5, t4, r4[t4]);
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e5, Object.getOwnPropertyDescriptors(r4)) : l(Object(r4)).forEach(function(t4) {
              Object.defineProperty(e5, t4, Object.getOwnPropertyDescriptor(r4, t4));
            });
          }
          return e5;
        }({ display: "inline-block" }, c2);
        return void 0 !== s3 && (u3.width = s3), void 0 !== n3 && (u3.height = n3), t2().createElement("span", { className: o3, ref: function(t3) {
          return e4.placeholder = t3;
        }, style: u3 }, i3);
      } }]) && f(r2.prototype, o2), v2;
    }(t2().Component);
    v.propTypes = { onVisible: n.PropTypes.func.isRequired, className: n.PropTypes.string, height: n.PropTypes.oneOfType([n.PropTypes.number, n.PropTypes.string]), placeholder: n.PropTypes.element, threshold: n.PropTypes.number, useIntersectionObserver: n.PropTypes.bool, scrollPosition: n.PropTypes.shape({ x: n.PropTypes.number.isRequired, y: n.PropTypes.number.isRequired }), width: n.PropTypes.oneOfType([n.PropTypes.number, n.PropTypes.string]) }, v.defaultProps = { className: "", placeholder: null, threshold: 100, useIntersectionObserver: true };
    const m = v;
    var O = r(296), w = r.n(O), g = r(96), P = r.n(g), j = function(e3) {
      var t3 = getComputedStyle(e3, null);
      return t3.getPropertyValue("overflow") + t3.getPropertyValue("overflow-y") + t3.getPropertyValue("overflow-x");
    };
    const T = function(e3) {
      if (!(e3 instanceof HTMLElement))
        return window;
      for (var t3 = e3; t3 && t3 instanceof HTMLElement; ) {
        if (/(scroll|auto)/.test(j(t3)))
          return t3;
        t3 = t3.parentNode;
      }
      return window;
    };
    function S(e3) {
      return (S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      })(e3);
    }
    var E = ["delayMethod", "delayTime"];
    function _() {
      return (_ = Object.assign || function(e3) {
        for (var t3 = 1; t3 < arguments.length; t3++) {
          var r2 = arguments[t3];
          for (var o2 in r2)
            Object.prototype.hasOwnProperty.call(r2, o2) && (e3[o2] = r2[o2]);
        }
        return e3;
      }).apply(this, arguments);
    }
    function I(e3, t3) {
      for (var r2 = 0; r2 < t3.length; r2++) {
        var o2 = t3[r2];
        o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
      }
    }
    function L(e3, t3) {
      return (L = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    function x(e3, t3) {
      if (t3 && ("object" === S(t3) || "function" == typeof t3))
        return t3;
      if (void 0 !== t3)
        throw new TypeError("Derived constructors may only return object or undefined");
      return R(e3);
    }
    function R(e3) {
      if (void 0 === e3)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e3;
    }
    function k(e3) {
      return (k = Object.setPrototypeOf ? Object.getPrototypeOf : function(e4) {
        return e4.__proto__ || Object.getPrototypeOf(e4);
      })(e3);
    }
    var D = function() {
      return "undefined" == typeof window ? 0 : window.scrollX || window.pageXOffset;
    }, N = function() {
      return "undefined" == typeof window ? 0 : window.scrollY || window.pageYOffset;
    };
    const C = function(e3) {
      var r2 = function(r3) {
        !function(e4, t3) {
          if ("function" != typeof t3 && null !== t3)
            throw new TypeError("Super expression must either be null or a function");
          e4.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e4, writable: true, configurable: true } }), t3 && L(e4, t3);
        }(a2, r3);
        var o2, n2, i2, u2, l2 = (i2 = a2, u2 = function() {
          if ("undefined" == typeof Reflect || !Reflect.construct)
            return false;
          if (Reflect.construct.sham)
            return false;
          if ("function" == typeof Proxy)
            return true;
          try {
            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
            })), true;
          } catch (e4) {
            return false;
          }
        }(), function() {
          var e4, t3 = k(i2);
          if (u2) {
            var r4 = k(this).constructor;
            e4 = Reflect.construct(t3, arguments, r4);
          } else
            e4 = t3.apply(this, arguments);
          return x(this, e4);
        });
        function a2(e4) {
          var r4;
          if (function(e5, t3) {
            if (!(e5 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, a2), (r4 = l2.call(this, e4)).useIntersectionObserver = e4.useIntersectionObserver && s2(), r4.useIntersectionObserver)
            return x(r4);
          var o3 = r4.onChangeScroll.bind(R(r4));
          return "debounce" === e4.delayMethod ? r4.delayedScroll = w()(o3, e4.delayTime) : "throttle" === e4.delayMethod && (r4.delayedScroll = P()(o3, e4.delayTime)), r4.state = { scrollPosition: { x: D(), y: N() } }, r4.baseComponentRef = t2().createRef(), r4;
        }
        return o2 = a2, (n2 = [{ key: "componentDidMount", value: function() {
          this.addListeners();
        } }, { key: "componentWillUnmount", value: function() {
          this.removeListeners();
        } }, { key: "componentDidUpdate", value: function() {
          "undefined" == typeof window || this.useIntersectionObserver || T(c().findDOMNode(this.baseComponentRef.current)) !== this.scrollElement && (this.removeListeners(), this.addListeners());
        } }, { key: "addListeners", value: function() {
          "undefined" == typeof window || this.useIntersectionObserver || (this.scrollElement = T(c().findDOMNode(this.baseComponentRef.current)), this.scrollElement.addEventListener("scroll", this.delayedScroll, { passive: true }), window.addEventListener("resize", this.delayedScroll, { passive: true }), this.scrollElement !== window && window.addEventListener("scroll", this.delayedScroll, { passive: true }));
        } }, { key: "removeListeners", value: function() {
          "undefined" == typeof window || this.useIntersectionObserver || (this.scrollElement.removeEventListener("scroll", this.delayedScroll), window.removeEventListener("resize", this.delayedScroll), this.scrollElement !== window && window.removeEventListener("scroll", this.delayedScroll));
        } }, { key: "onChangeScroll", value: function() {
          this.useIntersectionObserver || this.setState({ scrollPosition: { x: D(), y: N() } });
        } }, { key: "render", value: function() {
          var r4 = this.props, o3 = (r4.delayMethod, r4.delayTime, function(e4, t3) {
            if (null == e4)
              return {};
            var r5, o4, n4 = function(e5, t4) {
              if (null == e5)
                return {};
              var r6, o5, n5 = {}, i4 = Object.keys(e5);
              for (o5 = 0; o5 < i4.length; o5++)
                r6 = i4[o5], t4.indexOf(r6) >= 0 || (n5[r6] = e5[r6]);
              return n5;
            }(e4, t3);
            if (Object.getOwnPropertySymbols) {
              var i3 = Object.getOwnPropertySymbols(e4);
              for (o4 = 0; o4 < i3.length; o4++)
                r5 = i3[o4], t3.indexOf(r5) >= 0 || Object.prototype.propertyIsEnumerable.call(e4, r5) && (n4[r5] = e4[r5]);
            }
            return n4;
          }(r4, E)), n3 = this.useIntersectionObserver ? null : this.state.scrollPosition;
          return t2().createElement(e3, _({ forwardRef: this.baseComponentRef, scrollPosition: n3 }, o3));
        } }]) && I(o2.prototype, n2), a2;
      }(t2().Component);
      return r2.propTypes = { delayMethod: n.PropTypes.oneOf(["debounce", "throttle"]), delayTime: n.PropTypes.number, useIntersectionObserver: n.PropTypes.bool }, r2.defaultProps = { delayMethod: "throttle", delayTime: 300, useIntersectionObserver: true }, r2;
    };
    function M(e3) {
      return (M = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      })(e3);
    }
    function B(e3, t3) {
      for (var r2 = 0; r2 < t3.length; r2++) {
        var o2 = t3[r2];
        o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
      }
    }
    function V(e3, t3) {
      return (V = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    function W(e3, t3) {
      if (t3 && ("object" === M(t3) || "function" == typeof t3))
        return t3;
      if (void 0 !== t3)
        throw new TypeError("Derived constructors may only return object or undefined");
      return function(e4) {
        if (void 0 === e4)
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e4;
      }(e3);
    }
    function z(e3) {
      return (z = Object.setPrototypeOf ? Object.getPrototypeOf : function(e4) {
        return e4.__proto__ || Object.getPrototypeOf(e4);
      })(e3);
    }
    var $ = function(e3) {
      !function(e4, t3) {
        if ("function" != typeof t3 && null !== t3)
          throw new TypeError("Super expression must either be null or a function");
        e4.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e4, writable: true, configurable: true } }), t3 && V(e4, t3);
      }(s3, e3);
      var r2, o2, n2, i2, c2 = (n2 = s3, i2 = function() {
        if ("undefined" == typeof Reflect || !Reflect.construct)
          return false;
        if (Reflect.construct.sham)
          return false;
        if ("function" == typeof Proxy)
          return true;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          })), true;
        } catch (e4) {
          return false;
        }
      }(), function() {
        var e4, t3 = z(n2);
        if (i2) {
          var r3 = z(this).constructor;
          e4 = Reflect.construct(t3, arguments, r3);
        } else
          e4 = t3.apply(this, arguments);
        return W(this, e4);
      });
      function s3(e4) {
        return function(e5, t3) {
          if (!(e5 instanceof t3))
            throw new TypeError("Cannot call a class as a function");
        }(this, s3), c2.call(this, e4);
      }
      return r2 = s3, (o2 = [{ key: "render", value: function() {
        return t2().createElement(m, this.props);
      } }]) && B(r2.prototype, o2), s3;
    }(t2().Component);
    const U = C($);
    function q(e3) {
      return (q = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      })(e3);
    }
    function F(e3, t3) {
      for (var r2 = 0; r2 < t3.length; r2++) {
        var o2 = t3[r2];
        o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
      }
    }
    function H(e3, t3) {
      return (H = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    function Y(e3, t3) {
      if (t3 && ("object" === q(t3) || "function" == typeof t3))
        return t3;
      if (void 0 !== t3)
        throw new TypeError("Derived constructors may only return object or undefined");
      return X(e3);
    }
    function X(e3) {
      if (void 0 === e3)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e3;
    }
    function A(e3) {
      return (A = Object.setPrototypeOf ? Object.getPrototypeOf : function(e4) {
        return e4.__proto__ || Object.getPrototypeOf(e4);
      })(e3);
    }
    var G = function(e3) {
      !function(e4, t3) {
        if ("function" != typeof t3 && null !== t3)
          throw new TypeError("Super expression must either be null or a function");
        e4.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e4, writable: true, configurable: true } }), t3 && H(e4, t3);
      }(u2, e3);
      var r2, o2, n2, i2, c2 = (n2 = u2, i2 = function() {
        if ("undefined" == typeof Reflect || !Reflect.construct)
          return false;
        if (Reflect.construct.sham)
          return false;
        if ("function" == typeof Proxy)
          return true;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          })), true;
        } catch (e4) {
          return false;
        }
      }(), function() {
        var e4, t3 = A(n2);
        if (i2) {
          var r3 = A(this).constructor;
          e4 = Reflect.construct(t3, arguments, r3);
        } else
          e4 = t3.apply(this, arguments);
        return Y(this, e4);
      });
      function u2(e4) {
        var t3;
        !function(e5, t4) {
          if (!(e5 instanceof t4))
            throw new TypeError("Cannot call a class as a function");
        }(this, u2), t3 = c2.call(this, e4);
        var r3 = e4.afterLoad, o3 = e4.beforeLoad, n3 = e4.scrollPosition, i3 = e4.visibleByDefault;
        return t3.state = { visible: i3 }, i3 && (o3(), r3()), t3.onVisible = t3.onVisible.bind(X(t3)), t3.isScrollTracked = Boolean(n3 && Number.isFinite(n3.x) && n3.x >= 0 && Number.isFinite(n3.y) && n3.y >= 0), t3;
      }
      return r2 = u2, (o2 = [{ key: "componentDidUpdate", value: function(e4, t3) {
        t3.visible !== this.state.visible && this.props.afterLoad();
      } }, { key: "onVisible", value: function() {
        this.props.beforeLoad(), this.setState({ visible: true });
      } }, { key: "render", value: function() {
        if (this.state.visible)
          return this.props.children;
        var e4 = this.props, r3 = e4.className, o3 = e4.delayMethod, n3 = e4.delayTime, i3 = e4.height, c3 = e4.placeholder, u3 = e4.scrollPosition, l2 = e4.style, a2 = e4.threshold, f2 = e4.useIntersectionObserver, p2 = e4.width;
        return this.isScrollTracked || f2 && s2() ? t2().createElement(m, { className: r3, height: i3, onVisible: this.onVisible, placeholder: c3, scrollPosition: u3, style: l2, threshold: a2, useIntersectionObserver: f2, width: p2 }) : t2().createElement(U, { className: r3, delayMethod: o3, delayTime: n3, height: i3, onVisible: this.onVisible, placeholder: c3, style: l2, threshold: a2, width: p2 });
      } }]) && F(r2.prototype, o2), u2;
    }(t2().Component);
    G.propTypes = { afterLoad: n.PropTypes.func, beforeLoad: n.PropTypes.func, useIntersectionObserver: n.PropTypes.bool, visibleByDefault: n.PropTypes.bool }, G.defaultProps = { afterLoad: function() {
      return {};
    }, beforeLoad: function() {
      return {};
    }, useIntersectionObserver: true, visibleByDefault: false };
    const J = G;
    function K(e3) {
      return (K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
        return typeof e4;
      } : function(e4) {
        return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
      })(e3);
    }
    var Q = ["afterLoad", "beforeLoad", "delayMethod", "delayTime", "effect", "placeholder", "placeholderSrc", "scrollPosition", "threshold", "useIntersectionObserver", "visibleByDefault", "wrapperClassName", "wrapperProps"];
    function Z(e3, t3) {
      var r2 = Object.keys(e3);
      if (Object.getOwnPropertySymbols) {
        var o2 = Object.getOwnPropertySymbols(e3);
        t3 && (o2 = o2.filter(function(t4) {
          return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
        })), r2.push.apply(r2, o2);
      }
      return r2;
    }
    function ee(e3) {
      for (var t3 = 1; t3 < arguments.length; t3++) {
        var r2 = null != arguments[t3] ? arguments[t3] : {};
        t3 % 2 ? Z(Object(r2), true).forEach(function(t4) {
          te(e3, t4, r2[t4]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(r2)) : Z(Object(r2)).forEach(function(t4) {
          Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(r2, t4));
        });
      }
      return e3;
    }
    function te(e3, t3, r2) {
      return t3 in e3 ? Object.defineProperty(e3, t3, { value: r2, enumerable: true, configurable: true, writable: true }) : e3[t3] = r2, e3;
    }
    function re() {
      return (re = Object.assign || function(e3) {
        for (var t3 = 1; t3 < arguments.length; t3++) {
          var r2 = arguments[t3];
          for (var o2 in r2)
            Object.prototype.hasOwnProperty.call(r2, o2) && (e3[o2] = r2[o2]);
        }
        return e3;
      }).apply(this, arguments);
    }
    function oe(e3, t3) {
      for (var r2 = 0; r2 < t3.length; r2++) {
        var o2 = t3[r2];
        o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
      }
    }
    function ne(e3, t3) {
      return (ne = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    function ie(e3, t3) {
      if (t3 && ("object" === K(t3) || "function" == typeof t3))
        return t3;
      if (void 0 !== t3)
        throw new TypeError("Derived constructors may only return object or undefined");
      return function(e4) {
        if (void 0 === e4)
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return e4;
      }(e3);
    }
    function ce(e3) {
      return (ce = Object.setPrototypeOf ? Object.getPrototypeOf : function(e4) {
        return e4.__proto__ || Object.getPrototypeOf(e4);
      })(e3);
    }
    var se = function(e3) {
      !function(e4, t3) {
        if ("function" != typeof t3 && null !== t3)
          throw new TypeError("Super expression must either be null or a function");
        e4.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e4, writable: true, configurable: true } }), t3 && ne(e4, t3);
      }(s3, e3);
      var r2, o2, n2, i2, c2 = (n2 = s3, i2 = function() {
        if ("undefined" == typeof Reflect || !Reflect.construct)
          return false;
        if (Reflect.construct.sham)
          return false;
        if ("function" == typeof Proxy)
          return true;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          })), true;
        } catch (e4) {
          return false;
        }
      }(), function() {
        var e4, t3 = ce(n2);
        if (i2) {
          var r3 = ce(this).constructor;
          e4 = Reflect.construct(t3, arguments, r3);
        } else
          e4 = t3.apply(this, arguments);
        return ie(this, e4);
      });
      function s3(e4) {
        var t3;
        return function(e5, t4) {
          if (!(e5 instanceof t4))
            throw new TypeError("Cannot call a class as a function");
        }(this, s3), (t3 = c2.call(this, e4)).state = { loaded: false }, t3;
      }
      return r2 = s3, (o2 = [{ key: "onImageLoad", value: function() {
        var e4 = this;
        return this.state.loaded ? null : function() {
          e4.props.afterLoad(), e4.setState({ loaded: true });
        };
      } }, { key: "getImg", value: function() {
        var e4 = this.props, r3 = (e4.afterLoad, e4.beforeLoad, e4.delayMethod, e4.delayTime, e4.effect, e4.placeholder, e4.placeholderSrc, e4.scrollPosition, e4.threshold, e4.useIntersectionObserver, e4.visibleByDefault, e4.wrapperClassName, e4.wrapperProps, function(e5, t3) {
          if (null == e5)
            return {};
          var r4, o3, n3 = function(e6, t4) {
            if (null == e6)
              return {};
            var r5, o4, n4 = {}, i4 = Object.keys(e6);
            for (o4 = 0; o4 < i4.length; o4++)
              r5 = i4[o4], t4.indexOf(r5) >= 0 || (n4[r5] = e6[r5]);
            return n4;
          }(e5, t3);
          if (Object.getOwnPropertySymbols) {
            var i3 = Object.getOwnPropertySymbols(e5);
            for (o3 = 0; o3 < i3.length; o3++)
              r4 = i3[o3], t3.indexOf(r4) >= 0 || Object.prototype.propertyIsEnumerable.call(e5, r4) && (n3[r4] = e5[r4]);
          }
          return n3;
        }(e4, Q));
        return t2().createElement("img", re({ onLoad: this.onImageLoad() }, r3));
      } }, { key: "getLazyLoadImage", value: function() {
        var e4 = this.props, r3 = e4.beforeLoad, o3 = e4.className, n3 = e4.delayMethod, i3 = e4.delayTime, c3 = e4.height, s4 = e4.placeholder, u2 = e4.scrollPosition, l2 = e4.style, a2 = e4.threshold, f2 = e4.useIntersectionObserver, p2 = e4.visibleByDefault, y2 = e4.width;
        return t2().createElement(J, { beforeLoad: r3, className: o3, delayMethod: n3, delayTime: i3, height: c3, placeholder: s4, scrollPosition: u2, style: l2, threshold: a2, useIntersectionObserver: f2, visibleByDefault: p2, width: y2 }, this.getImg());
      } }, { key: "getWrappedLazyLoadImage", value: function(e4) {
        var r3 = this.props, o3 = r3.effect, n3 = r3.height, i3 = r3.placeholderSrc, c3 = r3.width, s4 = r3.wrapperClassName, u2 = r3.wrapperProps, l2 = this.state.loaded, a2 = l2 ? " lazy-load-image-loaded" : "", f2 = l2 || !i3 ? {} : { backgroundImage: "url(".concat(i3, ")"), backgroundSize: "100% 100%" };
        return t2().createElement("span", re({ className: s4 + " lazy-load-image-background " + o3 + a2, style: ee(ee({}, f2), {}, { color: "transparent", display: "inline-block", height: n3, width: c3 }) }, u2), e4);
      } }, { key: "render", value: function() {
        var e4 = this.props, t3 = e4.effect, r3 = e4.placeholderSrc, o3 = e4.visibleByDefault, n3 = e4.wrapperClassName, i3 = e4.wrapperProps, c3 = this.getLazyLoadImage();
        return (t3 || r3) && !o3 || n3 || i3 ? this.getWrappedLazyLoadImage(c3) : c3;
      } }]) && oe(r2.prototype, o2), s3;
    }(t2().Component);
    se.propTypes = { afterLoad: n.PropTypes.func, beforeLoad: n.PropTypes.func, delayMethod: n.PropTypes.string, delayTime: n.PropTypes.number, effect: n.PropTypes.string, placeholderSrc: n.PropTypes.string, threshold: n.PropTypes.number, useIntersectionObserver: n.PropTypes.bool, visibleByDefault: n.PropTypes.bool, wrapperClassName: n.PropTypes.string, wrapperProps: n.PropTypes.object }, se.defaultProps = { afterLoad: function() {
      return {};
    }, beforeLoad: function() {
      return {};
    }, delayMethod: "throttle", delayTime: 300, effect: "", placeholderSrc: null, threshold: 100, useIntersectionObserver: true, visibleByDefault: false, wrapperClassName: "" };
    const ue = se;
  })(), build.exports = o;
})();
function SingleCourse({ course, responsive, ...props }) {
  const [whislisthed, setWhislisthed] = React.useState(course.is_wishlist);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ...props,
      className: `${responsive ? responsive : "col-lg-4 col-md-6 col-sm-12 col-12"}`,
      children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover", children: [
        /* @__PURE__ */ jsxs("div", { className: "rbt-card-img", id: "rbt-card-img", children: [
          /* @__PURE__ */ jsx(Link, { href: route("course.show", course.slug), children: /* @__PURE__ */ jsx(
            buildExports.LazyLoadImage,
            {
              src: course.thumbnail,
              alt: course.name
            }
          ) }),
          course.discount != null ? /* @__PURE__ */ jsxs("div", { className: "rbt-badge-3 bg-white", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              "-",
              course.discount.percentage,
              " %"
            ] }),
            /* @__PURE__ */ jsx("span", { children: "Off" })
          ] }) : ""
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
          /* @__PURE__ */ jsxs("div", { className: "rbt-card-top", children: [
            /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
              /* @__PURE__ */ jsx(RatingStar, { rating: course.rating }),
              /* @__PURE__ */ jsxs("span", { className: "rating-count", children: [
                " ",
                "(",
                course.summary.total_reviews,
                ") Review"
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "rbt-bookmark-btn", children: /* @__PURE__ */ jsx(
              Link,
              {
                as: "button",
                method: "post",
                className: "rbt-round-btn a",
                title: "Bookmark",
                only: props.only,
                replace: true,
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                  setWhislisthed(!whislisthed);
                },
                href: route(
                  "course.add_or_remove_wishlist",
                  course.id
                ),
                children: whislisthed ? /* @__PURE__ */ jsx("i", { className: "fa fa-bookmark" }) : /* @__PURE__ */ jsx("i", { className: "feather-bookmark " })
              }
            ) })
          ] }),
          /* @__PURE__ */ jsx("h4", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(
            "a",
            {
              className: "a",
              href: route("course.show", course.slug),
              children: course.name
            }
          ) }),
          /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { className: "feather-book" }),
              course.summary.total_videos,
              " Video"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("i", { className: "feather-users" }),
              course.summary.total_students,
              " Pelajar"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rbt-author-meta mb--10", children: [
            /* @__PURE__ */ jsx("div", { className: "rbt-avater", children: /* @__PURE__ */ jsx("a", { href: "#", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: course.instructor.image,
                alt: "Sophia Jaymes"
              }
            ) }) }),
            /* @__PURE__ */ jsxs("div", { className: "rbt-author-info", children: [
              "By",
              " ",
              /* @__PURE__ */ jsx(
                Link,
                {
                  className: "a",
                  href: route(
                    "user.show",
                    course.instructor.username
                  ),
                  children: course.instructor.name
                }
              ),
              " ",
              "In",
              " ",
              /* @__PURE__ */ jsx(Link, { className: "a", href: "#", children: course.category })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rbt-card-bottom", children: [
            /* @__PURE__ */ jsxs("div", { className: "rbt-price", children: [
              "Rp.",
              " ",
              /* @__PURE__ */ jsx("span", { className: "current-price", children: course.discount != null ? course.discount.price.toLocaleString() : course.price.toLocaleString() }),
              /* @__PURE__ */ jsx("span", { className: "off-price", children: course.discount != null ? course.price.toLocaleString() : "" })
            ] }),
            /* @__PURE__ */ jsxs(
              Link,
              {
                className: "rbt-btn-link a",
                href: route("course.show", course.slug),
                children: [
                  "Lihat Kursus",
                  /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" })
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function Pagination({
  meta,
  preservedState = false,
  preserverScroll = false,
  onSuccess = false
}) {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "col-lg-12 mt--60", children: /* @__PURE__ */ jsx("nav", { children: /* @__PURE__ */ jsx("ul", { className: "rbt-pagination", children: meta.links.map((link, index2) => /* @__PURE__ */ jsx(
    "li",
    {
      disabled: link.url === null,
      "aria-label": link.label,
      className: link.active ? "active" : "",
      children: /* @__PURE__ */ jsx(
        Link,
        {
          preserveScroll: preserverScroll,
          preserveState: preservedState,
          onSuccess: () => {
            if (onSuccess) {
              onSuccess();
            }
          },
          href: link.url != null ? link.url : "#",
          children: /* @__PURE__ */ jsx(
            "span",
            {
              dangerouslySetInnerHTML: {
                __html: link.label
              }
            }
          )
        }
      )
    },
    index2
  )) }) }) }) });
}
function CourseLoad({ count, responsive = null }) {
  return /* @__PURE__ */ jsx(Fragment, { children: [...Array(count)].map((e, i) => /* @__PURE__ */ jsx(
    "div",
    {
      className: ` ${responsive != null ? responsive : " col-md-3 col-sm-12 col-12"}
                                                     
                                                `,
      children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-card-img", children: /* @__PURE__ */ jsx(
          Skeleton,
          {
            style: {
              borderRadius: "10px"
            },
            height: 140
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
          /* @__PURE__ */ jsxs("div", { className: "rbt-card-top", children: [
            /* @__PURE__ */ jsx("div", { className: "rbt-review", children: /* @__PURE__ */ jsx(Skeleton, { height: 20, width: 100 }) }),
            /* @__PURE__ */ jsx("div", { className: "rbt-bookmark-btn", children: /* @__PURE__ */ jsx(Skeleton, { height: 20, width: 20 }) })
          ] }),
          /* @__PURE__ */ jsx("h4", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(Skeleton, {}) }),
          /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Skeleton, { width: 75 }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Skeleton, { width: 75 }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rbt-author-meta mb--10", children: [
            /* @__PURE__ */ jsx("div", { className: "rbt-avater", children: /* @__PURE__ */ jsx(
              Skeleton,
              {
                style: {
                  borderRadius: "50%"
                },
                width: 40,
                height: 40
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "rbt-author-info", children: /* @__PURE__ */ jsx(Skeleton, { width: 100 }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rbt-card-bottom", children: [
            /* @__PURE__ */ jsx("div", { className: "rbt-price", children: /* @__PURE__ */ jsx(Skeleton, { width: 100 }) }),
            /* @__PURE__ */ jsx(Link, { className: "rbt-btn-link a", children: /* @__PURE__ */ jsx(Skeleton, { width: 100 }) })
          ] })
        ] })
      ] })
    },
    i
  )) });
}
function Search({
  filters,
  results,
  subcategorie,
  rating,
  categories,
  prices,
  levels
}) {
  const [saveFilters, setSaveFilters] = useState(filters);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (saveFilters !== filters) {
      setLoading(true);
      router.reload({
        data: saveFilters,
        replace: true,
        preserveScroll: true,
        preserveState: true,
        onSuccess: (data) => {
          setLoading(false);
        }
      });
    }
  }, [saveFilters]);
  const sortBy = (e) => {
    setSaveFilters({
      ...saveFilters,
      sort: e.target.value
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "rbt-page-banner-wrapper", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "rbt-short-item", children: !loading && /* @__PURE__ */ jsxs("span", { className: "course-index", children: [
      "Showing ",
      results.meta.from,
      " - ",
      results.meta.to,
      " ",
      "of ",
      results.meta.total,
      " results"
    ] }) }) }) }),
    /* @__PURE__ */ jsx("div", { className: "rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          onChange: sortBy,
          className: "col-md-2 rbt-modern-select search-by-category mb-4",
          children: /* @__PURE__ */ jsxs(
            "select",
            {
              name: "sort",
              className: "select-custom",
              "data-size": 7,
              children: [
                /* @__PURE__ */ jsx("option", { disabled: true, selected: true, children: __("Urut Berdasarkan") }),
                /* @__PURE__ */ jsx("option", { value: "popular", children: __("Popular") }),
                /* @__PURE__ */ jsx("option", { value: "newest", children: __("Terbaru") }),
                /* @__PURE__ */ jsx("option", { value: "price_low", children: __("Harga Termurah") }),
                /* @__PURE__ */ jsx("option", { value: "price_high", children: __("Harga Termahal") }),
                /* @__PURE__ */ jsx("option", { value: "rating", children: __("Rating") })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "row row--30 gy-5", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-3 order-1 order-lg-1", children: /* @__PURE__ */ jsx(
          FilterCourse,
          {
            setSaveFilters,
            saveFilters,
            categories,
            subcategorie,
            rating,
            loading,
            prices,
            levels
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-9 order-1 order-lg-2", children: [
          /* @__PURE__ */ jsx("div", { className: "rbt-course-grid-column", children: loading ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
            CourseLoad,
            {
              count: 3,
              responsive: "course-grid-3"
            }
          ) }) : /* @__PURE__ */ jsx(Fragment, { children: results.data.map((course, i) => /* @__PURE__ */ jsx(
            SingleCourse,
            {
              only: ["results"],
              responsive: "course-grid-3",
              course
            },
            i
          )) }) }),
          /* @__PURE__ */ jsx("div", { className: "row", children: !loading && results.meta.total > 0 ? /* @__PURE__ */ jsx(
            Pagination,
            {
              meta: results.meta,
              links: results.links
            }
          ) : /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsx(
            NoData,
            {
              message: "Tidak ada hasil yang ditemukan",
              button: false
            }
          ) }) })
        ] })
      ] })
    ] }) })
  ] });
}
Search.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, title: "Pelajari apa yang anda inginkan" });
const __vite_glob_0_32 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Search
}, Symbol.toStringTag, { value: "Module" }));
function ContentList({
  content,
  onlyTitle = false,
  activeSection,
  activeVideo = null,
  courseSlug = null
}) {
  const [showContent, setShowContent] = useState(activeSection);
  const [playing, setPlaying] = useState(false);
  const [video, setVideo] = useState(null);
  const videoJsOptions = {
    playing,
    controls: true,
    responsive: true,
    fluid: true,
    autoplay: true,
    sources: [
      {
        src: video,
        type: "video/mp4"
      }
    ],
    poster: "data.thumbnail",
    preload: "auto",
    width: "100%",
    height: "100%"
  };
  const previewVideo = (video2) => {
    setVideo(video2);
    setPlaying(true);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    !onlyTitle && /* @__PURE__ */ jsx(
      Popup,
      {
        onClose: () => setPlaying(!playing),
        open: playing,
        modal: true,
        children: (close) => /* @__PURE__ */ jsxs(
          "div",
          {
            onContextMenu: (e) => e.preventDefault(),
            className: "modall",
            children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  className: "close",
                  onClick: () => setPlaying(!playing),
                  children: "×"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "header" }),
              /* @__PURE__ */ jsx("div", { className: "content", children: /* @__PURE__ */ jsx(
                VideoJs,
                {
                  onEnded: () => {
                  },
                  ontimeUpdate: () => {
                  },
                  options: videoJsOptions
                }
              ) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "rbt-course-feature-inner", children: [
      /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Konten Kursus" }) }),
      /* @__PURE__ */ jsx("div", { className: "rbt-accordion-style rbt-accordion-02 accordion", children: /* @__PURE__ */ jsx("div", { className: "accordion", id: "accordionExampleb2", children: content.map((item, index2) => /* @__PURE__ */ jsxs("div", { className: "accordion-item card", children: [
        /* @__PURE__ */ jsx(
          "h2",
          {
            className: "accordion-header card-header",
            id: "headingTwo2",
            children: /* @__PURE__ */ jsxs(
              "button",
              {
                className: `accordion-button ${activeSection == item.id ? "" : "collapsed"}  `,
                type: "button",
                "data-bs-toggle": "collapse",
                "data-bs-target": `#collapseTwo${item.id}`,
                "aria-expanded": "false",
                "aria-controls": "collapseTwo2",
                children: [
                  item.section,
                  " ",
                  !onlyTitle && /* @__PURE__ */ jsx("span", { className: "rbt-badge-5 ml--10", children: item.duration })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            id: `collapseTwo${item.id}`,
            className: `accordion-collapse collapse ${showContent == item.id ? "show" : ""}`,
            "aria-labelledby": "headingTwo2",
            "data-bs-parent": "#accordionExampleb2",
            children: /* @__PURE__ */ jsx("div", { className: "accordion-body card-body pr--0", children: /* @__PURE__ */ jsx("ul", { className: "rbt-course-main-content liststyle ", children: /* @__PURE__ */ jsx("li", { children: item.videos.map(
              (video2, index22) => /* @__PURE__ */ jsxs(
                Link,
                {
                  href: courseSlug != null ? route(
                    "course.learn",
                    [
                      courseSlug,
                      video2.slug
                    ]
                  ) : "#",
                  children: [
                    /* @__PURE__ */ jsxs(
                      "div",
                      {
                        className: `course-content-left ${activeVideo == video2.id ? "text-primary" : ""}  `,
                        style: {
                          padding: "10px 0px 10px 0px"
                        },
                        children: [
                          /* @__PURE__ */ jsx(
                            "i",
                            {
                              className: `${!onlyTitle ? "feather-play-circle" : video2.progress.length > 0 && video2.progress[0].completed ? "feather-check-square " : "feather-square"}`,
                              style: {
                                fontSize: "20px"
                              }
                            }
                          ),
                          " ",
                          /* @__PURE__ */ jsx("span", { className: "text", children: video2.title })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "course-content-right", children: [
                      !onlyTitle && /* @__PURE__ */ jsx("span", { className: "min-lable", children: video2.duration }),
                      !onlyTitle && /* @__PURE__ */ jsx(Fragment, { children: video2.is_preview ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(
                        "button",
                        {
                          onClick: (e) => {
                            e.preventDefault();
                            previewVideo(
                              video2.url
                            );
                          },
                          className: "rbt-badge no-outline  variation-03 bg-primary-opacity",
                          children: [
                            /* @__PURE__ */ jsx("i", { className: "feather-eye" }),
                            " ",
                            "Preview"
                          ]
                        }
                      ) }) : /* @__PURE__ */ jsx("span", { className: "course-lock", children: /* @__PURE__ */ jsx("i", { className: "feather-lock" }) }) })
                    ] })
                  ]
                },
                index22
              )
            ) }) }) })
          }
        )
      ] }, item.id)) }) })
    ] })
  ] });
}
function CourseRating({ rating, percentage }) {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    "div",
    {
      className: "rbt-review-wrapper rbt-shadow-box review-wrapper mt--30",
      id: "review",
      children: /* @__PURE__ */ jsxs("div", { className: "course-content", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Review" }) }),
        /* @__PURE__ */ jsxs("div", { className: "row g-5 align-items-center", children: [
          /* @__PURE__ */ jsx("div", { className: "col-lg-3", children: /* @__PURE__ */ jsxs("div", { className: "rating-box", children: [
            /* @__PURE__ */ jsx("div", { className: "rating-number", children: rating }),
            /* @__PURE__ */ jsx("div", { className: "rating", children: /* @__PURE__ */ jsx(RatingStar, { rating }) }),
            /* @__PURE__ */ jsx("span", { className: "sub-title", children: "Course Rating" })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "review-wrapper", children: percentage.map((percent, i) => /* @__PURE__ */ jsxs("div", { className: "single-progress-bar", children: [
            /* @__PURE__ */ jsx("div", { className: "rating-text", children: /* @__PURE__ */ jsx(RatingStar, { rating: Object.keys(percent) }) }),
            /* @__PURE__ */ jsx("div", { className: "progress", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "progress-bar",
                role: "progressbar",
                style: {
                  width: Object.values(percent) + "%"
                },
                "aria-valuenow": Object.values(percent),
                "aria-valuemin": 0,
                "aria-valuemax": 100
              }
            ) }),
            /* @__PURE__ */ jsxs("span", { className: "value-text", children: [
              " ",
              Object.values(percent),
              "%"
            ] })
          ] }, i)) }) })
        ] })
      ] })
    }
  ) });
}
const index = "";
function VideoPreview({ url_preview, data }) {
  const displayRef = useRef(null);
  const [previewHidden, setPreviewHidden] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoJsOptions = {
    playing,
    controls: true,
    responsive: true,
    fluid: true,
    autoplay: true,
    sources: [
      {
        src: url_preview,
        type: "video/mp4"
      }
    ],
    poster: data.thumbnail,
    preload: "auto",
    width: "100%",
    height: "100%"
  };
  useEffect(() => {
    window.addEventListener("scroll", () => {
      var _a;
      if (((_a = displayRef.current) == null ? void 0 : _a.getBoundingClientRect().top) < window.pageYOffset) {
        setPreviewHidden(true);
      } else {
        setPreviewHidden(false);
      }
    });
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Popup, { open: playing, modal: true, nested: true, children: (close) => /* @__PURE__ */ jsxs(
      "div",
      {
        onContextMenu: (e) => e.preventDefault(),
        className: "modall",
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "close",
              onClick: () => setPlaying(false),
              children: "×"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "header" }),
          /* @__PURE__ */ jsx("div", { className: "content", children: /* @__PURE__ */ jsx(
            VideoJs,
            {
              onEnded: () => {
              },
              ontimeUpdate: () => {
              },
              options: videoJsOptions
            }
          ) })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx("div", { ref: displayRef, className: "video-wrap-preview", children: /* @__PURE__ */ jsx(
      "div",
      {
        className: `video-popup-with-text ${previewHidden ? "hidden" : ""}   mt-5 video-popup-wrapper text-center popup-video sidebar-video-hidden mb--15 `,
        href: "#",
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            onClick: () => setPlaying(true),
            className: "video-content ",
            children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  className: "w-100 rbt-radius",
                  src: data.thumbnail,
                  alt: "Video Images"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "position-to-top", children: /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    setPlaying(!playing);
                  },
                  className: "rbt-btn rounded-player-2 with-animation",
                  children: /* @__PURE__ */ jsx("span", { className: "play-icon" })
                }
              ) }),
              /* @__PURE__ */ jsxs("span", { className: "play-view-text d-block color-white", children: [
                /* @__PURE__ */ jsx("i", { className: "feather-eye" }),
                " Preview this course"
              ] })
            ]
          }
        )
      }
    ) })
  ] });
}
function CourseSidebar({ url_preview, course, can }) {
  const { user } = usePage().props;
  const buyOrLearn = () => {
    if (can.learn) {
      if (user && user.id == course.user_id) {
        window.open(
          route("instructor.course.basics", course.id),
          "_blank"
        );
      } else {
        window.location.href = route("course.learn", course.slug);
      }
    } else {
      window.location.href = route("course.checkout", course.slug);
    }
  };
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "course-sidebar sticky-top rbt-shadow-box course-sidebar-top rbt-gradient-border", children: /* @__PURE__ */ jsxs("div", { className: "inner", children: [
    /* @__PURE__ */ jsx(VideoPreview, { url_preview, data: course }),
    /* @__PURE__ */ jsxs("div", { className: "content-item-content", children: [
      /* @__PURE__ */ jsxs("div", { className: "rbt-price-wrapper d-flex flex-wrap align-items-center justify-content-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "rbt-price", children: [
          /* @__PURE__ */ jsxs("span", { className: "current-price", children: [
            "Rp.",
            " ",
            course.discount != null ? course.discount.price.toLocaleString() : course.price.toLocaleString()
          ] }),
          /* @__PURE__ */ jsx("span", { className: "off-price", children: course.discount != null ? course.price : "" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "discount-time", children: /* @__PURE__ */ jsxs("span", { className: "rbt-badge color-danger  bg-color-danger-opacity", children: [
          /* @__PURE__ */ jsx("i", { className: "feather-clock" }),
          " ",
          course.discount != null ? course.discount.discount_end : ""
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "add-to-card-button mt--15", children: !can.learn && /* @__PURE__ */ jsxs(
        Link,
        {
          className: "rbt-btn btn-gradient icon-hover w-100 d-block text-center",
          href: "#",
          children: [
            /* @__PURE__ */ jsx("span", { className: "btn-text", children: __("Whistlist") }),
            /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "buy-now-btn mt--15", children: /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: buyOrLearn,
          className: `rbt-btn ${can.learn ? "btn-gradient" : "btn-border"}  icon-hover w-100 d-block text-center`,
          children: [
            /* @__PURE__ */ jsx("span", { className: "btn-text", children: can.learn ? /* @__PURE__ */ jsx(Fragment, { children: user && user.id == course.user_id ? /* @__PURE__ */ jsx(Fragment, { children: __("Kelola Kursus") }) : /* @__PURE__ */ jsx(Fragment, { children: __("Pelajari Sekarang") }) }) : /* @__PURE__ */ jsx(Fragment, { children: course.price === 0 ? /* @__PURE__ */ jsx(Fragment, { children: __("Pelajari Gratis") }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              " ",
              __("Beli Sekarang")
            ] }) }) }),
            /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("span", { className: "subtitle" }),
      /* @__PURE__ */ jsx("div", { className: "rbt-widget-details ", children: /* @__PURE__ */ jsxs("ul", { className: "has-show-more-inner-content rbt-course-details-list-wrapper", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: __("Total Video") }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: course.summary.total_videos })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: __("Durasi") }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: course.summary.total_duration })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: " Level" }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: course.level })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: __("Bahasa") }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: course.language })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "Certificate" }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: "Yes" })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { children: "Certificate" }),
          /* @__PURE__ */ jsx("span", { className: "rbt-feature-value rbt-badge-5", children: "Yes" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "social-share-wrapper mt--30 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-post-share d-flex align-items-center justify-content-center", children: /* @__PURE__ */ jsxs("ul", { className: "social-icon social-default transparent-with-border justify-content-center", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "https://www.facebook.com/", children: /* @__PURE__ */ jsx("i", { className: "feather-facebook" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "https://www.twitter.com", children: /* @__PURE__ */ jsx("i", { className: "feather-twitter" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "https://www.instagram.com/", children: /* @__PURE__ */ jsx("i", { className: "feather-instagram" }) }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "https://www.linkdin.com/", children: /* @__PURE__ */ jsx("i", { className: "feather-linkedin" }) }) })
        ] }) }),
        /* @__PURE__ */ jsx("hr", { className: "mt--20" }),
        /* @__PURE__ */ jsxs("div", { className: "contact-with-us text-center", children: [
          /* @__PURE__ */ jsx("p", { children: "For details about the course" }),
          /* @__PURE__ */ jsxs("p", { className: "rbt-badge-2 mt--10 justify-content-center w-100", children: [
            /* @__PURE__ */ jsx("i", { className: "feather-phone mr--5" }),
            " Call Us:",
            " ",
            /* @__PURE__ */ jsx("a", { href: "#", children: /* @__PURE__ */ jsx("strong", { children: "+444 555 666 777" }) })
          ] })
        ] })
      ] })
    ] })
  ] }) }) });
}
function AllReviews({ show, setShow, data, type = "course" }) {
  const [loading, setLoading] = React.useState(false);
  const [loaded, setLoaded] = React.useState(1);
  const [loadingLoadMore, setLoadingLoadMore] = React.useState(false);
  const [reviews, setReviews] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const getReviews = () => {
    setLoadingLoadMore(true);
    axios.get(route("reviews.get", { id: data.id, type }), {
      params: { page: loaded }
    }).then((res) => {
      setTotal(res.data.total);
      setReviews([...reviews, ...res.data.data]);
      setLoaded(loaded + 1);
      setLoading(false);
      setLoadingLoadMore(false);
    }).catch((err) => {
      console.log(err);
    });
  };
  useEffect(() => {
    setLoading(true);
    if (show) {
      getReviews();
    }
  }, [show]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    Modal,
    {
      contentClassName: "content",
      show,
      onHide: () => {
        setShow(false);
        setReviews([]);
        setLoaded(1);
      },
      size: "md",
      className: "modal-review",
      centered: true,
      children: /* @__PURE__ */ jsxs(Modal.Body, { className: "", children: [
        /* @__PURE__ */ jsxs("div", { className: "header", children: [
          /* @__PURE__ */ jsx("h5", { className: "title", children: type == "course" ? /* @__PURE__ */ jsxs(Fragment, { children: [
            data.name,
            " ",
            " ",
            " memiliki ",
            " ",
            data.rating,
            " Rating Dari",
            " ",
            data.summary.total_reviews,
            " Ulasan"
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            " ",
            data.name,
            " ",
            " memiliki ",
            " ",
            data.rating,
            " Rating dari",
            " ",
            data.total_reviews,
            " Ulasan"
          ] }) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "close-btn",
              onClick: () => {
                setShow(false);
                setReviews([]);
                setLoaded(1);
              },
              children: /* @__PURE__ */ jsx("i", { className: "fa fa-times" })
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "body", children: loading ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { className: "review-list", children: [
          reviews.map((review, i) => /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("div", { className: "review-top", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  className: "reviewer-image",
                  src: "https://i.pravatar.cc/150?img=1",
                  alt: ""
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "reviewer-info", children: [
                /* @__PURE__ */ jsx("div", { className: "name", children: /* @__PURE__ */ jsx("h6", { children: review.user.name }) }),
                /* @__PURE__ */ jsxs("div", { className: "ok", children: [
                  /* @__PURE__ */ jsx(
                    RatingStar,
                    {
                      rating: 5
                    }
                  ),
                  /* @__PURE__ */ jsx("p", { className: "date", children: review.created_at })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "review-content", children: [
              /* @__PURE__ */ jsx("p", { children: review.review }),
              /* @__PURE__ */ jsxs("button", { children: [
                /* @__PURE__ */ jsx("i", { className: "fa fa-flag" }),
                "Laporkan"
              ] })
            ] })
          ] })),
          /* @__PURE__ */ jsx(
            "button",
            {
              disabled: loadingLoadMore || total <= reviews.length,
              style: {
                opacity: `${loadingLoadMore || total <= reviews.length ? 0.5 : 1}`
              },
              className: "load-more",
              onClick: () => {
                getReviews();
              },
              children: loadingLoadMore ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }),
                "Loading..."
              ] }) : /* @__PURE__ */ jsx(Fragment, { children: "Load More" })
            }
          )
        ] }) }) })
      ] })
    }
  ) });
}
function FeaturedReviews({ reviews, course }) {
  const lengthReviews = reviews.length;
  const [show, setShow] = React.useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(AllReviews, { data: course, setShow, show }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: `about-author-list rbt-shadow-box featured-wrapper mt--30 ${lengthReviews > 2 ? "has-show-more" : ""}`,
        children: [
          /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Featured review" }) }),
          /* @__PURE__ */ jsxs("div", { className: "has-show-more-inner-content rbt-featured-review-list-wrapper", children: [
            lengthReviews === 0 && /* @__PURE__ */ jsx(
              NoData,
              {
                message: "Kursus ini belum memiliki review",
                button: false
              }
            ),
            reviews.map((review, i) => /* @__PURE__ */ jsx("div", { className: "rbt-course-review about-author", children: /* @__PURE__ */ jsxs("div", { className: "media", children: [
              /* @__PURE__ */ jsx("div", { className: "thumbnail", children: /* @__PURE__ */ jsx("a", { href: "#", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: review.user.image,
                  alt: "Author Images"
                }
              ) }) }),
              /* @__PURE__ */ jsxs("div", { className: "media-body", children: [
                /* @__PURE__ */ jsxs("div", { className: "author-info", children: [
                  /* @__PURE__ */ jsx("h5", { className: "title", children: /* @__PURE__ */ jsx(
                    "a",
                    {
                      className: "hover-flip-item-wrapper",
                      href: "#",
                      children: review.user.name
                    }
                  ) }),
                  /* @__PURE__ */ jsx(RatingStar, { rating: review.rating })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "content", children: /* @__PURE__ */ jsx("p", { className: "description", children: review.review }) })
              ] })
            ] }) }, i))
          ] }),
          lengthReviews > 2 && /* @__PURE__ */ jsx("div", { onClick: () => {
            setShow(true);
          }, className: "rbt-show-more-btn", children: "Show More" })
        ]
      }
    )
  ] });
}
function InstructorArea({
  instructor,
  withSummary = true,
  isStudent = false,
  userreview = null,
  reload = false
}) {
  const [show, setShow] = React.useState(false);
  const [review, setReview] = useState({
    rating: 0,
    review: "",
    name: null,
    reviewable_id: null
  });
  const [showPopupReview, setShowPopupReview] = useState(false);
  const setFormReview = () => {
    setReview({
      ...review,
      rating: userreview ? userreview.rating : 0,
      review: userreview ? userreview.review : "",
      name: instructor == void 0 ? null : instructor.name,
      reviewable_id: instructor == void 0 ? null : instructor.id
    });
  };
  return /* @__PURE__ */ jsx(Fragment, { children: instructor == void 0 ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "d-flex justify-content-center", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      AllReviews,
      {
        data: instructor,
        type: "instructor",
        setShow,
        show
      }
    ),
    /* @__PURE__ */ jsx(
      FormReview,
      {
        showPopup: showPopupReview,
        setShowPopup: setShowPopupReview,
        review,
        setReview,
        type: "instructor"
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "rbt-instructor rbt-shadow-box intructor-wrapper mt--30",
        id: "intructor",
        children: /* @__PURE__ */ jsxs("div", { className: "about-author border-0 pb--0 pt--0", children: [
          /* @__PURE__ */ jsx("div", { className: "section-title mb--30", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __("Instruktur") }) }),
          /* @__PURE__ */ jsxs("div", { className: "media align-items-center", children: [
            /* @__PURE__ */ jsx("div", { className: "thumbnail", children: /* @__PURE__ */ jsx(Link, { href: "#", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: instructor.image,
                alt: "Author Images"
              }
            ) }) }),
            /* @__PURE__ */ jsxs("div", { className: "media-body", children: [
              /* @__PURE__ */ jsxs("div", { className: "author-info", children: [
                /* @__PURE__ */ jsx("h5", { className: "title", children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    className: "a hover-flip-item-wrapper",
                    href: route(
                      "user.show",
                      instructor.username
                    ),
                    children: (instructor.name || instructor.first_name + " " + instructor.last_name).replace(
                      /\b\w/g,
                      (l) => l.toUpperCase()
                    )
                  }
                ) }),
                /* @__PURE__ */ jsx("span", { className: "b3 subtitle", children: instructor.work_as }),
                withSummary && /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsxs("ul", { className: "rbt-meta mb--20 mt--10", children: [
                    /* @__PURE__ */ jsxs("li", { children: [
                      /* @__PURE__ */ jsx(
                        RatingStar,
                        {
                          rating: instructor.rating
                        }
                      ),
                      /* @__PURE__ */ jsxs("span", { className: "rbt-badge-5 ml--5", children: [
                        instructor.rating,
                        " ",
                        "Rating"
                      ] }),
                      "(",
                      " ",
                      instructor.total_reviews,
                      " ",
                      "Reviews )"
                    ] }),
                    /* @__PURE__ */ jsxs("li", { children: [
                      /* @__PURE__ */ jsx("i", { className: "feather-users" }),
                      instructor.total_students,
                      " ",
                      "Students"
                    ] }),
                    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, { href: "#", children: [
                      /* @__PURE__ */ jsx("i", { className: "feather-video" }),
                      instructor.total_courses,
                      " ",
                      "Courses"
                    ] }) })
                  ] }),
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      style: {
                        marginBottom: "10px",
                        backgroundColor: "transparent",
                        border: "none",
                        color: "#007bff"
                      },
                      onClick: () => {
                        setShow(true);
                      },
                      href: "#",
                      children: [
                        /* @__PURE__ */ jsx("i", { className: "feather-eye" }),
                        " ",
                        __(
                          "Lihat Review Instruktur"
                        )
                      ]
                    }
                  ),
                  isStudent && /* @__PURE__ */ jsxs(
                    "button",
                    {
                      onClick: () => {
                        setFormReview();
                        setShowPopupReview(
                          true
                        );
                      },
                      className: "d-flex gap-2",
                      style: {
                        marginBottom: "10px",
                        backgroundColor: "transparent",
                        border: "none"
                      },
                      href: "#",
                      children: [
                        /* @__PURE__ */ jsx(
                          RatingStar,
                          {
                            rating: userreview ? userreview.rating : 0
                          }
                        ),
                        __("Review Anda")
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "content", children: [
                /* @__PURE__ */ jsx("p", { className: "description", children: instructor.bio.substring(0, 100) }),
                /* @__PURE__ */ jsxs("ul", { className: "a social-icon social-default icon-naked justify-content-start", children: [
                  /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                    "a",
                    {
                      className: "a",
                      href: instructor.social_links.facebook || "#",
                      children: /* @__PURE__ */ jsx("i", { className: "feather-facebook" })
                    }
                  ) }),
                  /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                    "a",
                    {
                      href: instructor.social_links.instagram || "#",
                      children: /* @__PURE__ */ jsx("i", { className: "feather-instagram" })
                    }
                  ) }),
                  /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                    "a",
                    {
                      href: instructor.social_links.website || "#",
                      children: /* @__PURE__ */ jsx("i", { className: "feather-globe" })
                    }
                  ) })
                ] })
              ] })
            ] })
          ] })
        ] })
      }
    )
  ] }) });
}
function Overview({ data }) {
  const [showMore, setShowMore] = useState(false);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: `rbt-course-feature-box  overview-wrapper rbt-shadow-box mt--30 has-show-more ${showMore ? "active" : ""}`,
      id: "overview",
      children: [
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "rbt-course-feature-inner has-show-more-inner-content",
            children: [
              /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Yang Akan di Pelajari" }) }),
              /* @__PURE__ */ jsx("div", { dangerouslySetInnerHTML: { __html: data.details } }),
              /* @__PURE__ */ jsx("div", { className: "row g-5 mb--30" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "div",
          {
            onClick: () => setShowMore(!showMore),
            className: "rbt-show-more-btn",
            children: [
              " ",
              showMore ? "Show Less" : "Show More",
              " "
            ]
          }
        )
      ]
    }
  ) });
}
function Show({
  course,
  content,
  instructor,
  moreCourse,
  reviews,
  can,
  url_preview,
  label,
  similiarCourses
}) {
  const { data } = course;
  useEffect(() => {
    const similiarCourses2 = document.getElementById("similiarcourses");
    const similiarCoursesTop = similiarCourses2.offsetTop;
    const similiarCoursesHeight = similiarCourses2.offsetHeight;
    const similiarCoursesBottom = similiarCoursesTop + similiarCoursesHeight;
    const similiarCoursesOffset = similiarCoursesBottom - 100;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY >= similiarCoursesOffset) {
        router.reload({
          only: ["similiarCourses"],
          onSuccess: (data2) => {
          }
        });
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: data.name }),
    /* @__PURE__ */ jsx(
      Breadcrumb,
      {
        data,
        instructor: instructor.data,
        label
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "rbt-course-details-area ptb--60", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-lg-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "course-details-content", children: [
          /* @__PURE__ */ jsx("div", { className: "preview-video-mobile", children: /* @__PURE__ */ jsx(
            VideoPreview,
            {
              url_preview,
              data
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: "rbt-inner-onepage-navigation sticky-top mt--30", children: /* @__PURE__ */ jsx("nav", { className: "mainmenu-nav onepagenav", children: /* @__PURE__ */ jsxs("ul", { className: "mainmenu", children: [
            /* @__PURE__ */ jsx("li", { className: "current", children: /* @__PURE__ */ jsx("a", { href: "#overview", children: "Overview" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: "#coursecontent", children: __("Konten Kursus") }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#details", children: "Details" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#intructor", children: "Intructor" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#review", children: "Review" }) })
          ] }) }) }),
          /* @__PURE__ */ jsx(Overview, { data }),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "course-content rbt-shadow-box coursecontent-wrapper mt--30",
              id: "coursecontent",
              children: /* @__PURE__ */ jsx(
                ContentList,
                {
                  content,
                  data
                }
              )
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "rbt-course-feature-box rbt-shadow-box details-wrapper mt--30",
              id: "details",
              children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
                /* @__PURE__ */ jsxs("div", { className: "col-lg-6", children: [
                  /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3 mb--20", children: "Requirements" }) }),
                  /* @__PURE__ */ jsx("ul", { className: "rbt-list-style-1", children: JSON.parse(
                    data.requirements
                  ).map((item, i) => /* @__PURE__ */ jsxs("li", { children: [
                    /* @__PURE__ */ jsx("i", { className: "feather-check" }),
                    item
                  ] }, i)) })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "col-lg-6", children: [
                  /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3 mb--20", children: __("Yang Akan Dipelajari") }) }),
                  /* @__PURE__ */ jsx("ul", { className: "rbt-list-style-1", children: JSON.parse(
                    data.will_learn
                  ).map((item, index2) => /* @__PURE__ */ jsxs("li", { children: [
                    /* @__PURE__ */ jsx("i", { className: "feather-check" }),
                    item
                  ] }, index2)) })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(InstructorArea, { instructor: instructor.data }),
          /* @__PURE__ */ jsx(
            CourseRating,
            {
              percentage: reviews.percentage,
              rating: data.rating
            }
          ),
          /* @__PURE__ */ jsx(
            FeaturedReviews,
            {
              reviews: reviews.featured,
              course: course.data
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "related-course mt--60", children: [
          /* @__PURE__ */ jsxs("div", { className: "row g-5 align-items-end mb--40", children: [
            /* @__PURE__ */ jsx("div", { className: "col-lg-8 col-md-8 col-12", children: /* @__PURE__ */ jsxs("div", { className: "section-title", children: [
              /* @__PURE__ */ jsx("span", { className: "subtitle bg-pink-opacity", children: "Top Course" }),
              /* @__PURE__ */ jsxs("h4", { className: "title", children: [
                "More Course By",
                " ",
                /* @__PURE__ */ jsx("strong", { className: "color-primary", children: instructor.data.name })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-4 col-12", children: /* @__PURE__ */ jsx("div", { className: "read-more-btn text-start text-md-end", children: /* @__PURE__ */ jsx(
              "a",
              {
                className: "rbt-btn rbt-switch-btn btn-border btn-sm",
                href: "#",
                children: /* @__PURE__ */ jsx("span", { "data-text": "View All Course", children: "View All Course" })
              }
            ) }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "row  g-5", children: moreCourse.data.map((item, index2) => /* @__PURE__ */ jsx(
            SingleCourse,
            {
              responsive: "col-lg-6 col-md-6 col-sm-6 col-12",
              course: item
            },
            index2
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-4", children: /* @__PURE__ */ jsx(
        CourseSidebar,
        {
          url_preview,
          can,
          course: data
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { id: "similiarcourses", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-separator-mid", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("hr", { className: "rbt-separator m-0" }) }) }),
        /* @__PURE__ */ jsx("div", { className: "rbt-related-course-area bg-color-white pt--60 rbt-section-gapBottom", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxs("div", { className: "section-title mb--30", children: [
            /* @__PURE__ */ jsx("span", { className: "subtitle bg-primary-opacity", children: __("Kursus serupa lainnya") }),
            /* @__PURE__ */ jsxs("h4", { className: "title", children: [
              "Kursus serupa dengan",
              " ",
              /* @__PURE__ */ jsxs("strong", { className: "color-primary", children: [
                " ",
                data.name
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
            similiarCourses == void 0 && /* @__PURE__ */ jsx(CourseLoad, { count: 4 }),
            similiarCourses !== void 0 && similiarCourses.data.map(
              (item, index2) => /* @__PURE__ */ jsx(
                SingleCourse,
                {
                  responsive: "col-lg-3 col-md-6 col-sm-6 col-12",
                  course: item
                },
                index2
              )
            )
          ] })
        ] }) })
      ] })
    ] }) }) })
  ] });
}
Show.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_33 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Show
}, Symbol.toStringTag, { value: "Module" }));
function Topic$1({ category, filters, popularr, datac }) {
  const [saveFilters, setSaveFilters] = useState(filters);
  const [courses, setCourses] = useState([]);
  const [page2, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const filter = (data, only, replace = false) => {
    router.reload({
      only,
      data,
      replace,
      onSuccess: ({ props }) => {
        if (props.datac != void 0) {
          setCourses(props.datac.results.data);
        }
        setLoading(false);
      }
    });
  };
  useEffect(() => {
    setTimeout(() => {
      filter({}, ["popularr", "subcategories", "filters", "datac"]);
    }, 0);
  }, []);
  useEffect(() => {
    setPage(1);
    setLoading(true);
    filter(saveFilters, ["datac", "filters"], true);
  }, [saveFilters]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "All Courses" }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { className: "rbt-page-banner-wrapper", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-banner-image" }),
        /* @__PURE__ */ jsx("div", { className: "rbt-banner-content", children: /* @__PURE__ */ jsx("div", { className: "rbt-banner-content-top", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsxs("div", { className: "col-lg-12", children: [
          /* @__PURE__ */ jsxs("ul", { className: "page-list", children: [
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item", children: /* @__PURE__ */ jsx("a", { href: "index.html", children: "Topik" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("div", { className: "icon-right", children: /* @__PURE__ */ jsx("i", { className: "feather-chevron-right" }) }) }),
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item active", children: category.name })
          ] }),
          /* @__PURE__ */ jsx("div", { className: " title-wrapper", children: /* @__PURE__ */ jsx("h1", { className: "title mb--0", children: category.name }) })
        ] }) }) }) }) })
      ] }),
      /* @__PURE__ */ jsx(
        "div",
        {
          id: "filtercourse",
          className: "rbt-section-overlayping-top rbt-section-gapBottom",
          children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
            /* @__PURE__ */ jsxs("h5", { className: "title", children: [
              "Popular Kursus di ",
              category.name
            ] }),
            /* @__PURE__ */ jsx("div", { className: "row", children: popularr == void 0 ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-content mt--60",
                id: "rbt-myTabContent",
                children: /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "tab-pane fade show active",
                    id: "all",
                    role: "tabpanel",
                    "aria-labelledby": "all",
                    children: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                      Slider,
                      {
                        dots: true,
                        className: "rbt-course-slider rbt-course-slider-1",
                        infinite: false,
                        accessibility: true,
                        centerPadding: 0,
                        cssEase: "linear",
                        arrows: true,
                        slidesToShow: 4,
                        responsive: [
                          {
                            breakpoint: 1024,
                            settings: {
                              slidesToShow: 4,
                              slidesToScroll: 1,
                              infinite: true,
                              dots: true
                            }
                          },
                          // tablet
                          {
                            breakpoint: 768,
                            settings: {
                              slidesToShow: 2,
                              slidesToScroll: 1
                            }
                          },
                          {
                            breakpoint: 480,
                            settings: {
                              slidesToShow: 1,
                              slidesToScroll: 1
                            }
                          }
                        ],
                        children: popularr.data.map(
                          (course, index2) => /* @__PURE__ */ jsx(
                            SingleCourse,
                            {
                              className: "m-4",
                              course
                            },
                            index2
                          )
                        )
                      }
                    ) })
                  }
                )
              }
            ) }) }),
            /* @__PURE__ */ jsx("div", { className: "row mt-4" })
          ] })
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "rbt-section-overlayping-top rbt-section-gapBottom mt-4", children: [
        /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("h5", { className: "title", children: [
          "Semua Kursus di ",
          category.name
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "col-md-2 rbt-modern-select search-by-category mb-4",
              children: /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "sort",
                  className: "select-custom",
                  "data-size": 7,
                  children: [
                    /* @__PURE__ */ jsx("option", { disabled: true, selected: true, children: __("Urut Berdasarkan") }),
                    /* @__PURE__ */ jsx("option", { value: "popular", children: __("Popular") }),
                    /* @__PURE__ */ jsx("option", { value: "newest", children: __("Terbaru") }),
                    /* @__PURE__ */ jsx("option", { value: "price_low", children: __("Harga Termurah") }),
                    /* @__PURE__ */ jsx("option", { value: "price_high", children: __("Harga Termahal") }),
                    /* @__PURE__ */ jsx("option", { value: "rating", children: __("Rating") })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "row row--30 gy-5", id: "filtercourses", children: [
            /* @__PURE__ */ jsx("div", { className: "col-lg-3 order-1 order-lg-1", children: datac !== void 0 && /* @__PURE__ */ jsx(
              FilterCourse,
              {
                rute: route(
                  "courses.topic",
                  category.slug
                ),
                setSaveFilters,
                saveFilters,
                subcategories: datac.subcategories,
                rating: datac.rating,
                loading,
                prices: datac.prices,
                levels: datac.levels
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "col-lg-9 order-1 order-lg-2", children: [
              /* @__PURE__ */ jsx("div", { className: "rbt-course-grid-column", children: loading || datac == void 0 ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                CourseLoad,
                {
                  count: 3,
                  responsive: "course-grid-3"
                }
              ) }) : /* @__PURE__ */ jsx(Fragment, { children: courses.map((course, i) => /* @__PURE__ */ jsx(
                SingleCourse,
                {
                  responsive: "course-grid-3",
                  course
                }
              )) }) }),
              /* @__PURE__ */ jsx("div", { className: "row", children: datac !== void 0 && /* @__PURE__ */ jsx(Fragment, { children: page2 < datac.results.meta.last_page ? /* @__PURE__ */ jsx("div", { className: "col-12 d-flex justify-content-center mt-4", children: /* @__PURE__ */ jsx(
                "button",
                {
                  className: "btn btn-primary btn-block",
                  onClick: () => {
                    const oldcourses = [
                      ...courses
                    ];
                    const nextpage = datac.results.meta.current_page + 1;
                    router.reload({
                      only: ["datac"],
                      data: {
                        page: nextpage
                      },
                      preserveScroll: true,
                      preserveState: true,
                      onSuccess: ({
                        props
                      }) => {
                        setPage(
                          nextpage
                        );
                        let newcourses = [
                          ...oldcourses,
                          ...props.datac.results.data
                        ];
                        setCourses(
                          newcourses
                        );
                      }
                    });
                  },
                  children: __("Load More")
                }
              ) }) : "" }) })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
Topic$1.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_34 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Topic$1
}, Symbol.toStringTag, { value: "Module" }));
function Topic({ category, filters }) {
  const [saveFilters, setSaveFilters] = useState(filters);
  const [subcategories, setSubCategories] = useState([]);
  const [results, setResults] = useState([]);
  const [rating, setRating] = useState([]);
  const [prices, setPrices] = useState([]);
  const [levels, setLevels] = useState([]);
  const [popular, setPopular] = useState([]);
  const isloading = useLoading({ data: results });
  const [loading, setLoading] = useState(isloading);
  const filter = (data) => {
    setLoading(true);
    router.reload({
      only: [
        "filtered",
        "subcategories",
        "rating",
        "rating",
        "categories",
        "prices",
        "levels",
        "popularr"
      ],
      data,
      preserveScroll: true,
      preserveState: true,
      onSuccess: (data2) => {
        if (saveFilters.page || saveFilters.subcategorie) {
          document.querySelector("#filtercourse").scrollIntoView({ behavior: "smooth" });
        }
        setResults(data2.props.filtered);
        setSubCategories(data2.props.subcategories);
        setRating(data2.props.rating);
        setPopular(data2.props.popularr.data);
        setPrices(data2.props.prices);
        setLevels(data2.props.levels);
        setLoading(false);
      }
    });
  };
  useEffect(() => {
    filter();
  }, []);
  useEffect(() => {
    filter(saveFilters);
  }, [saveFilters]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "All Courses" }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { className: "rbt-page-banner-wrapper", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-banner-image" }),
        /* @__PURE__ */ jsx("div", { className: "rbt-banner-content", children: /* @__PURE__ */ jsx("div", { className: "rbt-banner-content-top", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsxs("div", { className: "col-lg-12", children: [
          /* @__PURE__ */ jsxs("ul", { className: "page-list", children: [
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item", children: /* @__PURE__ */ jsx("a", { href: "index.html", children: "Topik" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("div", { className: "icon-right", children: /* @__PURE__ */ jsx("i", { className: "feather-chevron-right" }) }) }),
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item active", children: category.name })
          ] }),
          /* @__PURE__ */ jsx("div", { className: " title-wrapper", children: /* @__PURE__ */ jsx("h1", { className: "title mb--0", children: category.name }) })
        ] }) }) }) }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
        /* @__PURE__ */ jsxs("h5", { className: "title", children: [
          "Popular Kursus di ",
          category.name
        ] }),
        /* @__PURE__ */ jsx("div", { className: "row", children: loading ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx(
          "div",
          {
            className: "tab-content mt--60",
            id: "rbt-myTabContent",
            children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-pane fade show active",
                id: "all",
                role: "tabpanel",
                "aria-labelledby": "all",
                children: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                  Slider,
                  {
                    dots: true,
                    className: "rbt-course-slider rbt-course-slider-1",
                    infinite: false,
                    accessibility: true,
                    centerPadding: 0,
                    cssEase: "linear",
                    arrows: true,
                    slidesToShow: 4,
                    responsive: [
                      {
                        breakpoint: 1024,
                        settings: {
                          slidesToShow: 4,
                          slidesToScroll: 3,
                          infinite: true,
                          dots: true
                        }
                      },
                      {
                        breakpoint: 700,
                        settings: {
                          slidesToShow: 1,
                          slidesToScroll: 1
                        }
                      },
                      {
                        breakpoint: 480,
                        settings: {
                          slidesToShow: 2,
                          slidesToScroll: 1
                        }
                      }
                    ],
                    children: popular.map(
                      (course, index2) => /* @__PURE__ */ jsx(
                        SingleCourse,
                        {
                          className: "m-4",
                          course
                        },
                        index2
                      )
                    )
                  }
                ) })
              }
            )
          }
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "row mt-4" })
      ] }) }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "rbt-section-overlayping-top rbt-section-gapBottom mt-4",
          id: "filtercourse",
          children: [
            /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("h5", { className: "title", children: [
              "Semua Kursus di ",
              category.name
            ] }) }),
            /* @__PURE__ */ jsxs("div", { className: "container", children: [
              /* @__PURE__ */ jsx(
                "div",
                {
                  className: "col-md-2 rbt-modern-select search-by-category mb-4",
                  children: /* @__PURE__ */ jsxs(
                    "select",
                    {
                      name: "sort",
                      className: "select-custom",
                      "data-size": 7,
                      children: [
                        /* @__PURE__ */ jsx("option", { disabled: true, selected: true, children: __("Urut Berdasarkan") }),
                        /* @__PURE__ */ jsx("option", { value: "popular", children: __("Popular") }),
                        /* @__PURE__ */ jsx("option", { value: "newest", children: __("Terbaru") }),
                        /* @__PURE__ */ jsx("option", { value: "price_low", children: __("Harga Termurah") }),
                        /* @__PURE__ */ jsx("option", { value: "price_high", children: __("Harga Termahal") }),
                        /* @__PURE__ */ jsx("option", { value: "rating", children: __("Rating") })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "row row--30 gy-5", children: [
                /* @__PURE__ */ jsx("div", { className: "col-lg-3 order-1 order-lg-1", children: /* @__PURE__ */ jsx(
                  FilterCourse,
                  {
                    rute: route("courses.topic", category.slug),
                    setSaveFilters,
                    saveFilters,
                    subcategories,
                    rating,
                    loading,
                    prices,
                    levels
                  }
                ) }),
                /* @__PURE__ */ jsxs("div", { className: "col-lg-9 order-1 order-lg-2", children: [
                  /* @__PURE__ */ jsx("div", { className: "rbt-course-grid-column", children: loading ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                    CourseLoad,
                    {
                      count: 3,
                      responsive: "course-grid-3"
                    }
                  ) }) : /* @__PURE__ */ jsx(Fragment, { children: results.data.map((course, i) => /* @__PURE__ */ jsx(
                    SingleCourse,
                    {
                      responsive: "course-grid-3",
                      course
                    }
                  )) }) }),
                  /* @__PURE__ */ jsx("div", { className: "row", children: !loading && results.meta.total > 0 ? /* @__PURE__ */ jsx(
                    Pagination,
                    {
                      meta: results.meta,
                      links: results.links
                    }
                  ) : /* @__PURE__ */ jsx("div", { className: "col-12 mt-4", children: /* @__PURE__ */ jsx("div", { className: "alert alert-warning", children: "Tidak ada data" }) }) })
                ] })
              ] })
            ] })
          ]
        }
      )
    ] })
  ] });
}
Topic.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_35 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Topic
}, Symbol.toStringTag, { value: "Module" }));
function Error$1({ status }) {
  return /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "rbt-error-area rbt-section-gap", children: /* @__PURE__ */ jsx("div", { className: "error-area", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row justify-content-center text-center", children: /* @__PURE__ */ jsxs("div", { className: "col-10", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        width: "200px",
        height: "200px",
        src: "https://s.udemycdn.com/error_page/error-desktop-2x-v1.jpg",
        alt: ""
      }
    ),
    /* @__PURE__ */ jsxs("h3", { className: "sub-title text-dark text-muted", children: [
      status,
      " "
    ] }),
    /* @__PURE__ */ jsx("p", { children: __(
      "Kami tidak dapat menemukan halaman yang Anda cari."
    ) }),
    /* @__PURE__ */ jsxs(
      "a",
      {
        className: "rbt-btn btn-gradient icon-hover",
        href: route("home"),
        children: [
          /* @__PURE__ */ jsx("span", { className: "btn-text", children: __("Kembali ke Beranda") }),
          /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
        ]
      }
    )
  ] }) }) }) }) }) });
}
Error$1.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_36 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Error$1
}, Symbol.toStringTag, { value: "Module" }));
const slick = "";
const slickTheme = "";
const responsiveSlider = [
  {
    breakpoint: 1024,
    settings: {
      slidesToShow: 4,
      slidesToScroll: 1,
      infinite: true,
      dots: true
    }
  },
  // tablet
  {
    breakpoint: 768,
    settings: {
      slidesToShow: 2,
      slidesToScroll: 1
    }
  },
  {
    breakpoint: 480,
    settings: {
      slidesToShow: 1,
      slidesToScroll: 1
    }
  }
];
function Home({
  courses,
  most_searched_courses,
  recomendedCourses,
  newestCourses
}) {
  const reload = (only) => {
    router.reload({
      only,
      preserveScroll: true,
      preserveState: true
    });
  };
  useEffect(() => {
    if (courses === void 0 && newestCourses === void 0) {
      setTimeout(() => {
        reload(["courses", "newestCourses"]);
      }, 0);
    }
  }, []);
  useEffect(() => {
    if (courses !== void 0 && most_searched_courses === void 0) {
      setTimeout(() => {
        reload(["most_searched_courses"]);
      }, 500);
    }
    if (most_searched_courses !== void 0 && recomendedCourses === void 0) {
      setTimeout(() => {
        reload(["recomendedCourses"]);
      }, 500);
    }
  }, [courses, most_searched_courses]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: __("Kursus Online") }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "rbt-course-area bg-color-white rbt-section-gap", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsx("div", { className: "row mb--55 g-5 align-items-end", children: /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: courses == void 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Skeleton, { height: 35, width: 150 }),
        /* @__PURE__ */ jsx("h4", { className: "title text-xl", children: /* @__PURE__ */ jsx(Skeleton, { count: 2 }) })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("span", { className: "subtitle bg-pink-opacity", children: __("Kursus Terlaris") }),
        /* @__PURE__ */ jsxs("h4", { className: "title text-xl", children: [
          __(
            "Kursus Populer Berdasarkan Rating dan Peminat "
          ),
          /* @__PURE__ */ jsx("span", { className: "color-primary" })
        ] })
      ] }) }) }) }),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "row",
          style: {
            marginTop: "-100px"
          },
          children: courses == void 0 ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx(
            "div",
            {
              className: "tab-content mt--60",
              id: "rbt-myTabContent",
              children: /* @__PURE__ */ jsx(
                "div",
                {
                  className: "tab-pane fade show active",
                  id: "all",
                  role: "tabpanel",
                  "aria-labelledby": "all",
                  children: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                    Slider,
                    {
                      dots: true,
                      className: "rbt-course-slider rbt-course-slider-1",
                      infinite: false,
                      accessibility: true,
                      centerPadding: 0,
                      cssEase: "linear",
                      arrows: true,
                      slidesToShow: 4,
                      responsive: responsiveSlider,
                      children: courses.data.map(
                        (course, index2) => /* @__PURE__ */ jsx(
                          SingleCourse,
                          {
                            only: [
                              "courses",
                              "flash"
                            ],
                            className: "m-4",
                            course
                          },
                          index2
                        )
                      )
                    }
                  ) })
                }
              )
            }
          ) })
        }
      ),
      most_searched_courses !== null && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "row mb--55 g-5 align-items-end ",
            style: {
              marginTop: "100px"
            },
            children: /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: /* @__PURE__ */ jsxs("h4", { className: "title text-xl", children: [
              most_searched_courses === void 0 ? /* @__PURE__ */ jsx(Skeleton, { count: 2 }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                __(
                  "Karna anda mencari : "
                ),
                /* @__PURE__ */ jsx("span", { className: "color-primary", children: most_searched_courses.usersearch_for_display.substring(
                  0,
                  20
                ) })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "color-primary" })
            ] }) }) })
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "row",
            style: {
              marginTop: "-100px"
            },
            children: most_searched_courses == void 0 ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-content mt--60",
                id: "rbt-myTabContent",
                children: /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "tab-pane fade show active",
                    id: "all",
                    role: "tabpanel",
                    "aria-labelledby": "all",
                    children: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                      Slider,
                      {
                        dots: true,
                        className: "rbt-course-slider rbt-course-slider-1",
                        infinite: false,
                        accessibility: true,
                        centerPadding: 0,
                        cssEase: "linear",
                        arrows: true,
                        slidesToShow: 4,
                        responsive: responsiveSlider,
                        children: most_searched_courses.courses.data.map(
                          (course, index2) => /* @__PURE__ */ jsx(
                            SingleCourse,
                            {
                              only: [
                                "datac",
                                "flash"
                              ],
                              className: "m-4",
                              course
                            },
                            index2
                          )
                        )
                      }
                    ) })
                  }
                )
              }
            ) })
          }
        )
      ] }),
      recomendedCourses !== null && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "row mb--55 g-5 align-items-end ",
            style: {
              marginTop: "100px"
            },
            children: /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: /* @__PURE__ */ jsxs("h4", { className: "title text-xl", children: [
              recomendedCourses === void 0 ? /* @__PURE__ */ jsx(Skeleton, { count: 2 }) : /* @__PURE__ */ jsx(Fragment, { children: __(
                "Rekomendasi kursus untuk anda : "
              ) }),
              /* @__PURE__ */ jsx("span", { className: "color-primary" })
            ] }) }) })
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "row",
            style: {
              marginTop: "-100px"
            },
            children: recomendedCourses == void 0 ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-content mt--60",
                id: "rbt-myTabContent",
                children: /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "tab-pane fade show active",
                    id: "all",
                    role: "tabpanel",
                    "aria-labelledby": "all",
                    children: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                      Slider,
                      {
                        dots: true,
                        className: "rbt-course-slider rbt-course-slider-1",
                        infinite: false,
                        accessibility: true,
                        centerPadding: 0,
                        cssEase: "linear",
                        arrows: true,
                        slidesToShow: 4,
                        responsive: responsiveSlider,
                        children: recomendedCourses.data.map(
                          (course, index2) => /* @__PURE__ */ jsx(
                            SingleCourse,
                            {
                              only: [
                                "datac",
                                "flash"
                              ],
                              className: "m-4",
                              course
                            },
                            index2
                          )
                        )
                      }
                    ) })
                  }
                )
              }
            ) })
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "row mb--55 g-5 align-items-end ",
          style: {
            marginTop: "100px"
          },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "row mb--55 g-5 align-items-end", children: [
              /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: newestCourses == void 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx(Skeleton, { height: 35, width: 150 }),
                /* @__PURE__ */ jsx("h4", { className: "title text-xl", children: /* @__PURE__ */ jsx(Skeleton, { count: 2 }) })
              ] }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("h4", { className: "title text-xl", children: [
                __(
                  "Kursus terbaru yang mungkin anda sukai : "
                ),
                /* @__PURE__ */ jsx("span", { className: "color-primary" })
              ] }) }) }) }),
              /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "load-more-btn text-start text-md-end", children: /* @__PURE__ */ jsx(
                "a",
                {
                  className: "rbt-btn rbt-switch-btn bg-primary-opacity",
                  href: route("courses.search"),
                  children: /* @__PURE__ */ jsx("span", { "data-text": "View All Course", children: "Lihat Semua Kursus" })
                }
              ) }) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-12", children: /* @__PURE__ */ jsx("div", { className: "section-title text-start", children: /* @__PURE__ */ jsxs("h4", { className: "title text-xl", children: [
              newestCourses === void 0 ? /* @__PURE__ */ jsx(Skeleton, { count: 2 }) : /* @__PURE__ */ jsx(Fragment, { children: __("Kursus terbaru : ") }),
              /* @__PURE__ */ jsx("span", { className: "color-primary" })
            ] }) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "row",
          style: {
            marginTop: "-100px"
          },
          children: newestCourses === void 0 ? /* @__PURE__ */ jsx(CourseLoad, { count: 4 }) : /* @__PURE__ */ jsx("div", { className: "row ", children: newestCourses.data.map((course, index2) => /* @__PURE__ */ jsx(
            SingleCourse,
            {
              responsive: `col-lg-3 col-md-6 col-12 mt-4`,
              only: ["datac", "flash"],
              className: "m-4",
              course
            },
            index2
          )) })
        }
      )
    ] }) })
  ] });
}
Home.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_37 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Home
}, Symbol.toStringTag, { value: "Module" }));
function AsideInstructor({
  setSidebarHovered,
  setSidebarToggled,
  sidebarHovered,
  sidebarToggled
}) {
  return /* @__PURE__ */ jsxs(
    "aside",
    {
      onMouseEnter: () => setSidebarHovered(true),
      onMouseLeave: () => setSidebarHovered(false),
      className: "sidebar-wrapper",
      "data-simplebar": "true",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "sidebar-header", children: [
          /* @__PURE__ */ jsx("div", {}),
          /* @__PURE__ */ jsx(
            "div",
            {
              style: {
                cursor: "pointer"
              },
              onClick: () => {
                window.location.href = route("home");
              },
              children: /* @__PURE__ */ jsx("h4", { className: "logo-text", children: "MP Course" })
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => setSidebarToggled(!sidebarToggled),
              className: "toggle-icon ms-auto",
              children: [
                " ",
                /* @__PURE__ */ jsx("i", { className: "bi bi-list" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("ul", { className: "metismenu ", id: "menu", children: [
          /* @__PURE__ */ jsx(
            "li",
            {
              className: ` ${route().current("instructor.dashboard") ? "mm-active" : ""}`,
              children: /* @__PURE__ */ jsxs(Link, { href: route("instructor.dashboard"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-speedometer" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Dashboard") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: ` ${route().current("instructor.courses") ? "mm-active" : ""}`,
              children: /* @__PURE__ */ jsxs(Link, { href: route("instructor.courses"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-book" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Kursus Saya") })
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "li",
            {
              className: ` ${route().current("instructor.payouts") ? "mm-active" : ""}`,
              children: /* @__PURE__ */ jsxs(Link, { href: route("instructor.payouts"), children: [
                /* @__PURE__ */ jsx("div", { className: "parent-icon", children: /* @__PURE__ */ jsx("i", { className: "bi bi-cash" }) }),
                /* @__PURE__ */ jsx("div", { className: "menu-title", children: __("Penarikan Dana") })
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function Instructor({ children }) {
  const [sidebarHovered, setSidebarHovered] = React.useState(false);
  const [sidebarToggled, setSidebarToggled] = React.useState(false);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `wrapper ${sidebarToggled ? "toggled" : ""} ${sidebarHovered ? "sidebar-hovered" : ""}`,
      children: [
        /* @__PURE__ */ jsx(Header$2, { sidebarToggled, setSidebarToggled }),
        /* @__PURE__ */ jsx(
          AsideInstructor,
          {
            setSidebarHovered,
            setSidebarToggled,
            sidebarHovered,
            sidebarToggled
          }
        ),
        /* @__PURE__ */ jsx("main", { className: "page-content", children })
      ]
    }
  );
}
function Courses$1({ filters, coursesdata }) {
  const [courses, setCourses] = React.useState(coursesdata.data);
  const [saveFilters, setSaveFilters] = React.useState(filters);
  const [loading, setLoading] = useState(false);
  const getData = (params) => {
    setCourses([]);
    router.reload({
      data: params,
      only: ["coursesdata", "filters"],
      onSuccess: (data2) => {
        setCourses(data2.props.coursesdata.data);
        setLoading(false);
      }
    });
  };
  const [showPopup, setShowPopup] = React.useState(false);
  const { data, setData, post, errors, processing, reset } = useForm({
    name: ""
  });
  const submit = (e) => {
    e.preventDefault();
    post(route("instructor.course.store"), {
      onSuccess: () => {
        reset();
        getData();
        setShowPopup(false);
      }
    });
  };
  useEffect(() => {
    if (saveFilters != filters) {
      setLoading(true);
      getData(saveFilters);
    }
  }, [saveFilters]);
  const search = useCallback(
    lodashExports.debounce((e) => {
      setSaveFilters({ ...saveFilters, search: e.target.value });
    }, 500),
    []
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Modal,
      {
        show: showPopup,
        onHide: () => setShowPopup(false),
        size: "lg",
        "aria-labelledby": "contained-modal-title-vcenter",
        centered: true,
        children: [
          /* @__PURE__ */ jsx(Modal.Header, { closeButton: true, children: /* @__PURE__ */ jsx(Modal.Title, { id: "contained-modal-title-vcenter", children: "Masukan Judul Sementara" }) }),
          /* @__PURE__ */ jsxs("form", { onSubmit: submit, children: [
            /* @__PURE__ */ jsx(Modal.Body, { children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "title", children: "Judul" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "name",
                  type: "text",
                  value: data.name,
                  onChange: (e) => setData("name", e.target.value),
                  className: "form-control",
                  id: "title"
                }
              )
            ] }) }) }),
            /* @__PURE__ */ jsxs(Modal.Footer, { children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  className: "btn btn-dark",
                  onClick: () => setShowPopup(false),
                  children: "Close"
                }
              ),
              /* @__PURE__ */ jsx("button", { type: "submit", className: "btn btn-primary", children: "Buat Kursus" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Courses", subpage: "Semua Kursus" }),
    /* @__PURE__ */ jsxs("div", { className: "card", children: [
      /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsxs("div", { className: "row align-items-center m-0", children: [
        /* @__PURE__ */ jsx("div", { className: "col-md-3 col-12 me-auto mb-md-0 mb-3", children: /* @__PURE__ */ jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              onChange: search,
              defaultValue: filters.search,
              type: "text",
              className: "form-control ",
              placeholder: "Search"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "input-group-btn", children: /* @__PURE__ */ jsx(
            "button",
            {
              className: "btn btn-default",
              type: "submit",
              children: /* @__PURE__ */ jsx("i", { className: "bi bi-search" })
            }
          ) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-md-2 col-6", children: /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              setShowPopup(true);
            },
            style: {
              width: "100%"
            },
            className: "btn  btn-sm btn-dark",
            children: "New Course"
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-md-2 col-6", children: /* @__PURE__ */ jsxs(
          "select",
          {
            onChange: (e) => {
              setSaveFilters({
                ...saveFilters,
                status: e.target.value
              });
            },
            defaultValue: filters.status,
            className: "form-select",
            children: [
              /* @__PURE__ */ jsx("option", { value: "all", children: "Semua Status" }),
              /* @__PURE__ */ jsx("option", { value: "draft", children: "Draft" }),
              /* @__PURE__ */ jsx("option", { value: "published", children: "Publish" }),
              /* @__PURE__ */ jsx("option", { value: "unpublished", children: "Unpublish/Ditolak" })
            ]
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsx("div", { className: "table-responsive", children: loading ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "row mt-4 p-4 spinnerwrapper", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin fa-3x fa-fw" }) }) }) : /* @__PURE__ */ jsx("table", { className: "table align-middle table-striped", children: /* @__PURE__ */ jsx("tbody", { children: courses.map((course, i) => /* @__PURE__ */ jsxs("tr", { keu: i, children: [
        /* @__PURE__ */ jsx("td", { className: "productlist", children: /* @__PURE__ */ jsxs(
          "a",
          {
            className: "d-flex align-items-center gap-2",
            href: "#",
            children: [
              /* @__PURE__ */ jsx("div", { className: "product-box", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: course.thumbnail ? course.thumbnail : "https://fastly.picsum.photos/id/7/640/480.jpg?hmac=l4w7VYmidtz4JdEW4PUw6-_ZpKuJlzgS62jgwR_JqV0",
                  alt: ""
                }
              ) }),
              /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h6", { className: "mb-0 product-title", children: course.name }) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
          "span",
          {
            className: `badge rounded-pill bg-${course.status == "published" ? "success" : "warning"}`,
            children: course.status
          }
        ) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("div", { className: "d-flex align-items-center gap-3 fs-6", children: /* @__PURE__ */ jsxs(
          Link,
          {
            className: "text-primary",
            href: route(
              "instructor.course.basics",
              course.id
            ),
            children: [
              /* @__PURE__ */ jsx("i", { className: "bi bi-eye-fill" }),
              " ",
              "Manage/Edit"
            ]
          }
        ) }) })
      ] })) }) }) }) })
    ] })
  ] });
}
Courses$1.layout = (page2) => /* @__PURE__ */ jsx(Instructor, { children: page2 });
const __vite_glob_0_38 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Courses$1
}, Symbol.toStringTag, { value: "Module" }));
function GrafikDashboard({ grafik }) {
  const {
    total_students,
    total_orders,
    total_income,
    course_avg_rating,
    course_reviews,
    ins_reviews,
    ins_avg_rating
  } = grafik;
  if (typeof window === void 0) {
    return null;
  }
  const convertarrayfrombackendtodatagraph = (array) => {
    let newarray = [];
    for (let i = 1; i <= 12; i++) {
      newarray.push(array[i]);
    }
    return newarray;
  };
  var options1 = {
    chart: {
      type: "line",
      height: 340,
      sparkline: {
        enabled: false
      }
    },
    dataLabels: {
      enabled: false
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        gradientToColors: ["#8f50ff"],
        shadeIntensity: 1,
        type: "vertical",
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100, 100, 100]
      }
    },
    colors: ["#8932ff", "#B9F3E4", "#FFB9E4", "#FFB9B9", "#B9B9FF", "#B9FFB9"],
    series: [
      {
        name: __("Transaksi"),
        data: convertarrayfrombackendtodatagraph(total_orders)
      },
      {
        name: __("Kursus Review"),
        data: convertarrayfrombackendtodatagraph(course_reviews)
      },
      {
        name: __("Instructor Review"),
        data: convertarrayfrombackendtodatagraph(ins_reviews)
      },
      {
        name: __("Rating Kursus"),
        data: convertarrayfrombackendtodatagraph(course_avg_rating)
      },
      {
        name: __("Rating Instructor"),
        data: convertarrayfrombackendtodatagraph(ins_avg_rating)
      }
    ],
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
      ]
    },
    plotOptions: {
      bar: {
        columnWidth: "20%",
        //endingShape: 'rounded',
        dataLabels: {
          position: "top"
          // top, center, bottom
        }
      }
    },
    grid: {
      show: true,
      borderColor: "rgba(66, 59, 116, 0.15)"
    },
    stroke: {
      width: 3.5,
      curve: "smooth",
      dashArray: [0]
    },
    tooltip: {
      theme: "dark",
      x: {
        show: false
      }
    }
  };
  return /* @__PURE__ */ jsx(_default, { options: options1, series: options1.series, type: "line" });
}
const __vite_glob_0_40 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: GrafikDashboard
}, Symbol.toStringTag, { value: "Module" }));
function Dashboard({ summary, grafik }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "row row-cols-1 row-cols-lg-4", children: [
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center justify-content-between mb-3", children: [
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsx("h5", { className: "mb-0", children: summary.total_income }),
            /* @__PURE__ */ jsxs("p", { className: "mb-0", children: [
              "Dari ",
              summary.total_orders,
              " Transaksi"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "fs-4", children: /* @__PURE__ */ jsx("i", { className: "bi bi-cup-hot" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { id: "chart5" })
      ] }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center justify-content-between mb-3", children: [
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsx("h5", { className: "mb-0", children: summary.total_students }),
            /* @__PURE__ */ jsx("p", { className: "mb-0", children: __("Peserta Kursus Anda") })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "fs-4", children: /* @__PURE__ */ jsx("i", { className: "bi bi-people" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { id: "chart2" })
      ] }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center justify-content-between mb-3", children: [
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsxs("h5", { className: "mb-0", children: [
              summary.course_reviews,
              " (",
              " ",
              summary.course_avg_rating,
              ")"
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mb-0", children: __("Review Kursus") })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "fs-4", children: /* @__PURE__ */ jsx("i", { className: "bi bi-star" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { id: "chart3" })
      ] }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col", children: /* @__PURE__ */ jsx("div", { className: "card rounded-4 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center justify-content-between mb-3", children: [
          /* @__PURE__ */ jsxs("div", { className: true, children: [
            /* @__PURE__ */ jsxs("h5", { className: "mb-0", children: [
              summary.instructor_reviews,
              " (",
              " ",
              summary.instructor_avg_rating,
              ")"
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "mb-0", children: [
              " ",
              __("Review Instruktur")
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "fs-4", children: /* @__PURE__ */ jsx("i", { className: "bi bi-star" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { id: "chart4" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "card rounded-4", children: /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
      /* @__PURE__ */ jsxs("div", { className: "d-flex align-items-center mb-3", children: [
        /* @__PURE__ */ jsx("h6", { className: "mb-0", children: "Grafik" }),
        /* @__PURE__ */ jsx("div", { className: "fs-5 ms-auto dropdown", children: /* @__PURE__ */ jsx(
          "div",
          {
            className: "dropdown-toggle dropdown-toggle-nocaret cursor-pointer",
            "data-bs-toggle": "dropdown",
            children: /* @__PURE__ */ jsx("i", { className: "bi bi-three-dots" })
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx(GrafikDashboard, { grafik })
    ] }) }) })
  ] });
}
Dashboard.layout = (page2) => /* @__PURE__ */ jsx(Instructor, { children: page2 });
const __vite_glob_0_39 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dashboard
}, Symbol.toStringTag, { value: "Module" }));
function Categories({ data, setData, categories }) {
  const [options, setOptions] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(data.category);
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  useEffect(() => {
    const options2 = categories.map((category) => ({
      value: category.id,
      label: category.name
    }));
    setOptions(options2);
  }, [categories]);
  useEffect(() => {
    setSelectedSubcategories([]);
    if (selectedCategory) {
      const selected = categories.find(
        (category) => category.id === selectedCategory
      );
      const subcategories = selected.children.map((subcategory) => ({
        value: subcategory.id,
        label: subcategory.name
      }));
      setSubCategories(subcategories);
    }
  }, [selectedCategory]);
  useEffect(() => {
    const value = data.subcategories.map((subcategory) => ({
      value: subcategory.id,
      label: subcategory.name
    }));
    console.log(value);
    setSelectedSubcategories(value);
  }, [data.subcategories]);
  const handleSubcategoreischanged = (value) => {
    setSelectedSubcategories(value);
    const crateIdAndNameFromValue = value.map((subcategory) => ({
      id: subcategory.value,
      name: subcategory.label
    }));
    setData((data2) => ({
      ...data2,
      subcategories: crateIdAndNameFromValue
    }));
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
      Select,
      {
        options,
        placeholder: "Pilih kategori",
        value: options.find(
          (option) => option.value === selectedCategory
        ),
        onChange: (value) => {
          setSelectedCategory(value.value);
          setData((data2) => ({
            ...data2,
            category: value.value
          }));
        }
      }
    ) }),
    /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
      Select,
      {
        options: subCategories,
        placeholder: "Pilih sub kategori",
        isMulti: true,
        onChange: handleSubcategoreischanged,
        value: selectedSubcategories
      }
    ) })
  ] });
}
function DynamicInput({
  col,
  errors,
  max = 4,
  min = 3,
  name,
  value = [""],
  setData,
  data
}) {
  const [values, setValues] = useState(value);
  useEffect(() => {
    if (values.length < min && value !== "") {
      setValues([...values, ""]);
    }
  }, [values]);
  const handleAddValue = () => {
    if (values.length < max) {
      setValues([...values, ""]);
    }
  };
  const handleRemoveValue = (index2) => {
    const newValues = values.filter((value2, i) => i !== index2);
    setValues(newValues);
    setData({ ...data, [name]: newValues });
  };
  const handleValueChange = (index2, value2) => {
    const newValues = values.map((v, i) => i === index2 ? value2 : v);
    setValues(newValues);
    setData({ ...data, [name]: newValues });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    values.map((value2, index2) => /* @__PURE__ */ jsxs("div", { className: `col-${col} dynamicinput`, children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          className: `input-form ${errors[name + "." + index2] && "has-error"}`,
          placeholder: name + " " + (index2 + 1),
          type: "text",
          value: value2,
          onChange: (e) => handleValueChange(index2, e.target.value)
        }
      ),
      index2 > min - 1 && /* @__PURE__ */ jsx(
        "button",
        {
          className: "btn-transparent btn-remove",
          onClick: () => handleRemoveValue(index2),
          children: /* @__PURE__ */ jsx("i", { className: "fas fa-times" })
        }
      ),
      errors[name + "." + index2] && /* @__PURE__ */ jsx("p", { className: "error abs", children: errors[name + "." + index2] })
    ] })),
    values.length < max && /* @__PURE__ */ jsxs(
      "button",
      {
        className: "btn btn-transparent ",
        onClick: handleAddValue,
        children: [
          /* @__PURE__ */ jsx("i", { className: "fas fa-plus" }),
          " ",
          name
        ]
      }
    )
  ] });
}
function _toConsumableArray$1(arr) {
  return _arrayWithoutHoles$1(arr) || _iterableToArray$1(arr) || _unsupportedIterableToArray$1(arr) || _nonIterableSpread$1();
}
function _nonIterableSpread$1() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray$1(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null)
    return Array.from(iter);
}
function _arrayWithoutHoles$1(arr) {
  if (Array.isArray(arr))
    return _arrayLikeToArray$1(arr);
}
function ownKeys$1(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    enumerableOnly && (symbols = symbols.filter(function(sym) {
      return Object.getOwnPropertyDescriptor(object, sym).enumerable;
    })), keys.push.apply(keys, symbols);
  }
  return keys;
}
function _objectSpread$1(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = null != arguments[i] ? arguments[i] : {};
    i % 2 ? ownKeys$1(Object(source), true).forEach(function(key) {
      _defineProperty$1(target, key, source[key]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys$1(Object(source)).forEach(function(key) {
      Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
    });
  }
  return target;
}
function _defineProperty$1(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
  } else {
    obj[key] = value;
  }
  return obj;
}
function _slicedToArray$1(arr, i) {
  return _arrayWithHoles$1(arr) || _iterableToArrayLimit$1(arr, i) || _unsupportedIterableToArray$1(arr, i) || _nonIterableRest$1();
}
function _nonIterableRest$1() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$1(o, minLen) {
  if (!o)
    return;
  if (typeof o === "string")
    return _arrayLikeToArray$1(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor)
    n = o.constructor.name;
  if (n === "Map" || n === "Set")
    return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
    return _arrayLikeToArray$1(o, minLen);
}
function _arrayLikeToArray$1(arr, len) {
  if (len == null || len > arr.length)
    len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) {
    arr2[i] = arr[i];
  }
  return arr2;
}
function _iterableToArrayLimit$1(arr, i) {
  var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
  if (_i == null)
    return;
  var _arr = [];
  var _n = true;
  var _d = false;
  var _s, _e;
  try {
    for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
      _arr.push(_s.value);
      if (i && _arr.length === i)
        break;
    }
  } catch (err) {
    _d = true;
    _e = err;
  } finally {
    try {
      if (!_n && _i["return"] != null)
        _i["return"]();
    } finally {
      if (_d)
        throw _e;
    }
  }
  return _arr;
}
function _arrayWithHoles$1(arr) {
  if (Array.isArray(arr))
    return arr;
}
var FILE_INVALID_TYPE = "file-invalid-type";
var FILE_TOO_LARGE = "file-too-large";
var FILE_TOO_SMALL = "file-too-small";
var TOO_MANY_FILES = "too-many-files";
var getInvalidTypeRejectionErr = function getInvalidTypeRejectionErr2(accept) {
  accept = Array.isArray(accept) && accept.length === 1 ? accept[0] : accept;
  var messageSuffix = Array.isArray(accept) ? "one of ".concat(accept.join(", ")) : accept;
  return {
    code: FILE_INVALID_TYPE,
    message: "File type must be ".concat(messageSuffix)
  };
};
var getTooLargeRejectionErr = function getTooLargeRejectionErr2(maxSize) {
  return {
    code: FILE_TOO_LARGE,
    message: "File is larger than ".concat(maxSize, " ").concat(maxSize === 1 ? "byte" : "bytes")
  };
};
var getTooSmallRejectionErr = function getTooSmallRejectionErr2(minSize) {
  return {
    code: FILE_TOO_SMALL,
    message: "File is smaller than ".concat(minSize, " ").concat(minSize === 1 ? "byte" : "bytes")
  };
};
var TOO_MANY_FILES_REJECTION = {
  code: TOO_MANY_FILES,
  message: "Too many files"
};
function fileAccepted(file, accept) {
  var isAcceptable = file.type === "application/x-moz-file" || accepts(file, accept);
  return [isAcceptable, isAcceptable ? null : getInvalidTypeRejectionErr(accept)];
}
function fileMatchSize(file, minSize, maxSize) {
  if (isDefined(file.size)) {
    if (isDefined(minSize) && isDefined(maxSize)) {
      if (file.size > maxSize)
        return [false, getTooLargeRejectionErr(maxSize)];
      if (file.size < minSize)
        return [false, getTooSmallRejectionErr(minSize)];
    } else if (isDefined(minSize) && file.size < minSize)
      return [false, getTooSmallRejectionErr(minSize)];
    else if (isDefined(maxSize) && file.size > maxSize)
      return [false, getTooLargeRejectionErr(maxSize)];
  }
  return [true, null];
}
function isDefined(value) {
  return value !== void 0 && value !== null;
}
function allFilesAccepted(_ref) {
  var files = _ref.files, accept = _ref.accept, minSize = _ref.minSize, maxSize = _ref.maxSize, multiple = _ref.multiple, maxFiles = _ref.maxFiles, validator = _ref.validator;
  if (!multiple && files.length > 1 || multiple && maxFiles >= 1 && files.length > maxFiles) {
    return false;
  }
  return files.every(function(file) {
    var _fileAccepted = fileAccepted(file, accept), _fileAccepted2 = _slicedToArray$1(_fileAccepted, 1), accepted = _fileAccepted2[0];
    var _fileMatchSize = fileMatchSize(file, minSize, maxSize), _fileMatchSize2 = _slicedToArray$1(_fileMatchSize, 1), sizeMatch = _fileMatchSize2[0];
    var customErrors = validator ? validator(file) : null;
    return accepted && sizeMatch && !customErrors;
  });
}
function isPropagationStopped(event) {
  if (typeof event.isPropagationStopped === "function") {
    return event.isPropagationStopped();
  } else if (typeof event.cancelBubble !== "undefined") {
    return event.cancelBubble;
  }
  return false;
}
function isEvtWithFiles(event) {
  if (!event.dataTransfer) {
    return !!event.target && !!event.target.files;
  }
  return Array.prototype.some.call(event.dataTransfer.types, function(type) {
    return type === "Files" || type === "application/x-moz-file";
  });
}
function onDocumentDragOver(event) {
  event.preventDefault();
}
function isIe(userAgent) {
  return userAgent.indexOf("MSIE") !== -1 || userAgent.indexOf("Trident/") !== -1;
}
function isEdge(userAgent) {
  return userAgent.indexOf("Edge/") !== -1;
}
function isIeOrEdge() {
  var userAgent = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.navigator.userAgent;
  return isIe(userAgent) || isEdge(userAgent);
}
function composeEventHandlers() {
  for (var _len = arguments.length, fns = new Array(_len), _key = 0; _key < _len; _key++) {
    fns[_key] = arguments[_key];
  }
  return function(event) {
    for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      args[_key2 - 1] = arguments[_key2];
    }
    return fns.some(function(fn) {
      if (!isPropagationStopped(event) && fn) {
        fn.apply(void 0, [event].concat(args));
      }
      return isPropagationStopped(event);
    });
  };
}
function canUseFileSystemAccessAPI() {
  return "showOpenFilePicker" in window;
}
function pickerOptionsFromAccept(accept) {
  if (isDefined(accept)) {
    var acceptForPicker = Object.entries(accept).filter(function(_ref2) {
      var _ref3 = _slicedToArray$1(_ref2, 2), mimeType = _ref3[0], ext = _ref3[1];
      var ok = true;
      if (!isMIMEType(mimeType)) {
        console.warn('Skipped "'.concat(mimeType, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.'));
        ok = false;
      }
      if (!Array.isArray(ext) || !ext.every(isExt)) {
        console.warn('Skipped "'.concat(mimeType, '" because an invalid file extension was provided.'));
        ok = false;
      }
      return ok;
    }).reduce(function(agg, _ref4) {
      var _ref5 = _slicedToArray$1(_ref4, 2), mimeType = _ref5[0], ext = _ref5[1];
      return _objectSpread$1(_objectSpread$1({}, agg), {}, _defineProperty$1({}, mimeType, ext));
    }, {});
    return [{
      // description is required due to https://crbug.com/1264708
      description: "Files",
      accept: acceptForPicker
    }];
  }
  return accept;
}
function acceptPropAsAcceptAttr(accept) {
  if (isDefined(accept)) {
    return Object.entries(accept).reduce(function(a, _ref6) {
      var _ref7 = _slicedToArray$1(_ref6, 2), mimeType = _ref7[0], ext = _ref7[1];
      return [].concat(_toConsumableArray$1(a), [mimeType], _toConsumableArray$1(ext));
    }, []).filter(function(v) {
      return isMIMEType(v) || isExt(v);
    }).join(",");
  }
  return void 0;
}
function isAbort(v) {
  return v instanceof DOMException && (v.name === "AbortError" || v.code === v.ABORT_ERR);
}
function isSecurityError(v) {
  return v instanceof DOMException && (v.name === "SecurityError" || v.code === v.SECURITY_ERR);
}
function isMIMEType(v) {
  return v === "audio/*" || v === "video/*" || v === "image/*" || v === "text/*" || /\w+\/[-+.\w]+/g.test(v);
}
function isExt(v) {
  return /^.*\.[\w]+$/.test(v);
}
var _excluded = ["children"], _excluded2 = ["open"], _excluded3 = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"], _excluded4 = ["refKey", "onChange", "onClick"];
function _toConsumableArray(arr) {
  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null)
    return Array.from(iter);
}
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr))
    return _arrayLikeToArray(arr);
}
function _slicedToArray(arr, i) {
  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o)
    return;
  if (typeof o === "string")
    return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor)
    n = o.constructor.name;
  if (n === "Map" || n === "Set")
    return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
    return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length)
    len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) {
    arr2[i] = arr[i];
  }
  return arr2;
}
function _iterableToArrayLimit(arr, i) {
  var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
  if (_i == null)
    return;
  var _arr = [];
  var _n = true;
  var _d = false;
  var _s, _e;
  try {
    for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
      _arr.push(_s.value);
      if (i && _arr.length === i)
        break;
    }
  } catch (err) {
    _d = true;
    _e = err;
  } finally {
    try {
      if (!_n && _i["return"] != null)
        _i["return"]();
    } finally {
      if (_d)
        throw _e;
    }
  }
  return _arr;
}
function _arrayWithHoles(arr) {
  if (Array.isArray(arr))
    return arr;
}
function ownKeys(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    enumerableOnly && (symbols = symbols.filter(function(sym) {
      return Object.getOwnPropertyDescriptor(object, sym).enumerable;
    })), keys.push.apply(keys, symbols);
  }
  return keys;
}
function _objectSpread(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = null != arguments[i] ? arguments[i] : {};
    i % 2 ? ownKeys(Object(source), true).forEach(function(key) {
      _defineProperty(target, key, source[key]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function(key) {
      Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
    });
  }
  return target;
}
function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
  } else {
    obj[key] = value;
  }
  return obj;
}
function _objectWithoutProperties(source, excluded) {
  if (source == null)
    return {};
  var target = _objectWithoutPropertiesLoose(source, excluded);
  var key, i;
  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
    for (i = 0; i < sourceSymbolKeys.length; i++) {
      key = sourceSymbolKeys[i];
      if (excluded.indexOf(key) >= 0)
        continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key))
        continue;
      target[key] = source[key];
    }
  }
  return target;
}
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null)
    return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0)
      continue;
    target[key] = source[key];
  }
  return target;
}
var Dropzone = /* @__PURE__ */ forwardRef(function(_ref, ref) {
  var children = _ref.children, params = _objectWithoutProperties(_ref, _excluded);
  var _useDropzone = useDropzone(params), open = _useDropzone.open, props = _objectWithoutProperties(_useDropzone, _excluded2);
  useImperativeHandle(ref, function() {
    return {
      open
    };
  }, [open]);
  return /* @__PURE__ */ React.createElement(Fragment$1, null, children(_objectSpread(_objectSpread({}, props), {}, {
    open
  })));
});
Dropzone.displayName = "Dropzone";
var defaultProps = {
  disabled: false,
  getFilesFromEvent: fromEvent,
  maxSize: Infinity,
  minSize: 0,
  multiple: true,
  maxFiles: 0,
  preventDropOnDocument: true,
  noClick: false,
  noKeyboard: false,
  noDrag: false,
  noDragEventsBubbling: false,
  validator: null,
  useFsAccessApi: true,
  autoFocus: false
};
Dropzone.defaultProps = defaultProps;
Dropzone.propTypes = {
  /**
   * Render function that exposes the dropzone state and prop getter fns
   *
   * @param {object} params
   * @param {Function} params.getRootProps Returns the props you should apply to the root drop container you render
   * @param {Function} params.getInputProps Returns the props you should apply to hidden file input you render
   * @param {Function} params.open Open the native file selection dialog
   * @param {boolean} params.isFocused Dropzone area is in focus
   * @param {boolean} params.isFileDialogActive File dialog is opened
   * @param {boolean} params.isDragActive Active drag is in progress
   * @param {boolean} params.isDragAccept Dragged files are accepted
   * @param {boolean} params.isDragReject Some dragged files are rejected
   * @param {File[]} params.acceptedFiles Accepted files
   * @param {FileRejection[]} params.fileRejections Rejected files and why they were rejected
   */
  children: PropTypes.func,
  /**
   * Set accepted file types.
   * Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
   * Keep in mind that mime type determination is not reliable across platforms. CSV files,
   * for example, are reported as text/plain under macOS but as application/vnd.ms-excel under
   * Windows. In some cases there might not be a mime type set at all (https://github.com/react-dropzone/react-dropzone/issues/276).
   */
  accept: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.string)),
  /**
   * Allow drag 'n' drop (or selection from the file dialog) of multiple files
   */
  multiple: PropTypes.bool,
  /**
   * If false, allow dropped items to take over the current browser window
   */
  preventDropOnDocument: PropTypes.bool,
  /**
   * If true, disables click to open the native file selection dialog
   */
  noClick: PropTypes.bool,
  /**
   * If true, disables SPACE/ENTER to open the native file selection dialog.
   * Note that it also stops tracking the focus state.
   */
  noKeyboard: PropTypes.bool,
  /**
   * If true, disables drag 'n' drop
   */
  noDrag: PropTypes.bool,
  /**
   * If true, stops drag event propagation to parents
   */
  noDragEventsBubbling: PropTypes.bool,
  /**
   * Minimum file size (in bytes)
   */
  minSize: PropTypes.number,
  /**
   * Maximum file size (in bytes)
   */
  maxSize: PropTypes.number,
  /**
   * Maximum accepted number of files
   * The default value is 0 which means there is no limitation to how many files are accepted.
   */
  maxFiles: PropTypes.number,
  /**
   * Enable/disable the dropzone
   */
  disabled: PropTypes.bool,
  /**
   * Use this to provide a custom file aggregator
   *
   * @param {(DragEvent|Event)} event A drag event or input change event (if files were selected via the file dialog)
   */
  getFilesFromEvent: PropTypes.func,
  /**
   * Cb for when closing the file dialog with no selection
   */
  onFileDialogCancel: PropTypes.func,
  /**
   * Cb for when opening the file dialog
   */
  onFileDialogOpen: PropTypes.func,
  /**
   * Set to true to use the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API
   * to open the file picker instead of using an `<input type="file">` click event.
   */
  useFsAccessApi: PropTypes.bool,
  /**
   * Set to true to focus the root element on render
   */
  autoFocus: PropTypes.bool,
  /**
   * Cb for when the `dragenter` event occurs.
   *
   * @param {DragEvent} event
   */
  onDragEnter: PropTypes.func,
  /**
   * Cb for when the `dragleave` event occurs
   *
   * @param {DragEvent} event
   */
  onDragLeave: PropTypes.func,
  /**
   * Cb for when the `dragover` event occurs
   *
   * @param {DragEvent} event
   */
  onDragOver: PropTypes.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that this callback is invoked after the `getFilesFromEvent` callback is done.
   *
   * Files are accepted or rejected based on the `accept`, `multiple`, `minSize` and `maxSize` props.
   * `accept` must be a valid [MIME type](http://www.iana.org/assignments/media-types/media-types.xhtml) according to [input element specification](https://www.w3.org/wiki/HTML/Elements/input/file) or a valid file extension.
   * If `multiple` is set to false and additional files are dropped,
   * all files besides the first will be rejected.
   * Any file which does not have a size in the [`minSize`, `maxSize`] range, will be rejected as well.
   *
   * Note that the `onDrop` callback will always be invoked regardless if the dropped files were accepted or rejected.
   * If you'd like to react to a specific scenario, use the `onDropAccepted`/`onDropRejected` props.
   *
   * `onDrop` will provide you with an array of [File](https://developer.mozilla.org/en-US/docs/Web/API/File) objects which you can then process and send to a server.
   * For example, with [SuperAgent](https://github.com/visionmedia/superagent) as a http/ajax library:
   *
   * ```js
   * function onDrop(acceptedFiles) {
   *   const req = request.post('/upload')
   *   acceptedFiles.forEach(file => {
   *     req.attach(file.name, file)
   *   })
   *   req.end(callback)
   * }
   * ```
   *
   * @param {File[]} acceptedFiles
   * @param {FileRejection[]} fileRejections
   * @param {(DragEvent|Event)} event A drag event or input change event (if files were selected via the file dialog)
   */
  onDrop: PropTypes.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are accepted, this callback is not invoked.
   *
   * @param {File[]} files
   * @param {(DragEvent|Event)} event
   */
  onDropAccepted: PropTypes.func,
  /**
   * Cb for when the `drop` event occurs.
   * Note that if no files are rejected, this callback is not invoked.
   *
   * @param {FileRejection[]} fileRejections
   * @param {(DragEvent|Event)} event
   */
  onDropRejected: PropTypes.func,
  /**
   * Cb for when there's some error from any of the promises.
   *
   * @param {Error} error
   */
  onError: PropTypes.func,
  /**
   * Custom validation function. It must return null if there's no errors.
   * @param {File} file
   * @returns {FileError|FileError[]|null}
   */
  validator: PropTypes.func
};
var initialState = {
  isFocused: false,
  isFileDialogActive: false,
  isDragActive: false,
  isDragAccept: false,
  isDragReject: false,
  acceptedFiles: [],
  fileRejections: []
};
function useDropzone() {
  var props = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  var _defaultProps$props = _objectSpread(_objectSpread({}, defaultProps), props), accept = _defaultProps$props.accept, disabled = _defaultProps$props.disabled, getFilesFromEvent = _defaultProps$props.getFilesFromEvent, maxSize = _defaultProps$props.maxSize, minSize = _defaultProps$props.minSize, multiple = _defaultProps$props.multiple, maxFiles = _defaultProps$props.maxFiles, onDragEnter = _defaultProps$props.onDragEnter, onDragLeave = _defaultProps$props.onDragLeave, onDragOver = _defaultProps$props.onDragOver, onDrop = _defaultProps$props.onDrop, onDropAccepted = _defaultProps$props.onDropAccepted, onDropRejected = _defaultProps$props.onDropRejected, onFileDialogCancel = _defaultProps$props.onFileDialogCancel, onFileDialogOpen = _defaultProps$props.onFileDialogOpen, useFsAccessApi = _defaultProps$props.useFsAccessApi, autoFocus = _defaultProps$props.autoFocus, preventDropOnDocument = _defaultProps$props.preventDropOnDocument, noClick = _defaultProps$props.noClick, noKeyboard = _defaultProps$props.noKeyboard, noDrag = _defaultProps$props.noDrag, noDragEventsBubbling = _defaultProps$props.noDragEventsBubbling, onError = _defaultProps$props.onError, validator = _defaultProps$props.validator;
  var acceptAttr = useMemo(function() {
    return acceptPropAsAcceptAttr(accept);
  }, [accept]);
  var pickerTypes = useMemo(function() {
    return pickerOptionsFromAccept(accept);
  }, [accept]);
  var onFileDialogOpenCb = useMemo(function() {
    return typeof onFileDialogOpen === "function" ? onFileDialogOpen : noop;
  }, [onFileDialogOpen]);
  var onFileDialogCancelCb = useMemo(function() {
    return typeof onFileDialogCancel === "function" ? onFileDialogCancel : noop;
  }, [onFileDialogCancel]);
  var rootRef = useRef(null);
  var inputRef = useRef(null);
  var _useReducer = useReducer(reducer, initialState), _useReducer2 = _slicedToArray(_useReducer, 2), state = _useReducer2[0], dispatch = _useReducer2[1];
  var isFocused = state.isFocused, isFileDialogActive = state.isFileDialogActive;
  var fsAccessApiWorksRef = useRef(typeof window !== "undefined" && window.isSecureContext && useFsAccessApi && canUseFileSystemAccessAPI());
  var onWindowFocus = function onWindowFocus2() {
    if (!fsAccessApiWorksRef.current && isFileDialogActive) {
      setTimeout(function() {
        if (inputRef.current) {
          var files = inputRef.current.files;
          if (!files.length) {
            dispatch({
              type: "closeDialog"
            });
            onFileDialogCancelCb();
          }
        }
      }, 300);
    }
  };
  useEffect(function() {
    window.addEventListener("focus", onWindowFocus, false);
    return function() {
      window.removeEventListener("focus", onWindowFocus, false);
    };
  }, [inputRef, isFileDialogActive, onFileDialogCancelCb, fsAccessApiWorksRef]);
  var dragTargetsRef = useRef([]);
  var onDocumentDrop = function onDocumentDrop2(event) {
    if (rootRef.current && rootRef.current.contains(event.target)) {
      return;
    }
    event.preventDefault();
    dragTargetsRef.current = [];
  };
  useEffect(function() {
    if (preventDropOnDocument) {
      document.addEventListener("dragover", onDocumentDragOver, false);
      document.addEventListener("drop", onDocumentDrop, false);
    }
    return function() {
      if (preventDropOnDocument) {
        document.removeEventListener("dragover", onDocumentDragOver);
        document.removeEventListener("drop", onDocumentDrop);
      }
    };
  }, [rootRef, preventDropOnDocument]);
  useEffect(function() {
    if (!disabled && autoFocus && rootRef.current) {
      rootRef.current.focus();
    }
    return function() {
    };
  }, [rootRef, autoFocus, disabled]);
  var onErrCb = useCallback(function(e) {
    if (onError) {
      onError(e);
    } else {
      console.error(e);
    }
  }, [onError]);
  var onDragEnterCb = useCallback(function(event) {
    event.preventDefault();
    event.persist();
    stopPropagation(event);
    dragTargetsRef.current = [].concat(_toConsumableArray(dragTargetsRef.current), [event.target]);
    if (isEvtWithFiles(event)) {
      Promise.resolve(getFilesFromEvent(event)).then(function(files) {
        if (isPropagationStopped(event) && !noDragEventsBubbling) {
          return;
        }
        var fileCount = files.length;
        var isDragAccept = fileCount > 0 && allFilesAccepted({
          files,
          accept: acceptAttr,
          minSize,
          maxSize,
          multiple,
          maxFiles,
          validator
        });
        var isDragReject = fileCount > 0 && !isDragAccept;
        dispatch({
          isDragAccept,
          isDragReject,
          isDragActive: true,
          type: "setDraggedFiles"
        });
        if (onDragEnter) {
          onDragEnter(event);
        }
      }).catch(function(e) {
        return onErrCb(e);
      });
    }
  }, [getFilesFromEvent, onDragEnter, onErrCb, noDragEventsBubbling, acceptAttr, minSize, maxSize, multiple, maxFiles, validator]);
  var onDragOverCb = useCallback(function(event) {
    event.preventDefault();
    event.persist();
    stopPropagation(event);
    var hasFiles = isEvtWithFiles(event);
    if (hasFiles && event.dataTransfer) {
      try {
        event.dataTransfer.dropEffect = "copy";
      } catch (_unused) {
      }
    }
    if (hasFiles && onDragOver) {
      onDragOver(event);
    }
    return false;
  }, [onDragOver, noDragEventsBubbling]);
  var onDragLeaveCb = useCallback(function(event) {
    event.preventDefault();
    event.persist();
    stopPropagation(event);
    var targets = dragTargetsRef.current.filter(function(target) {
      return rootRef.current && rootRef.current.contains(target);
    });
    var targetIdx = targets.indexOf(event.target);
    if (targetIdx !== -1) {
      targets.splice(targetIdx, 1);
    }
    dragTargetsRef.current = targets;
    if (targets.length > 0) {
      return;
    }
    dispatch({
      type: "setDraggedFiles",
      isDragActive: false,
      isDragAccept: false,
      isDragReject: false
    });
    if (isEvtWithFiles(event) && onDragLeave) {
      onDragLeave(event);
    }
  }, [rootRef, onDragLeave, noDragEventsBubbling]);
  var setFiles = useCallback(function(files, event) {
    var acceptedFiles = [];
    var fileRejections = [];
    files.forEach(function(file) {
      var _fileAccepted = fileAccepted(file, acceptAttr), _fileAccepted2 = _slicedToArray(_fileAccepted, 2), accepted = _fileAccepted2[0], acceptError = _fileAccepted2[1];
      var _fileMatchSize = fileMatchSize(file, minSize, maxSize), _fileMatchSize2 = _slicedToArray(_fileMatchSize, 2), sizeMatch = _fileMatchSize2[0], sizeError = _fileMatchSize2[1];
      var customErrors = validator ? validator(file) : null;
      if (accepted && sizeMatch && !customErrors) {
        acceptedFiles.push(file);
      } else {
        var errors = [acceptError, sizeError];
        if (customErrors) {
          errors = errors.concat(customErrors);
        }
        fileRejections.push({
          file,
          errors: errors.filter(function(e) {
            return e;
          })
        });
      }
    });
    if (!multiple && acceptedFiles.length > 1 || multiple && maxFiles >= 1 && acceptedFiles.length > maxFiles) {
      acceptedFiles.forEach(function(file) {
        fileRejections.push({
          file,
          errors: [TOO_MANY_FILES_REJECTION]
        });
      });
      acceptedFiles.splice(0);
    }
    dispatch({
      acceptedFiles,
      fileRejections,
      type: "setFiles"
    });
    if (onDrop) {
      onDrop(acceptedFiles, fileRejections, event);
    }
    if (fileRejections.length > 0 && onDropRejected) {
      onDropRejected(fileRejections, event);
    }
    if (acceptedFiles.length > 0 && onDropAccepted) {
      onDropAccepted(acceptedFiles, event);
    }
  }, [dispatch, multiple, acceptAttr, minSize, maxSize, maxFiles, onDrop, onDropAccepted, onDropRejected, validator]);
  var onDropCb = useCallback(function(event) {
    event.preventDefault();
    event.persist();
    stopPropagation(event);
    dragTargetsRef.current = [];
    if (isEvtWithFiles(event)) {
      Promise.resolve(getFilesFromEvent(event)).then(function(files) {
        if (isPropagationStopped(event) && !noDragEventsBubbling) {
          return;
        }
        setFiles(files, event);
      }).catch(function(e) {
        return onErrCb(e);
      });
    }
    dispatch({
      type: "reset"
    });
  }, [getFilesFromEvent, setFiles, onErrCb, noDragEventsBubbling]);
  var openFileDialog = useCallback(function() {
    if (fsAccessApiWorksRef.current) {
      dispatch({
        type: "openDialog"
      });
      onFileDialogOpenCb();
      var opts = {
        multiple,
        types: pickerTypes
      };
      window.showOpenFilePicker(opts).then(function(handles) {
        return getFilesFromEvent(handles);
      }).then(function(files) {
        setFiles(files, null);
        dispatch({
          type: "closeDialog"
        });
      }).catch(function(e) {
        if (isAbort(e)) {
          onFileDialogCancelCb(e);
          dispatch({
            type: "closeDialog"
          });
        } else if (isSecurityError(e)) {
          fsAccessApiWorksRef.current = false;
          if (inputRef.current) {
            inputRef.current.value = null;
            inputRef.current.click();
          } else {
            onErrCb(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."));
          }
        } else {
          onErrCb(e);
        }
      });
      return;
    }
    if (inputRef.current) {
      dispatch({
        type: "openDialog"
      });
      onFileDialogOpenCb();
      inputRef.current.value = null;
      inputRef.current.click();
    }
  }, [dispatch, onFileDialogOpenCb, onFileDialogCancelCb, useFsAccessApi, setFiles, onErrCb, pickerTypes, multiple]);
  var onKeyDownCb = useCallback(function(event) {
    if (!rootRef.current || !rootRef.current.isEqualNode(event.target)) {
      return;
    }
    if (event.key === " " || event.key === "Enter" || event.keyCode === 32 || event.keyCode === 13) {
      event.preventDefault();
      openFileDialog();
    }
  }, [rootRef, openFileDialog]);
  var onFocusCb = useCallback(function() {
    dispatch({
      type: "focus"
    });
  }, []);
  var onBlurCb = useCallback(function() {
    dispatch({
      type: "blur"
    });
  }, []);
  var onClickCb = useCallback(function() {
    if (noClick) {
      return;
    }
    if (isIeOrEdge()) {
      setTimeout(openFileDialog, 0);
    } else {
      openFileDialog();
    }
  }, [noClick, openFileDialog]);
  var composeHandler = function composeHandler2(fn) {
    return disabled ? null : fn;
  };
  var composeKeyboardHandler = function composeKeyboardHandler2(fn) {
    return noKeyboard ? null : composeHandler(fn);
  };
  var composeDragHandler = function composeDragHandler2(fn) {
    return noDrag ? null : composeHandler(fn);
  };
  var stopPropagation = function stopPropagation2(event) {
    if (noDragEventsBubbling) {
      event.stopPropagation();
    }
  };
  var getRootProps = useMemo(function() {
    return function() {
      var _ref2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, _ref2$refKey = _ref2.refKey, refKey = _ref2$refKey === void 0 ? "ref" : _ref2$refKey, role = _ref2.role, onKeyDown = _ref2.onKeyDown, onFocus = _ref2.onFocus, onBlur = _ref2.onBlur, onClick = _ref2.onClick, onDragEnter2 = _ref2.onDragEnter, onDragOver2 = _ref2.onDragOver, onDragLeave2 = _ref2.onDragLeave, onDrop2 = _ref2.onDrop, rest = _objectWithoutProperties(_ref2, _excluded3);
      return _objectSpread(_objectSpread(_defineProperty({
        onKeyDown: composeKeyboardHandler(composeEventHandlers(onKeyDown, onKeyDownCb)),
        onFocus: composeKeyboardHandler(composeEventHandlers(onFocus, onFocusCb)),
        onBlur: composeKeyboardHandler(composeEventHandlers(onBlur, onBlurCb)),
        onClick: composeHandler(composeEventHandlers(onClick, onClickCb)),
        onDragEnter: composeDragHandler(composeEventHandlers(onDragEnter2, onDragEnterCb)),
        onDragOver: composeDragHandler(composeEventHandlers(onDragOver2, onDragOverCb)),
        onDragLeave: composeDragHandler(composeEventHandlers(onDragLeave2, onDragLeaveCb)),
        onDrop: composeDragHandler(composeEventHandlers(onDrop2, onDropCb)),
        role: typeof role === "string" && role !== "" ? role : "presentation"
      }, refKey, rootRef), !disabled && !noKeyboard ? {
        tabIndex: 0
      } : {}), rest);
    };
  }, [rootRef, onKeyDownCb, onFocusCb, onBlurCb, onClickCb, onDragEnterCb, onDragOverCb, onDragLeaveCb, onDropCb, noKeyboard, noDrag, disabled]);
  var onInputElementClick = useCallback(function(event) {
    event.stopPropagation();
  }, []);
  var getInputProps = useMemo(function() {
    return function() {
      var _ref3 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, _ref3$refKey = _ref3.refKey, refKey = _ref3$refKey === void 0 ? "ref" : _ref3$refKey, onChange = _ref3.onChange, onClick = _ref3.onClick, rest = _objectWithoutProperties(_ref3, _excluded4);
      var inputProps = _defineProperty({
        accept: acceptAttr,
        multiple,
        type: "file",
        style: {
          display: "none"
        },
        onChange: composeHandler(composeEventHandlers(onChange, onDropCb)),
        onClick: composeHandler(composeEventHandlers(onClick, onInputElementClick)),
        tabIndex: -1
      }, refKey, inputRef);
      return _objectSpread(_objectSpread({}, inputProps), rest);
    };
  }, [inputRef, accept, multiple, onDropCb, disabled]);
  return _objectSpread(_objectSpread({}, state), {}, {
    isFocused: isFocused && !disabled,
    getRootProps,
    getInputProps,
    rootRef,
    inputRef,
    open: composeHandler(openFileDialog)
  });
}
function reducer(state, action) {
  switch (action.type) {
    case "focus":
      return _objectSpread(_objectSpread({}, state), {}, {
        isFocused: true
      });
    case "blur":
      return _objectSpread(_objectSpread({}, state), {}, {
        isFocused: false
      });
    case "openDialog":
      return _objectSpread(_objectSpread({}, initialState), {}, {
        isFileDialogActive: true
      });
    case "closeDialog":
      return _objectSpread(_objectSpread({}, state), {}, {
        isFileDialogActive: false
      });
    case "setDraggedFiles":
      return _objectSpread(_objectSpread({}, state), {}, {
        isDragActive: action.isDragActive,
        isDragAccept: action.isDragAccept,
        isDragReject: action.isDragReject
      });
    case "setFiles":
      return _objectSpread(_objectSpread({}, state), {}, {
        acceptedFiles: action.acceptedFiles,
        fileRejections: action.fileRejections
      });
    case "reset":
      return _objectSpread({}, initialState);
    default:
      return state;
  }
}
function noop() {
}
function validation$2(file) {
  if (file.type != "image/jpg" && file.type != "image/jpeg" && file.type != "image/png") {
    return {
      code: "file-type-not-allowed",
      message: "File type not allowed"
    };
  }
  if (file.size > 1e6) {
    return {
      code: "file-too-large",
      message: "File is too large"
    };
  }
  return null;
}
function Thumbnail({ data, setData }) {
  const [image, setImage] = useState(data.old_thumbnail);
  const { getInputProps, getRootProps, fileRejections } = useDropzone({
    accept: "image/jpg, image/jpeg, image/png",
    validator: validation$2,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setImage(URL.createObjectURL(file));
      setData({ ...data, thumbnail: file });
    }
  });
  useEffect(() => {
    if (fileRejections.length > 0) {
      let message = fileRejections[0].errors[0].message;
      toast.error(message);
    }
  }, [fileRejections]);
  return /* @__PURE__ */ jsxs("div", { ...getRootProps({ className: "dropzone" }), className: "row", children: [
    /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx("img", { className: "thumbnail-preview", src: image, alt: "" }) }),
    /* @__PURE__ */ jsxs("div", { className: "col-6", children: [
      /* @__PURE__ */ jsx("p", { children: "Your promo video is a quick and compelling way for students to preview what they’ll learn in your course. Students considering your course are more likely to enroll if your promo video is well-made. Learn how to make your promo video awesome!" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          ...getInputProps({ style: { display: "block" } }),
          accept: "image/*",
          id: "thumbnail",
          type: "file",
          className: "input-form"
        }
      )
    ] })
  ] });
}
function Aside({ course }) {
  const [isBasicFilled, setIsBasicFilled] = React.useState(false);
  useEffect(() => {
    if (course.name && course.details && course.about && course.thumbnail && course.category_id && course.subcategories.length > 0 && course.level && course.language && course.requirements.length > 0 && course.will_learn.length > 0) {
      setIsBasicFilled(true);
    }
  }, [course]);
  return /* @__PURE__ */ jsxs("aside", { className: "sidebar-menu ", children: [
    /* @__PURE__ */ jsx("h5", { className: "text-bold", children: "Kelola kursus anda" }),
    /* @__PURE__ */ jsxs("ul", { className: "list-menu", children: [
      /* @__PURE__ */ jsx(
        "li",
        {
          className: route().current() == "instructor.course.basics" ? "active" : "",
          children: /* @__PURE__ */ jsxs(Link, { href: route("instructor.course.basics", course.id), children: [
            isBasicFilled ? /* @__PURE__ */ jsx("i", { className: "fas fa-check-circle" }) : /* @__PURE__ */ jsx("i", { className: "far fa-circle" }),
            " ",
            "Basic"
          ] })
        }
      ),
      /* @__PURE__ */ jsx(
        "li",
        {
          className: route().current() == "instructor.course.contents" ? "active" : "",
          children: /* @__PURE__ */ jsxs(Link, { href: route("instructor.course.contents", course.id), children: [
            /* @__PURE__ */ jsx("i", { className: "fas fa-angle-right" }),
            " ",
            __("Konten Video")
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => {
          router.post(
            route("instructor.course.request_review", course.id)
          );
        },
        disabled: !isBasicFilled || course.status == "published",
        className: "btn btn-dark mt-4",
        children: [
          " ",
          "Kirim untuk ditinjau"
        ]
      }
    )
  ] });
}
const managecourse = "";
function Header({
  course,
  processing,
  submit,
  duration,
  data,
  oldData,
  hideButton = false
}) {
  return /* @__PURE__ */ jsxs("header", { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { className: "left", children: [
      /* @__PURE__ */ jsxs("a", { href: route("instructor.courses"), children: [
        /* @__PURE__ */ jsx("i", { className: "fas fa-arrow-left" }),
        " Kembali ke kursus"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "course-title", children: course.data.name }),
      /* @__PURE__ */ jsx("button", { className: "status", children: course.data.status }),
      /* @__PURE__ */ jsxs("p", { className: "duration", children: [
        duration,
        " ",
        __("Video telah di unggah")
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "right", children: [
      !hideButton && /* @__PURE__ */ jsx(
        "button",
        {
          onClick: submit,
          disabled: processing || data == oldData,
          className: "btn btn-dark",
          children: processing ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }),
            " ",
            __("Saving")
          ] }) : __("Simpan")
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: route("instructor.course.settings", course.data.id),
          className: "",
          children: /* @__PURE__ */ jsx("i", { className: "fas fa-cog" })
        }
      )
    ] })
  ] });
}
function Basic({ course, categories }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);
  const { data, setData, processing, errors, post } = useForm({
    name: course.data.name,
    details: course.data.details,
    about: course.data.about,
    language: course.data.language,
    level: course.data.level,
    category: course.data.category_id,
    subcategories: course.data.subcategories,
    requirements: course.data.requirements,
    old_thumbnail: course.data.thumbnail,
    thumbnail: null,
    will_learn: course.data.will_learn,
    price: course.data.price,
    discount: course.data.discount,
    discount_end: course.data.discount_end
  });
  const [oldData, setOldData] = useState(data);
  const onChange = (e) => {
    errors[e.target.name] && delete errors[e.target.name];
    setData(e.target.name, e.target.value);
  };
  const submit = (e) => {
    e.preventDefault();
    if (processing)
      return;
    post(route("instructor.course.basics.update", course.data.id), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Header, { data, oldData, course, processing, submit }),
    loading ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "row mt-4 p-4 spinnerwrapper", children: /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin fa-3x fa-fw" }) }) }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
      /* @__PURE__ */ jsx("button", { className: "toggle-menu", children: /* @__PURE__ */ jsx("i", { className: "fas fa-bars" }) }),
      /* @__PURE__ */ jsx(Aside, { course: course.data }),
      /* @__PURE__ */ jsxs("div", { className: "main-content", children: [
        /* @__PURE__ */ jsx("div", { className: "title", children: /* @__PURE__ */ jsx("h3", { children: "Informasi Kursus" }) }),
        /* @__PURE__ */ jsxs("div", { className: "contentt", children: [
          /* @__PURE__ */ jsx("p", { children: "Your course landing page is crucial to your success on Udemy. If it’s done right, it can also help you gain visibility in search engines like Google. As you complete this section, think about creating a compelling Course Landing Page that demonstrates why someone would want to enroll in your course. Learn more about creating your course landing page and course title standards." }),
          /* @__PURE__ */ jsxs("div", { className: "form-group mt-4", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "title", children: "Judul Kursus" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                onChange,
                name: "name",
                value: data.name,
                type: "text",
                className: `input-form ${errors.name && "has-error"}`
              }
            ),
            errors.name && /* @__PURE__ */ jsx("p", { className: "error", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "title", children: "Singkat Tentang Kursus" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                value: data.about,
                onChange,
                name: "about",
                rows: 4,
                className: `input-form ${errors.about && "has-error"}`
              }
            ),
            errors.about && /* @__PURE__ */ jsx("p", { className: "error", children: errors.about })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "form-group", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "title", children: "Deskripsi Kursus" }),
            /* @__PURE__ */ jsx(
              ReactQuill,
              {
                theme: "snow",
                onChange: (value) => setData({ ...data, details: value }),
                value: data.details,
                style: {
                  border: `${errors.details && "1px solid red"} `
                },
                modules: {
                  toolbar: [
                    ["bold", "italic", "underline"],
                    [
                      { list: "ordered" },
                      { list: "bullet" }
                    ],
                    ["blockquote", "code-block"]
                  ]
                },
                formats: [
                  "bold",
                  "italic",
                  "underline",
                  "blockquote",
                  "list",
                  "bullet",
                  "indent"
                ]
              }
            ),
            errors.details && /* @__PURE__ */ jsx("p", { className: "error", children: errors.details })
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "mt-4", htmlFor: "", children: [
            "Info",
            " "
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "form-group row", children: [
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsxs(
              "select",
              {
                className: "input-form",
                id: "bahasa",
                name: "language",
                onChange,
                value: data.language,
                children: [
                  /* @__PURE__ */ jsxs("option", { value: "", disabled: true, selected: true, children: [
                    " ",
                    "Pilih Bahasa"
                  ] }),
                  /* @__PURE__ */ jsx("option", { value: "Indonesia", children: "Bahasa Indonesia" }),
                  /* @__PURE__ */ jsx("option", { value: "Inggris", children: "Bahasa Inggris" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "col-6", children: [
              /* @__PURE__ */ jsxs(
                "select",
                {
                  className: `input-form ${errors.level && "has-error"}`,
                  name: "level",
                  onChange,
                  value: data.level,
                  id: "level",
                  children: [
                    /* @__PURE__ */ jsxs("option", { value: "", disabled: true, selected: true, children: [
                      " ",
                      "Pilih Level"
                    ] }),
                    /* @__PURE__ */ jsx("option", { value: "beginner", children: "Beginner" }),
                    /* @__PURE__ */ jsx("option", { value: "intermediate", children: "Intermediate" }),
                    /* @__PURE__ */ jsx("option", { value: "expert", children: "Advanced" })
                  ]
                }
              ),
              errors.level && /* @__PURE__ */ jsx("p", { className: "error", children: errors.level })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "mt-4", htmlFor: "", children: [
            "Category",
            " "
          ] }),
          /* @__PURE__ */ jsx("div", { className: "form-group row", children: /* @__PURE__ */ jsx(
            Categories,
            {
              data,
              setData,
              categories
            }
          ) }),
          /* @__PURE__ */ jsxs("label", { className: "mt-4", htmlFor: "", children: [
            "Requirements & Apa yang akan di pelajari",
            " "
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "form-group row", children: [
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
              DynamicInput,
              {
                errors,
                value: data.requirements,
                min: 2,
                max: 5,
                col: 12,
                name: "requirements",
                setData,
                data
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
              DynamicInput,
              {
                errors,
                value: data.will_learn,
                setData,
                data,
                min: 2,
                max: 5,
                col: 12,
                name: "will_learn"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsx("label", { htmlFor: "", className: "mt-4", children: "Gambar Kursus" }),
          /* @__PURE__ */ jsx(Thumbnail, { data, setData }),
          /* @__PURE__ */ jsxs("div", { className: " mt-4 ", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "title", children: "Harga & Diskon" }),
            /* @__PURE__ */ jsxs("div", { className: "form-group row", children: [
              /* @__PURE__ */ jsx("div", { className: "col-4", children: /* @__PURE__ */ jsx(
                "input",
                {
                  onChange,
                  name: "price",
                  value: data.price,
                  type: "number",
                  placeholder: "price",
                  className: "input-form"
                }
              ) }),
              /* @__PURE__ */ jsx("div", { className: "col-4", children: /* @__PURE__ */ jsx(
                "input",
                {
                  onChange,
                  name: "discount",
                  value: data.discount,
                  type: "number",
                  max: 90,
                  placeholder: "discount (%)",
                  className: "input-form"
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "col-4", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    onChange,
                    name: "discount_end",
                    value: data.discount_end,
                    type: "date",
                    max: 90,
                    placeholder: "discount (%)",
                    className: `input-form ${errors.discount_end && "error"}`
                  }
                ),
                errors.discount_end && /* @__PURE__ */ jsx("p", { className: "error", children: errors.discount_end })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
const __vite_glob_0_41 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Basic
}, Symbol.toStringTag, { value: "Module" }));
const AddSection = ({ addSectionShow, setAddSectionShow, course }) => {
  const { data, setData, post, errors } = useForm({
    section: ""
  });
  const submit = (e) => {
    e.preventDefault();
    post(route("instructor.course.section.store", course.id), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: () => {
        setAddSectionShow(false);
        setData("section", "");
      }
    });
  };
  return /* @__PURE__ */ jsx("div", { className: "row", children: addSectionShow ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "col-8 ", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          onChange: (e) => setData("section", e.target.value),
          value: data.section,
          name: "section",
          type: "text",
          className: `input-form ${errors.section ? "has-error" : ""}`,
          placeholder: "Judul Sesi"
        }
      ),
      errors.section && /* @__PURE__ */ jsx("p", { className: "error", children: errors.section })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "col-2", children: /* @__PURE__ */ jsx("button", { onClick: submit, className: "btn btn-dark", children: "Save" }) }),
    /* @__PURE__ */ jsx("div", { className: "col-2", children: /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setAddSectionShow(false),
        className: "btn btn-dark",
        children: "Batal"
      }
    ) })
  ] }) : /* @__PURE__ */ jsx(
    "button",
    {
      onClick: () => setAddSectionShow(true),
      className: "btn btn-transparent",
      children: "+ Sesi"
    }
  ) });
};
const validationVideo = (video) => {
  const errors = {};
  if (video.size > 2e9) {
    errors.video = "Ukuran maximal video adalah 2GB";
  }
  const allowedTypes = ["video/mp4", "video/mov", "video/quicktime"];
  if (!allowedTypes.includes(video.type)) {
    errors.video = "Format video harus mp4 atau mov";
  }
  return errors;
};
function UploadVideo({
  formvideo,
  index: index2,
  content,
  course,
  setSectionAndVideo,
  sectionAndVideo,
  removeFormVideo,
  setExistsProgress,
  setTotalDuration,
  setCourse
}) {
  const [data, setData] = useState({
    section: content.section,
    order_num: formvideo.order_num,
    title: "",
    description: "",
    video: "",
    duration: 0
  });
  useEffect(() => {
    const sectionandvideo = [...sectionAndVideo];
    const findIndex = sectionandvideo.findIndex(
      (item) => item.section === content.section
    );
    sectionandvideo[findIndex].formvideo = sectionandvideo[findIndex].formvideo.map((item) => {
      if (item.order_num === formvideo.order_num) {
        return data;
      }
      return item;
    });
    setSectionAndVideo(sectionandvideo);
  }, [data]);
  const handleFile = (e) => {
    if (data.title == "") {
      toast.error("Isi judul video terlebih dahulu");
      return;
    }
    const errors = validationVideo(e.target.files[0]);
    if (errors.video) {
      toast.error(errors.video);
      return;
    }
    const videoElement = document.createElement("video");
    videoElement.src = URL.createObjectURL(e.target.files[0]);
    videoElement.onloadedmetadata = () => {
      const duration = videoElement.duration;
      setData((data2) => ({
        ...data2,
        duration,
        video: e.target.files[0]
      }));
      s;
    };
  };
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (progress > 0) {
      setExistsProgress(true);
    } else {
      setExistsProgress(false);
    }
  }, [progress]);
  useEffect(async () => {
    if (formvideo.video) {
      const formData = new FormData();
      formData.append("section", formvideo.section);
      formData.append("order_num", formvideo.order_num);
      formData.append("title", formvideo.title);
      formData.append("description", formvideo.description);
      formData.append("duration", formvideo.duration);
      formData.append("video", formvideo.video);
      await axios.post(
        route("instructor.course.video.store", course.id),
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          onUploadProgress: (e) => {
            const percentage = Math.round(
              e.loaded * 100 / e.total
            );
            setProgress(percentage);
          }
        }
      ).then((res) => {
        setProgress(0);
        let newSectionAndVideo = [...sectionAndVideo];
        newSectionAndVideo = newSectionAndVideo.map((item) => {
          if (item.section === content.section) {
            item.formvideo = item.formvideo.filter(
              (formvid) => formvid.order_num !== data.order_num
            );
            item.videos.push(res.data.uploaded);
          }
          return item;
        });
        setSectionAndVideo(newSectionAndVideo);
        setTotalDuration(res.data.total_duration);
        if (course.status == "published") {
          setCourse({ data: { ...course, status: "pending" } });
        }
        toast.success(res.data.message);
      }).catch((err) => {
        setProgress(0);
        toast.error(
          "Terjadi kesalahan saat upload video atau kursus anda sedang dalam proses review"
        );
      });
    }
  }, [formvideo.video]);
  return /* @__PURE__ */ jsxs("div", { className: "video-wrapper", children: [
    progress == 0 && /* @__PURE__ */ jsx("div", { className: "btn-delete", children: /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          removeFormVideo(
            content.section,
            formvideo.order_num
          );
        },
        className: "btn btn-transparent btn-sm ",
        children: /* @__PURE__ */ jsx("i", { className: "fas fa-times" })
      }
    ) }),
    /* @__PURE__ */ jsxs("form", { action: "", children: [
      /* @__PURE__ */ jsx("input", { type: "hidden", name: "section", value: content.section }),
      /* @__PURE__ */ jsx("input", { type: "hidden", name: "order_num", value: index2 + 1 }),
      /* @__PURE__ */ jsxs("div", { className: "row mt-4", children: [
        /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
          "input",
          {
            disabled: progress > 0,
            value: formvideo.title,
            onChange: (e) => setData({ ...data, title: e.target.value }),
            placeholder: "judul video",
            type: "text",
            className: "input-form"
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx(
          "input",
          {
            disabled: progress > 0,
            onChange: handleFile,
            accept: "video/mp4,video/mov,video/quicktime",
            type: "file",
            className: "input-form"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
        "textarea",
        {
          disabled: progress > 0,
          value: formvideo.description,
          onChange: (e) => setData({
            ...data,
            description: e.target.value
          }),
          placeholder: "deskripsi video",
          className: "input-form"
        }
      ) }) }),
      progress > 0 && /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("div", { className: "progress", children: /* @__PURE__ */ jsx(
        "div",
        {
          className: "progress-bar",
          role: "progressbar",
          style: { width: `${progress}%` },
          "aria-valuenow": progress,
          "aria-valuemin": "0",
          "aria-valuemax": "100"
        }
      ) }) }) })
    ] })
  ] }, index2);
}
function EditDetailVideo({ video, idShow, existsProgress }) {
  const [editable, setEditable] = useState(false);
  const { data, setData, processing, put } = useForm({
    title: video.title,
    description: video.description,
    is_preview: video.is_preview
  });
  const updateDetailVideo = (e) => {
    e.preventDefault();
    put(
      route("instructor.course.video.update", {
        course: video.course_id,
        video: video.id
      }),
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          setEditable(false);
        }
      }
    );
  };
  useEffect(() => {
    if (idShow === video.id) {
      setData({
        title: video.title,
        description: video.description,
        is_preview: video.is_preview
      });
    }
  }, [idShow]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("tr", { children: [
      /* @__PURE__ */ jsxs("td", { children: [
        /* @__PURE__ */ jsxs("div", { className: "form-check", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "form-check-input",
              type: "checkbox",
              checked: data.is_preview,
              onChange: (e) => {
                setEditable(true);
                setData({
                  ...data,
                  is_preview: e.target.checked
                });
              },
              id: "flexCheckDefault"
            }
          ),
          /* @__PURE__ */ jsx(
            "label",
            {
              className: "form-check-label",
              for: "flexCheckDefault",
              children: "Izinkan Sebagai Preview"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Duration : ",
          video.duration
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "row", children: [
          /* @__PURE__ */ jsx("div", { className: "col-2", children: /* @__PURE__ */ jsx("label", { htmlFor: "", children: "Title" }) }),
          /* @__PURE__ */ jsx("div", { className: "col-10", children: /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              name: "title",
              value: data.title,
              onChange: (e) => {
                setEditable(true);
                setData({
                  ...data,
                  title: e.target.value
                });
              },
              className: "form-control"
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
        "textarea",
        {
          className: "form-control",
          onChange: (e) => {
            setEditable(true);
            setData({
              ...data,
              description: e.target.value
            });
          },
          name: "description",
          id: "exampleFormControlTextarea1",
          rows: "3",
          value: data.description
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "2", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-1 offset-11", children: /* @__PURE__ */ jsx(
      "button",
      {
        onClick: (e) => {
          updateDetailVideo(e);
        },
        disabled: processing || existsProgress || !editable,
        className: "btn btn-sm btn-dark",
        children: /* @__PURE__ */ jsx("i", { className: "fas fa-save" })
      }
    ) }) }) }) })
  ] });
}
function Video({ videos, courseId, existsProgress }) {
  const [idShow, setIdShow] = useState(0);
  const [dragedElement, setDragedElement] = useState(null);
  const [dragedSection, setDragedSection] = useState(null);
  const resetDrag = () => {
    setDragedElement(null);
    setDragedSection(null);
  };
  const onDrag = (e, id, section) => {
    setDragedElement(id);
    setDragedSection(section);
  };
  const onDragEnd = (e, id, section) => {
    if (dragedElement == null && dragedSection == null) {
      resetDrag();
      toast.error(
        "Tidak bisa menukarkan video yang berada di section yang berbeda"
      );
      return;
    }
    if (dragedElement === id) {
      resetDrag();
      return;
    }
    if (dragedSection === section) {
      router.post(
        route("instructor.course.video.swipe", courseId),
        {
          dragged: dragedElement,
          dropped: id,
          section
        },
        {
          preserveScroll: true,
          preserveState: true,
          onSuccess: () => {
            resetDrag();
          }
        }
      );
    }
  };
  return /* @__PURE__ */ jsx(Fragment, { children: videos.map((video, index2) => /* @__PURE__ */ jsxs(
    "div",
    {
      draggable: true,
      id: `video-${video.id}`,
      onDrag: (e) => onDrag(e, video.id, video.section),
      onDragOver: (e) => e.preventDefault(),
      onDrop: (e) => onDragEnd(e, video.id, video.section),
      children: [
        /* @__PURE__ */ jsxs("div", { className: "single-video-list", children: [
          /* @__PURE__ */ jsxs("div", { className: "left", children: [
            /* @__PURE__ */ jsxs("p", { children: [
              index2 + 1,
              "."
            ] }),
            /* @__PURE__ */ jsxs("a", { href: "#", children: [
              video.title,
              " "
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "right", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setIdShow(idShow == video.id ? 0 : video.id),
                className: "btn btn-transparent",
                children: idShow == video.id ? /* @__PURE__ */ jsx("i", { className: "fas fa-eye-slash" }) : /* @__PURE__ */ jsx("i", { className: "fas fa-eye" })
              }
            ),
            /* @__PURE__ */ jsx(
              ButtonWithConfirm,
              {
                title: "Hapus Video",
                disabled: existsProgress,
                text: `Apakah anda yakin ingin menghapus video ${video.title}`,
                onConfirm: () => {
                  router.delete(
                    route(
                      "instructor.course.video.delete",
                      {
                        course: courseId,
                        video: video.id
                      }
                    ),
                    {
                      preserveScroll: true,
                      preserveState: true
                    }
                  );
                },
                children: /* @__PURE__ */ jsx("i", { className: "fas fa-trash" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          "table",
          {
            className: `table table-bordered table-information ${idShow == video.id ? "active" : ""}`,
            children: [
              /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsx("th", { scope: "col", children: "Pengaturan" }),
                /* @__PURE__ */ jsx("th", { scope: "col", children: "Deskripsi" })
              ] }) }),
              /* @__PURE__ */ jsx("tbody", { children: /* @__PURE__ */ jsx(
                EditDetailVideo,
                {
                  existsProgress,
                  idShow,
                  video
                }
              ) })
            ]
          }
        )
      ]
    },
    index2
  )) });
}
function Content({ cours, contents }) {
  const [addSectionShow, setAddSectionShow] = React.useState(false);
  const [sectionAndVideo, setSectionAndVideo] = useState(contents);
  const [existsProgress, setExistsProgress] = useState(false);
  const [course, setCourse] = useState(cours);
  const [totalDuration, setTotalDuration] = useState(course.data.duration);
  useEffect(() => {
    const newSectionAndVideo = [...contents];
    newSectionAndVideo.forEach((item) => {
      item.formvideo = [];
    });
    setSectionAndVideo(newSectionAndVideo);
  }, [contents]);
  const addVideo = (section) => {
    const newSectionAndVideo = [...sectionAndVideo];
    const index2 = newSectionAndVideo.findIndex(
      (item) => item.section === section
    );
    newSectionAndVideo[index2].formvideo.push({
      section,
      order_num: newSectionAndVideo[index2].videos.length + newSectionAndVideo[index2].formvideo.length + 1,
      title: "",
      description: "",
      video: "",
      duration: 0
    });
    setSectionAndVideo(newSectionAndVideo);
  };
  const removeFormVideo = (section, order_num) => {
    const newSectionAndVideo = [...sectionAndVideo];
    const index2 = newSectionAndVideo.findIndex(
      (item) => item.section === section
    );
    newSectionAndVideo[index2].formvideo = newSectionAndVideo[index2].formvideo.filter((item) => item.order_num !== order_num);
    setSectionAndVideo(newSectionAndVideo);
  };
  const previewContent = () => {
    if (sectionAndVideo.length === 0) {
      toast.error("Upload setidaknya 1 video untuk preview");
      return;
    }
    let isAvailable = false;
    sectionAndVideo.forEach((item) => {
      if (item.videos.length > 0) {
        isAvailable = true;
      }
    });
    if (!isAvailable) {
      toast.error("Upload setidaknya 1 video untuk preview");
      return;
    }
    window.location.href = route("course.learn", course.data.slug);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Header,
      {
        hideButton: true,
        duration: totalDuration,
        course
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "content", children: [
      /* @__PURE__ */ jsx("button", { className: "toggle-menu", children: /* @__PURE__ */ jsx("i", { className: "fas fa-bars" }) }),
      /* @__PURE__ */ jsx(Aside, { course: course.data }),
      /* @__PURE__ */ jsxs("div", { className: "main-content", children: [
        /* @__PURE__ */ jsxs("div", { className: "title d-flex align-items-center", children: [
          /* @__PURE__ */ jsx("h3", { children: "Konten Kursus" }),
          !existsProgress && /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: previewContent,
              className: "badge badge-primary text-danger",
              children: [
                /* @__PURE__ */ jsx("i", { className: "fas fa-eye" }),
                " Preview Konten"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "contentt", children: [
          /* @__PURE__ */ jsxs("p", { children: [
            "1. Unggahlah video yang berkualitas setidaknya 720p, kualitas video menentukan bagaimana kursus anda tampil di platform kami.",
            /* @__PURE__ */ jsx("br", {}),
            "2. Jika kursus anda berstatus Publish, maka akan menjadi DRAFT ketika",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-bold", children: "menghapus atau menambah section dan video" }),
            " Dan perlu request peninjauan ulang untuk di perbarui.",
            " ",
            ", tetapi jika sudah ada yang mendaftar pada kursus anda, video yang di hapus atau di tambah akan tetap bisa di tonton oleh mereka dan tidak di perbarui di sisi mereka selama peninjauan ulang.",
            /* @__PURE__ */ jsx("br", {}),
            "3. Untuk merubah susunan video di dalam section,silahkan drag video ke posisi yang di inginkan. ",
            /* @__PURE__ */ jsx("br", {}),
            "4. Maximal ukuran video yang dapat di unggah adalah 2GB."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 row", children: [
            sectionAndVideo.map((content, i) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", { className: "section-wrapper", children: [
              /* @__PURE__ */ jsxs("h5", { className: "d-inline", children: [
                content.section,
                " "
              ] }),
              /* @__PURE__ */ jsx(
                ButtonWithConfirm,
                {
                  text: `Anda yakin ingin menghapus section ${content.section}
                                                Section ini memiliki ${content.videos.length} video, dan akan di hapus juga
                                            ?`,
                  title: `Hapus Section`,
                  onConfirm: () => {
                    router.delete(
                      route(
                        "instructor.course.section.delete",
                        course.data.id
                      ),
                      {
                        data: {
                          section: content.section
                        },
                        preserveScroll: true,
                        preserveState: true
                      }
                    );
                  },
                  children: /* @__PURE__ */ jsx("i", { className: "fas fa-trash" })
                }
              ),
              /* @__PURE__ */ jsx(
                Video,
                {
                  existsProgress,
                  videos: content.videos,
                  courseId: course.data.id
                }
              ),
              content.formvideo && content.formvideo.map(
                (formvideo, index2) => /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
                  UploadVideo,
                  {
                    setCourse,
                    setTotalDuration,
                    setExistsProgress,
                    course: course.data,
                    index: index2,
                    formvideo,
                    content,
                    setSectionAndVideo,
                    sectionAndVideo,
                    removeFormVideo
                  }
                ) })
              ),
              /* @__PURE__ */ jsx("div", { className: "row mt-4", children: /* @__PURE__ */ jsx("div", { className: "col-3", children: /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => addVideo(
                    content.section
                  ),
                  className: "btn btn-sm btn-dark",
                  children: __("Tambah Video")
                }
              ) }) })
            ] }) }, i)),
            /* @__PURE__ */ jsx(
              AddSection,
              {
                course: course.data,
                addSectionShow,
                setAddSectionShow
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
const __vite_glob_0_42 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Content
}, Symbol.toStringTag, { value: "Module" }));
function Settings$1({ course }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Header,
      {
        duration: course.data.duration,
        course,
        hideButton: true
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "content", children: [
      /* @__PURE__ */ jsx("button", { className: "toggle-menu", children: /* @__PURE__ */ jsx("i", { className: "fas fa-bars" }) }),
      /* @__PURE__ */ jsx(Aside, { course: course.data }),
      /* @__PURE__ */ jsxs("div", { className: "main-content", children: [
        /* @__PURE__ */ jsx("div", { className: "title", children: /* @__PURE__ */ jsx("h3", { children: __("Pengaturan Kursus") }) }),
        /* @__PURE__ */ jsxs("div", { className: "contentt", children: [
          /* @__PURE__ */ jsxs("div", { className: "status", children: [
            /* @__PURE__ */ jsx("h5", { className: "text-bold", children: __("Status Kursus") }),
            course.data.status == "draft" && /* @__PURE__ */ jsx("p", { children: "Kursus ini berstatus Draft dan tidak di publikasikan" }),
            course.data.status == "published" && /* @__PURE__ */ jsx("p", { children: " Kursus ini telah di publikasikan" }),
            course.data.status == "pending" && /* @__PURE__ */ jsx("p", { children: " Kursus ini sedang menunggu persetujuan" }),
            course.data.status == "unpublished" && /* @__PURE__ */ jsxs("p", { children: [
              " ",
              "Kursus ini tidak di publikasikan atas penolakan admin, perbaiki data yang admin minta untuk mengajukan kembali"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "d-flex mt-4 ", children: [
            /* @__PURE__ */ jsx("div", { className: "col-3", children: /* @__PURE__ */ jsx(
              ButtonWithConfirm,
              {
                disabled: course.data.status != "published",
                title: __("Batal Publikasikan Kursus"),
                text: __(
                  "Apakah anda yakin ingin membatalkan publikasi kursus ini? ( Kursus akan di tinjau ulang jika anda ingin mempublikasikan kembali )"
                ),
                onConfirm: () => {
                  router.put(
                    route(
                      "instructor.course.unpublish",
                      course.data.id
                    ),
                    {
                      preserveState: true,
                      preserveScroll: true
                    }
                  );
                },
                children: /* @__PURE__ */ jsx(
                  "button",
                  {
                    disabled: course.data.status == "unpublished" || course.data.status == "draft",
                    className: "btn btn-outline-dark",
                    children: /* @__PURE__ */ jsxs(Fragment, { children: [
                      __("Jadikan Draft/Unpublish"),
                      " "
                    ] })
                  }
                )
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx("h6", { className: "text-lg", children: "Peserta baru tidak dapat menemukan kursus Anda dari pencarian, tetapi peserta lama tetap dapat mengakses konten." }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "d-flex mt-4 ", children: [
            /* @__PURE__ */ jsx("div", { className: "col-3", children: /* @__PURE__ */ jsx(
              ButtonWithConfirm,
              {
                disabled: course.data.status != "draft",
                title: __("Hapus Kursus"),
                text: __(
                  "Apakah anda yakin ingin menghapus kursus ini? ( Kursus tidak dapat di kembalikan lagi )"
                ),
                onConfirm: () => {
                  router.delete(
                    route(
                      "instructor.course.delete",
                      course.data.id
                    ),
                    {}
                  );
                },
                children: /* @__PURE__ */ jsxs("button", { className: "btn btn-dark", children: [
                  " ",
                  __("Hapus Kursus"),
                  " "
                ] })
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "col-6", children: /* @__PURE__ */ jsx("h6", { className: "text-lg", children: "Kami menjanjikan akses seumur hidup untuk peserta, jadi kursus tidak dapat dihapus jika sudah ada peserta yang mendaftar." }) })
          ] }),
          /* @__PURE__ */ jsx("hr", { className: "mt-4" }),
          /* @__PURE__ */ jsxs("div", { className: "row", children: [
            /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx("h5", { className: "text-bold", children: __("Pesan Penolakan dari Admin") }) }),
            /* @__PURE__ */ jsx("div", { className: "col-12", children: course.data.message ? /* @__PURE__ */ jsx(
              "div",
              {
                dangerouslySetInnerHTML: {
                  __html: course.data.message
                }
              }
            ) : /* @__PURE__ */ jsx("p", { children: "Tidak ada pesan penolakan" }) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const __vite_glob_0_43 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Settings$1
}, Symbol.toStringTag, { value: "Module" }));
const banks = [
  { label: "BNI", value: "bni" },
  { label: "BRI", value: "bri" },
  { label: "BCA", value: "bca" },
  { label: "Mandiri", value: "mandiri" },
  { label: "Permata", value: "permata" },
  { label: "CIMB Niaga", value: "cimb" },
  { label: "Danamon", value: "danamon" },
  { label: "BTPN", value: "btpn" },
  { label: "OVO", value: "ovo" },
  { label: "DANA", value: "dana" },
  { label: "Gopay", value: "gopay" },
  { label: "LinkAja", value: "linkaja" }
];
function Payouts({ payouts, tenLastHistory, balance }) {
  const [fromHistory, setFromHistory] = useState(false);
  const [optionsHistory, setOptionsHistory] = useState([]);
  useEffect(() => {
    const data2 = tenLastHistory.map((history) => {
      return {
        label: history.bank_name + " - " + history.bank_account_name + "(" + history.bank_account_number + ")",
        value: history.id
      };
    });
    setOptionsHistory(data2);
  }, [tenLastHistory]);
  const { data, setData, errors, post, processing, reset } = useForm({
    from_history: "",
    bank_name: "",
    bank_account_name: "",
    bank_account_number: "",
    amount: ""
  });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submit = (e) => {
    e.preventDefault();
    post(route("instructor.payout.request"), {
      preserveScroll: true,
      preserveState: true
    });
  };
  useEffect(() => {
    reset();
  }, [fromHistory]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: "Payouts" }),
    /* @__PURE__ */ jsx(BreadCrumb, { page: "Instruktur", subpage: "Payouts" }),
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(Alert, { variant: "info", children: /* @__PURE__ */ jsxs("p", { children: [
        " Saldo Anda : Rp ",
        balance.toLocaleString()
      ] }) }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-9 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("div", { className: "row g-3", children: /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 me-auto", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: __("Riwayat Penarikan Dana") }) }) }) }),
        /* @__PURE__ */ jsxs("div", { className: "card-body", children: [
          /* @__PURE__ */ jsx("div", { className: "table-responsive", children: /* @__PURE__ */ jsxs("table", { className: "table align-middle", children: [
            /* @__PURE__ */ jsx("thead", { className: "table-light", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "ID" }),
              /* @__PURE__ */ jsx("th", { children: "Bank" }),
              /* @__PURE__ */ jsx("th", { children: "Atas Nama" }),
              /* @__PURE__ */ jsx("th", { children: "Tujuan/Rekening" }),
              /* @__PURE__ */ jsx("th", { children: "Jumlah" }),
              /* @__PURE__ */ jsx("th", { children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxs("tbody", { children: [
              payouts.data.length == 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: "6", children: /* @__PURE__ */ jsx(NoData, { button: false }) }) }),
              payouts.data.map((payout) => /* @__PURE__ */ jsxs("tr", { children: [
                /* @__PURE__ */ jsxs("td", { children: [
                  "# ",
                  payout.id
                ] }),
                /* @__PURE__ */ jsx("td", { children: payout.bank_name }),
                /* @__PURE__ */ jsx("td", { children: payout.bank_account_name }),
                /* @__PURE__ */ jsx("td", { children: payout.bank_account_number }),
                /* @__PURE__ */ jsxs("td", { children: [
                  "Rp",
                  " ",
                  payout.amount.toLocaleString()
                ] }),
                /* @__PURE__ */ jsxs("td", { children: [
                  payout.status == "pending" && /* @__PURE__ */ jsx("span", { className: "badge bg-warning", children: __(
                    "Belum Di Proses"
                  ) }),
                  payout.status == "approved" && /* @__PURE__ */ jsx("span", { className: "badge bg-success", children: __("Berhasil") }),
                  payout.status == "failed" && /* @__PURE__ */ jsx("span", { className: "badge bg-danger", children: __("Gagal") })
                ] })
              ] }, payout.id))
            ] })
          ] }) }),
          /* @__PURE__ */ jsx(Pagination$1, { meta: payouts.links })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-12 col-lg-3 d-flex", children: /* @__PURE__ */ jsxs("div", { className: "card w-100", children: [
        /* @__PURE__ */ jsx("div", { className: "card-header py-3", children: /* @__PURE__ */ jsx("h5", { className: "mb-0", children: "Request Penarikan Dana" }) }),
        /* @__PURE__ */ jsx("div", { className: "card-body", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "row g-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                onChange: () => setFromHistory(!fromHistory),
                type: "checkbox"
              }
            ),
            " ",
            /* @__PURE__ */ jsxs("label", { htmlFor: "", children: [
              " ",
              "Pilih dari riwayat"
            ] })
          ] }),
          fromHistory ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
            /* @__PURE__ */ jsx(
              "label",
              {
                htmlFor: "history",
                className: "form-label",
                children: "Daftar Rekening"
              }
            ),
            /* @__PURE__ */ jsx(
              Select,
              {
                onChange: (e) => {
                  setData({
                    ...data,
                    from_history: e.value
                  });
                },
                value: optionsHistory.filter(
                  (option) => option.value === data.from_history
                ),
                className: "is-invalid",
                isMulti: false,
                name: "from_history",
                options: optionsHistory
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.from_history && errors.from_history })
          ] }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "bank_name",
                  className: "form-label",
                  children: "Bank"
                }
              ),
              /* @__PURE__ */ jsx(
                Select,
                {
                  onChange: (e) => {
                    setData({
                      ...data,
                      bank_name: e.value
                    });
                  },
                  value: banks.filter((bank) => {
                    return bank.value === data.bank_name;
                  }),
                  className: "is-invalid",
                  isMulti: false,
                  name: "bank_name",
                  options: banks
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "invalid-feedback", children: errors.bank_name && errors.bank_name })
            ] }),
            /* @__PURE__ */ jsx(
              InputWithLabel,
              {
                label: "Atas Nama",
                col: 12,
                errors,
                name: "bank_account_name",
                type: "text",
                onChange: handleChange
              }
            ),
            /* @__PURE__ */ jsx(
              InputWithLabel,
              {
                label: "Nomor Rekening",
                col: 12,
                errors,
                name: "bank_account_number",
                type: "text",
                onChange: handleChange
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            InputWithLabel,
            {
              label: "Jumlah",
              col: 12,
              errors,
              name: "amount",
              type: "number",
              onChange: handleChange
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-dark w-100",
              children: __("Request Penarikan")
            }
          ) })
        ] }) })
      ] }) })
    ] })
  ] });
}
Payouts.layout = (page2) => /* @__PURE__ */ jsx(Instructor, { children: page2 });
const __vite_glob_0_44 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Payouts
}, Symbol.toStringTag, { value: "Module" }));
function Page({ page: page2 }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: page2.title }),
    /* @__PURE__ */ jsxs("div", { className: "rbt-overlay-page-wrapper", children: [
      /* @__PURE__ */ jsxs("div", { className: "breadcrumb-image-container breadcrumb-style-max-width", children: [
        /* @__PURE__ */ jsx("div", { className: "breadcrumb-image-wrapper", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: "assets/images/bg/bg-image-10.jpg",
            alt: "Education Images"
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "breadcrumb-content-top text-center", children: [
          /* @__PURE__ */ jsx("h1", { className: "title", children: page2.title }),
          /* @__PURE__ */ jsx("p", { className: "mb--20", children: page2.subtitle }),
          /* @__PURE__ */ jsxs("ul", { className: "page-list", children: [
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item", children: /* @__PURE__ */ jsx("a", { href: "index.html", children: "Home" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("div", { className: "icon-right", children: /* @__PURE__ */ jsx("i", { className: "feather-chevron-right" }) }) }),
            /* @__PURE__ */ jsx("li", { className: "rbt-breadcrumb-item active", children: page2.title })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "rbt-putchase-guide-area breadcrumb-style-max-width rbt-section-gapBottom", children: /* @__PURE__ */ jsxs("div", { className: "rbt-article-content-wrapper", children: [
        /* @__PURE__ */ jsx("div", { className: "post-thumbnail mb--30 position-relative wp-block-image alignwide", children: page2.thumbnail && /* @__PURE__ */ jsx(
          "img",
          {
            className: "w-100",
            src: page2.thumbnail,
            alt: "Blog Images"
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "content", children: /* @__PURE__ */ jsx(
          "div",
          {
            dangerouslySetInnerHTML: {
              __html: page2.details
            }
          }
        ) })
      ] }) })
    ] })
  ] });
}
Page.layout = (pagee) => /* @__PURE__ */ jsx(App, { children: pagee });
const __vite_glob_0_45 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Page
}, Symbol.toStringTag, { value: "Module" }));
function ShowUser({ singleuser, usercourses }) {
  const { data: user } = singleuser;
  React.useEffect(() => {
    const coursesuser = document.getElementById("listusercourse");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          router.reload({
            only: ["usercourses"]
          });
        }
      },
      { threshold: [0.5] }
    );
    observer.observe(coursesuser);
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeadSeo, { title: user.name }),
    /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area rbt-section-overlayping-top rbt-section-gapBottom mt-4", children: /* @__PURE__ */ jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxs("div", { className: "row", children: [
        /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "rbt-dashboard-content-wrapper", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "tutor-bg-photo bg_image  height-350",
              style: {
                backgroundImage: `url(${user.cover})`
              }
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "rbt-tutor-information", children: /* @__PURE__ */ jsxs("div", { className: "rbt-tutor-information-left", children: [
            /* @__PURE__ */ jsx("div", { className: "thumbnail rbt-avatars size-lg", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: user.image,
                alt: "Instructor"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "tutor-content", children: [
              /* @__PURE__ */ jsx("h5", { className: "title", children: user.name }),
              /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
                /* @__PURE__ */ jsx("div", { className: "rating", children: /* @__PURE__ */ jsx(
                  RatingStar,
                  {
                    rating: user.summary.avg_reviews
                  }
                ) }),
                /* @__PURE__ */ jsxs("span", { className: "rating-count", children: [
                  "(",
                  user.summary.reviews_count,
                  " ",
                  __("Instruktur Review"),
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
                /* @__PURE__ */ jsx("div", { className: "rating", children: /* @__PURE__ */ jsx(
                  RatingStar,
                  {
                    rating: user.summary.avg_course_reviews
                  }
                ) }),
                /* @__PURE__ */ jsxs("span", { className: "rating-count", children: [
                  "(",
                  user.summary.course_reviews_count,
                  " ",
                  __(
                    "Seluruh Kursus Review"
                  ),
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("ul", { className: "rbt-meta rbt-meta-white mt--5", children: [
                /* @__PURE__ */ jsxs("li", { children: [
                  /* @__PURE__ */ jsx("i", { className: "feather-book" }),
                  user.summary.courses_count,
                  " ",
                  "Total Kursus"
                ] }),
                /* @__PURE__ */ jsxs("li", { children: [
                  /* @__PURE__ */ jsx("i", { className: "feather-users" }),
                  user.summary.students_count,
                  __("Total Murid")
                ] })
              ] })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-12 mt--30", children: /* @__PURE__ */ jsxs("div", { className: "profile-content rbt-shadow-box", children: [
          /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: "Biography" }),
          /* @__PURE__ */ jsx("div", { className: "row g-5", children: /* @__PURE__ */ jsxs("div", { className: "col-lg-8", children: [
            /* @__PURE__ */ jsx("p", { className: "mt--10 mb--20", children: user.bio }),
            /* @__PURE__ */ jsxs("ul", { className: "social-icon social-default justify-content-start", children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                "a",
                {
                  href: user.social_links ? JSON.parse(
                    user.social_links
                  ).facebook : "",
                  children: /* @__PURE__ */ jsx("i", { className: "feather-facebook" })
                }
              ) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                "a",
                {
                  href: user.social_links ? JSON.parse(
                    user.social_links
                  ).twitter : "",
                  children: /* @__PURE__ */ jsx("i", { className: "feather-twitter" })
                }
              ) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                "a",
                {
                  href: user.social_links ? JSON.parse(
                    user.social_links
                  ).instagram : "",
                  children: /* @__PURE__ */ jsx("i", { className: "feather-instagram" })
                }
              ) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                "a",
                {
                  href: user.social_links ? JSON.parse(
                    user.social_links
                  ).website : "",
                  children: /* @__PURE__ */ jsx("i", { className: "feather-globe" })
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxs("ul", { className: "rbt-information-list mt--15", children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "#", children: [
                /* @__PURE__ */ jsx("i", { className: "feather-phone" }),
                user.phone
              ] }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "mailto:hello@example.com", children: [
                /* @__PURE__ */ jsx("i", { className: "feather-mail" }),
                user.email
              ] }) })
            ] })
          ] }) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "rbt-profile-course-area mt--60", children: [
        /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsx("div", { className: "sction-title", children: /* @__PURE__ */ jsx(
          "h2",
          {
            id: "coursesuser",
            className: "rbt-title-style-3",
            children: "Courses"
          }
        ) }) }) }),
        usercourses == void 0 ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
          "div",
          {
            className: "row g-5 mt--5",
            id: "listusercourse",
            children: /* @__PURE__ */ jsx(CourseLoad, { count: 4 })
          }
        ) }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "row g-5 mt--5", children: usercourses.data.map((course, index2) => /* @__PURE__ */ jsx(
          SingleCourse,
          {
            course
          },
          index2
        )) }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12 mt--60", children: usercourses !== void 0 && /* @__PURE__ */ jsx(
        Pagination,
        {
          preservedState: true,
          preserverScroll: true,
          meta: usercourses.meta,
          onSuccess: () => {
            let coursesuser = document.getElementById(
              "coursesuser"
            );
            coursesuser.scrollIntoView({
              behavior: "smooth"
            });
          }
        }
      ) }) })
    ] }) })
  ] });
}
ShowUser.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_46 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ShowUser
}, Symbol.toStringTag, { value: "Module" }));
function Checkout({ course, summary, snapToken, orderId }) {
  const { user, config } = usePage().props;
  const [processing, setProcessing] = React.useState(false);
  const { data, setData, post } = useForm({
    first_name: user.first_name,
    last_name: user.last_name,
    email: user.email,
    payment_method: summary.is_free ? "manual" : "automatic",
    course_id: course.id,
    order_reference: orderId,
    status: null,
    price: summary.totalPrice,
    payment_details: null
  });
  useEffect(() => {
    if (data.status !== null) {
      post(route("course.do_payment"));
    }
  }, [data.status]);
  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const doPayment = () => {
    if (!data.first_name || !data.last_name) {
      toast.error("Mohon isi data yang diperlukan");
      return;
    }
    setProcessing(true);
    if (data.payment_method === "automatic") {
      midtrans();
    } else {
      setData({ ...data, status: "pending" });
    }
  };
  const midtrans = () => {
    router.reload({
      only: ["snapToken"],
      replace: true,
      onSuccess: function({ props }) {
        if (props.snapToken == null || props.snapToken == "") {
          toast.error(
            "Terjadi kesalahan,silahkan pilih metode pembayaran lainnya"
          );
          setProcessing(false);
          return;
        } else {
          snapMidtrans(props.snapToken);
        }
      }
    });
  };
  const snapMidtrans = (snaptoken) => {
    snap.pay(snaptoken, {
      onSuccess: function(result) {
        setData({
          ...data,
          payment_details: result,
          status: "success"
        });
        setProcessing(false);
      },
      onPending: function(result) {
        setData({
          ...data,
          payment_details: result,
          status: "pending"
        });
        setProcessing(false);
      },
      onClose: () => {
        setProcessing(false);
        window.location.reload();
      },
      onError: function(result) {
        setProcessing(false);
        toast.error(
          "Terjadi kesalahan,silahkan pilih metode pembayaran lainnya"
        );
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs(Head, { children: [
      /* @__PURE__ */ jsx("title", { children: __("Checkout") }),
      /* @__PURE__ */ jsx(
        "script",
        {
          src: "https://app.sandbox.midtrans.com/snap/snap.js",
          "data-client-key": config.midtrans_client_key
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "checkout_area bg-color-white rbt-section-gap", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsxs("div", { className: "row g-5 checkout-form", children: [
      /* @__PURE__ */ jsx("div", { className: "col-lg-7", children: /* @__PURE__ */ jsxs("div", { className: "checkout-content-wrapper", children: [
        /* @__PURE__ */ jsxs("div", { id: "billing-form", children: [
          /* @__PURE__ */ jsx("h4", { className: "checkout-title", children: __("Informasi Penagihan") }),
          /* @__PURE__ */ jsxs("div", { className: "row", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-md-6 col-12 mb--20", children: [
              /* @__PURE__ */ jsx("label", { children: __("Nama Depan") }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  onChange,
                  name: "first_name",
                  value: data.first_name,
                  type: "text",
                  placeholder: "First Name"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-md-6 col-12 mb--20", children: [
              /* @__PURE__ */ jsx("label", { children: __("Nama Belakang") }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  onChange,
                  name: "last_name",
                  value: data.last_name,
                  type: "text",
                  placeholder: "Last Name"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-md-12 col-12 mb--20", children: [
              /* @__PURE__ */ jsx("label", { children: __("Alamat Email") }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "email",
                  value: user.email,
                  type: "email",
                  placeholder: "Email Address",
                  readOnly: true
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12 mb--60", children: [
          /* @__PURE__ */ jsx("h4", { className: "checkout-title", children: __("Tipe Pembayaran") }),
          /* @__PURE__ */ jsxs("div", { className: "checkout-payment-method", children: [
            /* @__PURE__ */ jsxs("div", { className: "single-method", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "radio",
                  id: "automatic",
                  checked: data.payment_method === "automatic",
                  onChange: (e) => {
                    if (summary.is_free) {
                      toast.error(
                        "Tidak bisa menggunakan metode pembayaran otomatis untuk kursus gratis"
                      );
                    } else {
                      setData({
                        ...data,
                        payment_method: "automatic"
                      });
                    }
                  },
                  name: "payment-method",
                  defaultValue: "check"
                }
              ),
              /* @__PURE__ */ jsx("label", { htmlFor: "automatic", children: "Otomatis" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "single-method", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  checked: data.payment_method === "manual",
                  onChange: (e) => {
                    setData({
                      ...data,
                      payment_method: "manual"
                    });
                  },
                  type: "radio",
                  id: "manual",
                  name: "payment-method",
                  defaultValue: "bank"
                }
              ),
              /* @__PURE__ */ jsx("label", { htmlFor: "manual", children: "Manual" })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "col-lg-5", children: /* @__PURE__ */ jsxs("div", { className: "row pl--50 pl_md--0 pl_sm--0", children: [
        /* @__PURE__ */ jsx("div", { className: "col-12 mb--60", children: /* @__PURE__ */ jsxs("div", { className: "checkout-cart-total", children: [
          /* @__PURE__ */ jsx("ul", { children: /* @__PURE__ */ jsxs("li", { children: [
            course.name,
            " ",
            /* @__PURE__ */ jsxs("span", { children: [
              "Rp",
              " ",
              summary.price.toLocaleString()
            ] })
          ] }) }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Sub Total",
            " ",
            /* @__PURE__ */ jsxs("span", { children: [
              "Rp",
              " ",
              summary.price.toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            __("Diskon"),
            " ",
            /* @__PURE__ */ jsxs("span", { children: [
              summary.discountPrice.toLocaleString(),
              " ",
              "(",
              summary.discountPercentage,
              " %)"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            __("Pajak"),
            " ",
            /* @__PURE__ */ jsx("span", { children: summary.fee.toLocaleString() })
          ] }),
          /* @__PURE__ */ jsxs("h4", { className: "mt--30", children: [
            __("Jumlah Total"),
            " ",
            /* @__PURE__ */ jsxs("span", { children: [
              "Rp",
              " ",
              summary.totalPrice.toLocaleString()
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "plceholder-button mt--50", children: /* @__PURE__ */ jsx(
          "button",
          {
            disabled: processing,
            onClick: doPayment,
            className: "rbt-btn btn-gradient hover-icon-reverse",
            children: /* @__PURE__ */ jsxs("span", { className: "icon-reverse-wrapper", children: [
              /* @__PURE__ */ jsx("span", { className: "btn-text", children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : /* @__PURE__ */ jsx(Fragment, { children: summary.is_free ? /* @__PURE__ */ jsx(Fragment, { children: __(
                "Daftar Gratis"
              ) }) : /* @__PURE__ */ jsx(Fragment, { children: __(
                "Lanjutkan Pembayaran"
              ) }) }) }),
              /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) }),
              /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
            ] })
          }
        ) })
      ] }) })
    ] }) }) })
  ] });
}
Checkout.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_47 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Checkout
}, Symbol.toStringTag, { value: "Module" }));
function Success({ order_history, bank_list }) {
  const { config } = usePage().props;
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "rbt-breadcrumb-default ptb--100 ptb_md--50 ptb_sm--30 bg-gradient-1", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "breadcrumb-inner text-center", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: "https://buildwithangga.com/themes/front/images/ill_success_checkout.svg",
        alt: ""
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "col-md-6 offset-md-3 text-center", children: [
      /* @__PURE__ */ jsx("h4", { children: order_history.status == "success" ? __("Pembayaran Berhasil") : __("Pembayaran Pending") }),
      order_history.payment_details != null ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("p", { children: "Pembayaran akan di konfirmasi otomatis jika sudah dilakukan, maximal waktu 10 menit. Jika pembayaran belum terkonfirmasi dalam 10 menit, silahkan hubungi admin untuk konfirmasi pembayaran." }) }) : /* @__PURE__ */ jsxs("p", { children: [
        "Untuk pembayaran manual silahkan transfer ke rekening berikut :",
        " ",
        /* @__PURE__ */ jsx("br", {}),
        bank_list.map((bank) => /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("b", { children: bank.bank_type }),
          /* @__PURE__ */ jsx("br", {}),
          "No Rekening :",
          " ",
          bank.bank_number,
          /* @__PURE__ */ jsx("br", {}),
          "Atas Nama : ",
          bank.bank_name,
          /* @__PURE__ */ jsx("br", {})
        ] })),
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("p", { children: "Seteleh melakukan pembayaran,silahkan hubungi admin untuk kofirmasi." })
      ] }),
      order_history.payment_details != null && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              window.location.href = JSON.parse(
                order_history.payment_details
              ).pdf_url;
            },
            className: "btn  btn-dark",
            children: __("Unduh")
          }
        ),
        " ",
        /* @__PURE__ */ jsx("br", {})
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: () => {
        window.location.href = `https://api.whatsapp.com/send?phone=${config.site_name}&text=Halo%20Admin%20Saya%20ingin%20konfirmasi%20pembayaran%20dengan%20nomor%20transaksi%20${order_history.id}`;
      }, className: "btn  btn-primary", children: "Hubungi Admin" }),
      " ",
      /* @__PURE__ */ jsx("br", {}),
      /* @__PURE__ */ jsx(
        ButtonWithConfirm,
        {
          title: "Anda yakin ingin membatalkan transaksi ini?",
          text: "Jangan lakukan ini jika anda sudah melakukan pembayaran. ",
          onConfirm: () => {
            router.delete(
              route(
                "course.cancel_payment",
                order_history.id
              )
            );
          },
          children: /* @__PURE__ */ jsx("button", { className: "btn  btn-danger", children: "Batalkan Transaksi" })
        }
      )
    ] })
  ] }) }) }) }) }) });
}
Success.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_48 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Success
}, Symbol.toStringTag, { value: "Module" }));
function Tabs({ children, activeTab = 0, responsive, mid = false }) {
  const [activeTabId, setActiveTabId] = useState(activeTab);
  const handleTabClick = (event) => {
    setActiveTabId(event.target.id);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: `${responsive ? responsive : "col-lg-10 offset-lg-1"} `,
        children: /* @__PURE__ */ jsx("div", { className: "advance-tab-button", children: /* @__PURE__ */ jsx(
          "ul",
          {
            className: "nav nav-tabs tab-button-style-2",
            id: "myTab-4",
            role: "tablist",
            children: children.map((child, index2) => /* @__PURE__ */ jsx(
              "li",
              {
                onClick: child.props.onClick,
                className: "nav-item ",
                role: "presentation",
                children: /* @__PURE__ */ jsx(
                  "a",
                  {
                    className: `tab-button ${activeTabId == child.props.id ? "active" : ""}`,
                    id: index2,
                    "data-bs-toggle": "tab",
                    href: `#${child.props.id}`,
                    role: "tab",
                    "aria-controls": "home-4",
                    "aria-selected": "true",
                    onClick: handleTabClick,
                    children: /* @__PURE__ */ jsx("div", { className: "title", children: child.props.title })
                  }
                )
              }
            ))
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "col-lg-12 ", children: /* @__PURE__ */ jsx(
      "div",
      {
        className: `tab-content ${mid ? "advance-tab-content-style-2" : ""} `,
        children: children.map((child, index2) => /* @__PURE__ */ jsx(
          "div",
          {
            className: `tab-pane fade ${activeTabId == child.props.id ? "show active" : ""}`,
            id: child.props.id,
            role: "tabpanel",
            "aria-labelledby": "home-tab-4",
            children: /* @__PURE__ */ jsx("div", { className: "content", children: child.props.children })
          }
        ))
      }
    ) })
  ] });
}
function Tab({ children, title, id, onClick }) {
  return /* @__PURE__ */ jsx(Fragment, { children });
}
Tabs.Tab = Tab;
function PlayVideo({ video, next, course }) {
  const { slug } = course;
  const { user } = usePage().props;
  const videoJsOptions = {
    playing: false,
    controls: true,
    responsive: true,
    fluid: true,
    autoplay: true,
    sources: [
      {
        src: video.url,
        type: "video/mp4"
      }
    ],
    poster: course.thumbnail,
    preload: "auto"
  };
  const updateProgress = async (currentTime, totalTime) => {
    if (user.id == course.user_id)
      return;
    await axios.post(route("progress.update", video.id), {
      currenttime: currentTime,
      totaltime: totalTime,
      instructorid: course.user_id,
      courseid: course.id
    });
  };
  const ontimeUpdate = (e) => {
    let currentime = e.target.currentTime;
    let totaltime = e.target.duration;
    if (currentime.toFixed(0) % 30 === 0) {
      updateProgress(currentime, totaltime);
      return;
    }
  };
  const [ended, setEnded] = useState(false);
  const [seconds, setSeconds] = useState(5);
  const onEnded = () => {
    setEnded(true);
    if (next != null) {
      let newSeconds = seconds;
      const interval = setInterval(() => {
        newSeconds--;
        setSeconds(newSeconds);
      }, 1e3);
      return () => clearInterval(interval);
    }
  };
  const reload = (nextt = false) => {
    const videoid = nextt ? next.order_num : video.order_num;
    router.visit(route("course.learn", [slug, videoid]));
  };
  useEffect(() => {
    if (seconds <= 0) {
      reload(true);
    }
  }, [seconds]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    "div",
    {
      onContextMenu: (e) => e.preventDefault(),
      className: "row video-wrapper",
      children: ended ? /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          video.title,
          " Selesai di putar."
        ] }),
        next != null ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h3", { children: "Lanjutkan ke video berikutnya?" }),
          /* @__PURE__ */ jsxs("div", { className: "", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                className: "btn btn-danger m-2",
                onClick: () => reload(),
                children: [
                  /* @__PURE__ */ jsx("i", { className: "fas fa-redo" }),
                  " Putar ulang"
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                className: "btn btn-primary m-2",
                onClick: () => reload(true),
                children: [
                  /* @__PURE__ */ jsx("i", { className: "fas fa-forward" }),
                  " ",
                  "Lanjutkan"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm", children: [
            "Video ",
            next.title,
            " akan diputar otomatis dalam ",
            seconds,
            " detik",
            " "
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h3", { children: "Kerja bagus! semua video telah selsai." }),
          /* @__PURE__ */ jsxs("p", { children: [
            " ",
            "Teruslah belajar dan berlatih untuk menjadi apa yang kamu inginkan."
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "btn btn-primary",
              onClick: () => router.visit(route("courses.search")),
              children: "Cari kursus lainnya"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "video", children: [
        course.user_id == user.id && /* @__PURE__ */ jsx("div", { className: "info", children: /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("i", { className: "fas fa-info-circle" }),
          " Anda adalah pemilik kursus ini, video di tampilkan sebagai preview dan progress menonton tidak akan di simpan."
        ] }) }),
        /* @__PURE__ */ jsx(
          VideoJs,
          {
            onEnded,
            ontimeUpdate,
            updateProgress,
            options: videoJsOptions
          }
        )
      ] })
    }
  ) });
}
const __vite_glob_0_50 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: PlayVideo
}, Symbol.toStringTag, { value: "Module" }));
function Learn({ content, video, course, next, instructor, info_review_user }) {
  const loading = useLoading([]);
  const reload = (only) => {
    router.reload({
      only
    });
  };
  useEffect(() => {
    setTimeout(() => {
      reload(["content"]);
    }, 0);
  }, []);
  const [mobileShowContent, setMobileShowContent] = React.useState(false);
  return /* @__PURE__ */ jsx("div", { className: "rbt-style-guide-area ", children: /* @__PURE__ */ jsxs("div", { className: "row ", children: [
    /* @__PURE__ */ jsx("div", { className: "col-lg-3", children: /* @__PURE__ */ jsx(
      "div",
      {
        className: `rbt-default-sidebar2 content-video ${mobileShowContent ? "show" : ""} sticky-top rbt-shadow-box2 `,
        children: /* @__PURE__ */ jsxs("div", { className: "inner", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setMobileShowContent(false),
              className: "btn btn-lg btn-transparent btn-show-content",
              children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-left" })
            }
          ),
          content == void 0 ? /* @__PURE__ */ jsx(Skeleton, { count: 10, height: 50 }) : /* @__PURE__ */ jsx(
            ContentList,
            {
              content,
              onlyTitle: true,
              courseSlug: course == void 0 ? "" : course.data.slug,
              activeSection: content.find(
                (item) => item.section == video.section
              ).id,
              activeVideo: video.id
            }
          )
        ] })
      }
    ) }),
    /* @__PURE__ */ jsxs("div", { className: "col-lg-9", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setMobileShowContent(!mobileShowContent),
          className: "btn btn-sm btn-secondary m-4 px-4 btn-show-content",
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }),
            "Show Content"
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          id: "colorPalette",
          className: "rbt-elements-area bg-color-white rbt-shadow-box mb--60",
          children: /* @__PURE__ */ jsxs("div", { className: "", children: [
            /* @__PURE__ */ jsx("div", { className: "row g-5 ", children: !loading && /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
              PlayVideo,
              {
                course: course.data,
                next,
                video
              }
            ) }) }),
            /* @__PURE__ */ jsxs("div", { className: "row g-5 mt-2", children: [
              /* @__PURE__ */ jsx("div", { className: "col-7 ", children: /* @__PURE__ */ jsx("h4", { children: video.title }) }),
              /* @__PURE__ */ jsx("div", { className: "col-3 offset-2", children: /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    router.visit(
                      route("course.learn", [
                        course.data.slug,
                        next.slug
                      ])
                    );
                  },
                  type: "submit",
                  className: "rbt-btn btn-md hover-icon-reverse   w-100",
                  children: /* @__PURE__ */ jsxs("span", { className: "icon-reverse-wrapper", children: [
                    /* @__PURE__ */ jsx("span", { className: "btn-text", children: __("Video Selanjutnya") }),
                    /* @__PURE__ */ jsx("span", { className: "btn-icon", children: /* @__PURE__ */ jsx("i", { className: "feather-arrow-right" }) })
                  ] })
                }
              ) })
            ] }),
            /* @__PURE__ */ jsx("div", { class: "row g-5 mt-5", children: /* @__PURE__ */ jsxs(Tabs, { activeTab: "aboutcourse", children: [
              /* @__PURE__ */ jsx(
                Tabs.Tab,
                {
                  title: "Tentang Kursus",
                  id: "aboutcourse",
                  children: /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsxs("div", { className: "row ", children: [
                      /* @__PURE__ */ jsx("h4", { className: "title", children: __("Tentang Kursus Ini") }),
                      /* @__PURE__ */ jsx("p", { className: "mt-4 subtitle", children: course.data.about })
                    ] }),
                    /* @__PURE__ */ jsx("hr", { className: "mt-5" }),
                    /* @__PURE__ */ jsxs("div", { className: "row align-items-center py-4", children: [
                      /* @__PURE__ */ jsx("div", { className: "col-lg-12 col-sm-4", children: /* @__PURE__ */ jsx("p", { children: "Menurut Angka : " }) }),
                      /* @__PURE__ */ jsxs("div", { className: "col-lg-12 col-sm-6", children: [
                        /* @__PURE__ */ jsxs("p", { children: [
                          /* @__PURE__ */ jsx("i", { className: "feather-activity" }),
                          " ",
                          "Tingkat Keahlian :",
                          " ",
                          course.data.level
                        ] }),
                        /* @__PURE__ */ jsxs("p", { children: [
                          /* @__PURE__ */ jsx("i", { className: "feather-users" }),
                          " ",
                          "Peserta :",
                          " ",
                          course.data.summary.total_students,
                          " ",
                          "Peserta"
                        ] }),
                        /* @__PURE__ */ jsxs("p", { children: [
                          /* @__PURE__ */ jsx("i", { className: "feather-globe" }),
                          " ",
                          "Bahasa :",
                          " ",
                          course.data.language
                        ] }),
                        /* @__PURE__ */ jsxs("p", { children: [
                          /* @__PURE__ */ jsx("i", { className: "feather-clock" }),
                          " ",
                          "Durasi :",
                          " ",
                          course.data.summary.total_duration
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("hr", {}),
                    /* @__PURE__ */ jsxs("div", { className: "row py-4", children: [
                      /* @__PURE__ */ jsx("div", { className: "col-sm-4 col-lg-12", children: /* @__PURE__ */ jsx("p", { children: "Deskripsi" }) }),
                      /* @__PURE__ */ jsx("div", { className: "col-sm-6 col-lg-12", children: /* @__PURE__ */ jsx(
                        "div",
                        {
                          dangerouslySetInnerHTML: {
                            __html: course.data.details
                          }
                        }
                      ) })
                    ] })
                  ] })
                }
              ),
              /* @__PURE__ */ jsx(
                Tabs.Tab,
                {
                  title: "Deskripsi Video",
                  id: "descriptionvideo",
                  children: /* @__PURE__ */ jsx("p", { children: video.description })
                }
              ),
              /* @__PURE__ */ jsx(
                Tabs.Tab,
                {
                  title: "Instruktur",
                  id: "instructor",
                  onClick: () => {
                    reload(["instructor"]);
                  },
                  children: /* @__PURE__ */ jsx("div", { className: "row py-4", children: /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
                    InstructorArea,
                    {
                      instructor: instructor == void 0 ? void 0 : instructor.data,
                      withSummary: true,
                      isStudent: info_review_user.is_student,
                      userreview: info_review_user.review
                    }
                  ) }) })
                }
              )
            ] }) })
          ] })
        }
      )
    ] })
  ] }) });
}
Learn.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2, title: "Learn", footer: false });
const __vite_glob_0_49 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Learn
}, Symbol.toStringTag, { value: "Module" }));
function LiTab({ title, href = "#", active, target }) {
  return /* @__PURE__ */ jsx("li", { role: "presentation", children: /* @__PURE__ */ jsx(
    Link,
    {
      href,
      className: `tab-button ${active ? "active" : ""}`,
      id: "profile-tab",
      "data-bs-toggle": "tab",
      "data-bs-target": target,
      role: "tab",
      children: /* @__PURE__ */ jsx("span", { className: "title", children: __(title) })
    }
  ) });
}
function InputLabel({
  icon = false,
  label,
  type = "text",
  name,
  value,
  id,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", { className: "rbt-form-group", children: [
    /* @__PURE__ */ jsxs("label", { htmlFor: id, children: [
      icon && /* @__PURE__ */ jsx("i", { className: icon }),
      __(label)
    ] }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ...props,
        name,
        id,
        className: ` ${props.errors ? "invalid" : ""}`,
        type,
        value: value || ""
      }
    )
  ] });
}
function ChangePassword() {
  const { data, setData, processing, post, errors, reset } = useForm({
    current_password: "",
    password: "",
    password_confirmation: ""
  });
  const onChange = (e) => {
    setData(e.target.name, e.target.value);
  };
  const submit = (e) => {
    e.preventDefault();
    post(route("user.password.update"), {
      preserveScroll: true,
      preserveState: true,
      onSuccess: reset
    });
  };
  return /* @__PURE__ */ jsxs(
    "form",
    {
      onSubmit: submit,
      className: "rbt-profile-row rbt-default-form row row--15",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Current Password",
              id: "currentpassword",
              type: "password",
              errors: errors.current_password,
              name: "current_password",
              value: data.current_password,
              onChange
            }
          ),
          errors.current_password && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.current_password })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "New Password",
              id: "newpassword",
              type: "password",
              errors: errors.password,
              name: "password",
              value: data.password,
              onChange
            }
          ),
          errors.password && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.password })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12", children: /* @__PURE__ */ jsx(
          InputLabel,
          {
            label: "Confirm Password",
            id: "confirmpassword",
            type: "password",
            name: "password_confirmation",
            value: data.password_confirmation,
            onChange
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "col-12 mt--10", children: /* @__PURE__ */ jsx("div", { className: "rbt-form-group", children: /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            className: "rbt-btn btn-gradient",
            href: "#",
            children: processing ? /* @__PURE__ */ jsx(
              "span",
              {
                className: "spinner-border spinner-border-sm",
                role: "status",
                "aria-hidden": "true"
              }
            ) : __("Ubah kata sandi")
          }
        ) }) })
      ]
    }
  );
}
function Signature() {
  const sigCanvas = useRef({});
  const { sign } = usePage().props.user;
  const clear = () => {
    sigCanvas.current.clear();
  };
  const save = async () => {
    let sign2 = sigCanvas.current.getTrimmedCanvas().toDataURL("image/png");
    router.post(
      route("user.sign.update"),
      {
        sign: sign2
      },
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          clear();
        }
      }
    );
  };
  return /* @__PURE__ */ jsxs("div", { className: "row", children: [
    /* @__PURE__ */ jsx("div", { className: "signature-wrapper col-6", children: /* @__PURE__ */ jsx(
      ReactSignatureCanvas,
      {
        ref: sigCanvas,
        canvasProps: {
          width: 500,
          height: 200,
          className: "sigCanvas"
        }
      }
    ) }),
    /* @__PURE__ */ jsxs("div", { className: "col-6", children: [
      /* @__PURE__ */ jsx("p", { children: "Tanda tangan anda akan di tampilkan di sertifikat ketika pendaftar kursus telah selesai. kosongkan jika anda tidak memiliki kursus." }),
      /* @__PURE__ */ jsx("p", { children: "Tanda tangan anda saat ini : " }),
      /* @__PURE__ */ jsx("img", { src: sign, alt: "" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "col-12 mt--20", children: /* @__PURE__ */ jsxs("div", { className: "rbt-form-group", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: save,
          type: "submit",
          className: "rbt-btn btn-sm btn-gradient",
          children: "Simpan"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: clear,
          type: "submit",
          className: "m-4 rbt-btn btn-sm btn-black",
          children: "reset"
        }
      )
    ] }) })
  ] });
}
function ProfileForm({ user }) {
  const { data, setData, processing, post, errors } = useForm({
    first_name: user.first_name,
    last_name: user.last_name,
    username: user.username,
    phone: user.phone,
    email: user.email,
    bio: user.bio,
    work_as: user.work_as,
    skills: user.skills
  });
  const onChange = (e) => {
    setData(e.target.name, e.target.value);
  };
  const updateProfile = (e) => {
    e.preventDefault();
    post(route("user.profile-information.update"), {
      preserveScroll: true,
      preserveState: true
    });
  };
  return /* @__PURE__ */ jsxs(
    "form",
    {
      onSubmit: updateProfile,
      className: "rbt-profile-row rbt-default-form row row--15",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "First Name",
              id: "firstname",
              name: "first_name",
              errors: errors.first_name,
              value: data.first_name,
              onChange
            }
          ),
          errors.first_name && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.first_name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Last Name",
              id: "lastname",
              name: "last_name",
              errors: errors.last_name,
              value: data.last_name,
              onChange
            }
          ),
          errors.last_name && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.last_name })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: /* @__PURE__ */ jsx(
          InputLabel,
          {
            label: "Username",
            id: "username",
            readOnly: true,
            name: "username",
            value: data.username,
            onChange
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Phone",
              id: "phone",
              errors: errors.phone,
              name: "phone",
              type: "number",
              value: data.phone,
              onChange
            }
          ),
          errors.phone && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.phone })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Email",
              id: "email",
              name: "email",
              errors: errors.email,
              type: "email",
              value: data.email,
              onChange
            }
          ),
          errors.email && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.email })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-6 col-md-6 col-sm-6 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Skills",
              id: "skills",
              errors: errors.skills,
              name: "skills",
              value: data.skills,
              onChange
            }
          ),
          errors.skills && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.skills })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-lg-12 col-md-12 col-sm-12 col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Pekerjaan",
              id: "skills",
              errors: errors.work_as,
              name: "work_as",
              value: data.work_as,
              onChange
            }
          ),
          errors.work_as && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.work_as })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsxs("div", { className: "rbt-form-group", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "bio", children: "Bio" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                id: "bio",
                cols: 20,
                className: ` ${errors.bio ? "invalid" : ""}`,
                name: "bio",
                rows: 5,
                defaultValue: data.bio,
                onChange
              }
            )
          ] }),
          errors.bio && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.bio })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12 mt--20", children: /* @__PURE__ */ jsx("div", { className: "rbt-form-group", children: /* @__PURE__ */ jsx("button", { type: "submit", className: "rbt-btn btn-gradient", children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : "Update" }) }) })
      ]
    }
  );
}
function SocialLinks({ social_links }) {
  const [social, setSocial] = useState(JSON.parse(social_links || "{}"));
  const { data, setData, post, processing, errors } = useForm({
    facebook: social.facebook || "",
    instagram: social.instagram || "",
    website: social.website || ""
  });
  const handleChange = (e) => {
    setData(e.target.name, e.target.value);
  };
  const submit = (e) => {
    e.preventDefault();
    post(route("user.social_links.update"));
  };
  return /* @__PURE__ */ jsxs(
    "form",
    {
      onSubmit: submit,
      className: "rbt-profile-row rbt-default-form row row--15",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: "Facebook",
              icon: "feather-facebook",
              errors: errors.facebook,
              id: "facebook",
              name: "facebook",
              value: data.facebook,
              onChange: handleChange,
              type: "text",
              placeholder: "https://facebook.com/"
            }
          ),
          errors.facebook && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.facebook })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: " Instagram",
              icon: "feather-instagram",
              id: "instagram",
              name: "instagram",
              errors: errors.instagram,
              value: data.instagram,
              onChange: handleChange,
              type: "text",
              placeholder: "https://instagram.com/"
            }
          ),
          errors.instagram && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.instagram })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "col-12", children: [
          /* @__PURE__ */ jsx(
            InputLabel,
            {
              label: " Website",
              icon: "feather-globe",
              id: "website",
              name: "website",
              errors: errors.website,
              value: data.website,
              onChange: handleChange,
              type: "text",
              placeholder: "https://website.com/"
            }
          ),
          errors.website && /* @__PURE__ */ jsx("p", { className: "invalid-text", children: errors.website })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "col-12 mt--10", children: /* @__PURE__ */ jsx("div", { className: "rbt-form-group", children: /* @__PURE__ */ jsx("button", { type: "submit", className: "rbt-btn btn-gradient", children: processing ? /* @__PURE__ */ jsx("i", { className: "fa fa-spinner fa-spin" }) : __("Simpan") }) }) })
      ]
    }
  );
}
function validation$1(file) {
  if (file.type != "image/jpg" && file.type != "image/jpeg" && file.type != "image/png") {
    return {
      code: "file-type-not-allowed",
      message: "File type not allowed"
    };
  }
  if (file.size > 1e6) {
    return {
      code: "file-too-large",
      message: "File is too large"
    };
  }
  return null;
}
function UploadAvatar({ user }) {
  const [image, setImage] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const { getRootProps, getInputProps, fileRejections } = useDropzone({
    accept: "image/jpg, image/jpeg, image/png",
    validator: validation$1,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setAvatar(file);
      setImage(URL.createObjectURL(file));
    }
  });
  useEffect(() => {
    if (fileRejections.length > 0) {
      let message = fileRejections[0].errors[0].message;
      toast.error(message);
    }
  }, [fileRejections]);
  useEffect(() => {
    if (avatar != null) {
      const formData = new FormData();
      formData.append("avatar", avatar);
      router.post(route("user.avatar.update"), formData, {
        preserveScroll: true,
        preserveState: true
      });
    }
  }, [avatar]);
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(
    "div",
    {
      ...getRootProps({ className: "dropzone" }),
      className: "thumbnail rbt-avatars size-lg position-relative ",
      children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: image != null ? image : user.image,
            alt: "avatar",
            width: "50px",
            height: "20px"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "rbt-edit-photo-inner", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                document.getElementById("uploadavatar").click();
              },
              className: "rbt-edit-photo",
              title: "Upload Photo",
              children: /* @__PURE__ */ jsx("i", { className: "feather-camera" })
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "file",
              accept: "image/*",
              id: "uploadavatar",
              ...getInputProps()
            }
          )
        ] })
      ]
    }
  ) });
}
function validation(file) {
  if (file.type != "image/jpg" && file.type != "image/jpeg" && file.type != "image/png") {
    return {
      code: "file-type-not-allowed",
      message: "File type not allowed"
    };
  }
  if (file.size > 1e6) {
    return {
      code: "file-too-large",
      message: "File is too large"
    };
  }
  return null;
}
function UploadCover({ previewCover, setPreviewCover }) {
  const [cover, setCover] = useState(null);
  const { getRootProps, getInputProps, fileRejections } = useDropzone({
    accept: "image/jpg, image/jpeg, image/png",
    validator: validation,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setCover(file);
      setPreviewCover(URL.createObjectURL(file));
    }
  });
  useEffect(() => {
    if (fileRejections.length > 0) {
      let message = fileRejections[0].errors[0].message;
      toast.error(message);
    }
  }, [fileRejections]);
  useEffect(() => {
    if (cover != null) {
      const formData = new FormData();
      formData.append("cover", cover);
      router.post(route("user.cover.update"), formData, {
        preserveScroll: true,
        preserveState: true
      });
    }
  }, [cover]);
  return /* @__PURE__ */ jsx("div", { className: "rbt-tutor-information-right", ...getRootProps(), children: /* @__PURE__ */ jsxs("div", { className: "tutor-btn", children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          document.getElementById("uploadcover").click();
        },
        className: "rbt-btn btn-sm btn-border color-white radius-round-10",
        children: __("Drag / Klik untuk mengunggah sampul")
      }
    ),
    /* @__PURE__ */ jsx(
      "input",
      {
        id: "uploadcover",
        className: "hidden",
        type: "file",
        ...getInputProps(),
        accept: "image/*"
      }
    )
  ] }) });
}
function LeftBar() {
  const { user } = usePage().props;
  return /* @__PURE__ */ jsx("div", { className: "col-lg-3  leftbar", children: /* @__PURE__ */ jsx("div", { className: "rbt-default-sidebar sticky-top rbt-shadow-box rbt-gradient-border d-lg-block", children: /* @__PURE__ */ jsx("div", { className: "inner", children: /* @__PURE__ */ jsx("div", { className: "content-item-content", children: /* @__PURE__ */ jsxs("div", { className: "rbt-default-sidebar-wrapper", children: [
    /* @__PURE__ */ jsx("div", { className: "section-title mb--20", children: /* @__PURE__ */ jsxs("h6", { className: "rbt-title-style-2", children: [
      "Welcome, ",
      user.first_name
    ] }) }),
    /* @__PURE__ */ jsx("nav", { className: "mainmenu-nav", children: /* @__PURE__ */ jsxs("ul", { className: "dashboard-mainmenu rbt-default-sidebar-list", children: [
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: `${route().current() == "student.courses" ? "active" : ""}`,
          href: route("student.courses"),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-book-open" }),
            /* @__PURE__ */ jsx("span", { children: __("Daftar Kursus") })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: `${route().current() == "student.wishlists" ? "active" : ""}`,
          href: route("student.wishlists"),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-bookmark" }),
            /* @__PURE__ */ jsx("span", { children: "Wishlist" })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: `${route().current() == "student.reviews" ? "active" : ""}`,
          href: route("student.reviews"),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-star" }),
            /* @__PURE__ */ jsx("span", { children: __("Review Anda") })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: `${route().current() == "student.order.histories" ? "active" : ""}`,
          href: route(
            "student.order.histories"
          ),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-shopping-bag" }),
            /* @__PURE__ */ jsx("span", { children: __("Riwayat Transaksi") })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "section-title mt--40 mb--20", children: /* @__PURE__ */ jsx("h6", { className: "rbt-title-style-2", children: "User" }) }),
    /* @__PURE__ */ jsx("nav", { className: "mainmenu-nav", children: /* @__PURE__ */ jsxs("ul", { className: "dashboard-mainmenu rbt-default-sidebar-list", children: [
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          className: `${route().current() == "user.settings" ? "active" : ""}`,
          href: route("user.settings"),
          children: [
            /* @__PURE__ */ jsx("i", { className: "feather-settings" }),
            /* @__PURE__ */ jsx("span", { children: __("Pengaturan") })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "index.html", children: [
        /* @__PURE__ */ jsx("i", { className: "feather-log-out" }),
        /* @__PURE__ */ jsx("span", { children: "Logout" })
      ] }) })
    ] }) })
  ] }) }) }) }) });
}
function Settings({ user }) {
  const [previewCover, setPreviewCover] = useState(null);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx(LeftBar, {}),
      /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-content bg-color-white rbt-shadow-box", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __("Pengaturan") }) }),
        /* @__PURE__ */ jsx("div", { className: "advance-tab-button mb--30", children: /* @__PURE__ */ jsxs(
          "ul",
          {
            className: "nav nav-tabs tab-button-style-2 justify-content-start",
            id: "settinsTab-4",
            role: "tablist",
            children: [
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Profile",
                  target: "#profile",
                  active: true
                }
              ),
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Password",
                  target: "#password"
                }
              ),
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Social Media",
                  target: "#social"
                }
              ),
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Tanda Tangan",
                  target: "#sign"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "tab-content", children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "tab-pane fade active show",
              id: "profile",
              role: "tabpanel",
              "aria-labelledby": "profile-tab",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "rbt-dashboard-content-wrapper", children: [
                  /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: "tutor-bg-photo bg_image  height-245",
                      style: {
                        backgroundImage: `url(${previewCover != null ? previewCover : user.cover})`
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "rbt-tutor-information", children: [
                    /* @__PURE__ */ jsx("div", { className: "rbt-tutor-information-left", children: /* @__PURE__ */ jsx(
                      UploadAvatar,
                      {
                        user
                      }
                    ) }),
                    /* @__PURE__ */ jsx(
                      UploadCover,
                      {
                        previewCover,
                        setPreviewCover,
                        user
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsx(ProfileForm, { user })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "tab-pane fade",
              id: "password",
              role: "tabpanel",
              "aria-labelledby": "password-tab",
              children: /* @__PURE__ */ jsx(ChangePassword, {})
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "tab-pane fade",
              id: "social",
              role: "tabpanel",
              "aria-labelledby": "social-tab",
              children: /* @__PURE__ */ jsx(
                SocialLinks,
                {
                  social_links: user.social_links
                }
              )
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "tab-pane fade",
              id: "sign",
              role: "tabpanel",
              "aria-labelledby": "social-tab",
              children: /* @__PURE__ */ jsx(Signature, {})
            }
          )
        ] })
      ] }) }) })
    ] }) }) }) }) })
  ] });
}
Settings.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_51 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Settings
}, Symbol.toStringTag, { value: "Module" }));
function SkeletonCourse(count = 1) {
  return /* @__PURE__ */ jsx(Fragment, { children: Array(count).fill().map((item, index2) => /* @__PURE__ */ jsx("div", { className: "col-lg-4 col-md-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover ", children: [
    /* @__PURE__ */ jsx(Skeleton, { height: 150 }),
    /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
      /* @__PURE__ */ jsxs("div", { className: "rbt-card-top", children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-review", children: /* @__PURE__ */ jsx(Skeleton, { width: 150 }) }),
        /* @__PURE__ */ jsx(Skeleton, { width: 50, height: 30 })
      ] }),
      /* @__PURE__ */ jsx("h4", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(Skeleton, { height: 30, className: true }) }),
      /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Skeleton, { width: 100, height: 30 }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Skeleton, { width: 100, height: 30 }) })
      ] })
    ] })
  ] }) }, index2)) });
}
function SingleEnrolledCourse({ course, onReviewClick, ...props }) {
  return /* @__PURE__ */ jsx("div", { ...props, className: "col-lg-4 col-md-6 col-12", children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover", children: [
    /* @__PURE__ */ jsx("div", { className: "rbt-card-img", children: /* @__PURE__ */ jsx(Link, { href: route("course.learn", course.slug), children: /* @__PURE__ */ jsx("img", { src: course.thumbnail, alt: course.name }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
      /* @__PURE__ */ jsx("div", { className: "rbt-card-top", children: /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "rating",
            onClick: () => onReviewClick(course),
            children: /* @__PURE__ */ jsx(
              RatingStar,
              {
                rating: course.reviews.length > 0 ? course.reviews[0].rating : 0
              }
            )
          }
        ),
        /* @__PURE__ */ jsxs("span", { className: "rating-count text-muted", children: [
          " ",
          __("Review anda")
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("h4", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(Link, { href: route("course.learn", course.slug), children: course.name }) }),
      /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("i", { className: "feather-book" }),
          course.videos_count,
          " Lessons"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("i", { className: "feather-user" }),
          course.instructor.first_name,
          " ",
          course.instructor.last_name
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "rbt-progress-style-1 mb--20 mt--10", children: /* @__PURE__ */ jsxs("div", { className: "single-progress", children: [
          /* @__PURE__ */ jsx("h6", { className: "rbt-title-style-2 mb--10", children: "Progress" }),
          /* @__PURE__ */ jsxs("div", { className: "progress", children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "progress-bar wow fadeInLeft bar-color-success",
                "data-wow-duration": "0.5s",
                "data-wow-delay": ".3s",
                role: "progressbar",
                style: {
                  width: `${course.pivot.progress}%`
                },
                "aria-valuenow": 90,
                "aria-valuemin": 0,
                "aria-valuemax": 100
              }
            ),
            /* @__PURE__ */ jsxs("span", { className: "rbt-title-style-2 progress-number", children: [
              course.pivot.progress,
              "%"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "rbt-card-bottom", children: /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              window.location.href = route(
                "certificate",
                course.enrollment_id
              );
            },
            className: "rbt-btn btn-sm bg-primary-opacity w-100 text-center",
            children: "Download Certificate"
          }
        ) })
      ] })
    ] })
  ] }) });
}
function Courses() {
  const [activeCourses, setActiveCourses] = useState([]);
  const [completedCourses, setCompletedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const getData = () => {
    setLoading(true);
    router.reload({
      only: ["activeCourses", "completedCourses"],
      onSuccess: (results) => {
        setActiveCourses(results.props.activeCourses);
        setCompletedCourses(results.props.completedCourses);
        console.log(results.props);
        setLoading(false);
      }
    });
  };
  useEffect(() => {
    getData();
  }, []);
  const [showPopup, setShowPopup] = useState(false);
  const [review, setReview] = useState({
    rating: 0,
    review: "",
    name: null,
    reviewable_id: null
  });
  const onReviewClick = (course) => {
    setReview({
      rating: course.reviews.length > 0 ? course.reviews[0].rating : 0,
      review: course.reviews.length > 0 ? course.reviews[0].review : "",
      name: course.name,
      reviewable_id: course.id
    });
    setShowPopup(true);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        FormReview,
        {
          review,
          showPopup,
          setShowPopup,
          getData,
          setReview
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
        /* @__PURE__ */ jsx(LeftBar, {}),
        /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-content bg-color-white rbt-shadow-box", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
          /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __(
            "Kursus yang diikuti"
          ) }) }),
          /* @__PURE__ */ jsx("div", { className: "advance-tab-button mb--30", children: /* @__PURE__ */ jsxs(
            "ul",
            {
              className: "nav nav-tabs tab-button-style-2 justify-content-start",
              id: "myTab-4",
              role: "tablist",
              children: [
                /* @__PURE__ */ jsx(
                  LiTab,
                  {
                    title: "Kursus Aktif",
                    active: true,
                    target: "#profile-4"
                  }
                ),
                /* @__PURE__ */ jsx(
                  LiTab,
                  {
                    title: "Kursus Selesai",
                    target: "#contact-4"
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "tab-content", children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-pane fade active show",
                id: "profile-4",
                role: "tabpanel",
                "aria-labelledby": "profile-tab-4",
                children: /* @__PURE__ */ jsx("div", { className: "row g-5", children: loading ? /* @__PURE__ */ jsx(
                  SkeletonCourse,
                  {
                    count: 3
                  }
                ) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  activeCourses.data.length === 0 && /* @__PURE__ */ jsx(NoData, { message: "Tidak ada kursus aktif" }),
                  activeCourses.data.map(
                    (course, i) => /* @__PURE__ */ jsx(
                      SingleEnrolledCourse,
                      {
                        onReviewClick,
                        course
                      },
                      i
                    )
                  )
                ] }) })
              }
            ),
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "tab-pane fade",
                id: "contact-4",
                role: "tabpanel",
                "aria-labelledby": "contact-tab-4",
                children: /* @__PURE__ */ jsx("div", { className: "row g-5", children: loading ? /* @__PURE__ */ jsx(
                  SkeletonCourse,
                  {
                    count: 3
                  }
                ) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  completedCourses.data.length == 0 && /* @__PURE__ */ jsx(NoData, {}),
                  completedCourses.data.map(
                    (course, i) => /* @__PURE__ */ jsx(
                      SingleEnrolledCourse,
                      {
                        onReviewClick,
                        course
                      },
                      i
                    )
                  )
                ] }) })
              }
            )
          ] })
        ] }) }) })
      ] }) }) }) }) })
    ] })
  ] });
}
Courses.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_52 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Courses
}, Symbol.toStringTag, { value: "Module" }));
function ListReviews({ instructor_review, course_review }) {
  console.log(instructor_review);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx(LeftBar, {}),
      /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-content bg-color-white rbt-shadow-box", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __(
          "Daftar Review Anda"
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "advance-tab-button mb--30", children: /* @__PURE__ */ jsxs(
          "ul",
          {
            className: "nav nav-tabs tab-button-style-2 justify-content-start",
            id: "myTab-4",
            role: "tablist",
            children: [
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Kursus Review",
                  active: true,
                  target: "#profile-4"
                }
              ),
              /* @__PURE__ */ jsx(
                LiTab,
                {
                  title: "Instuktur Review",
                  target: "#contact-4"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "tab-content", children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "tab-pane fade active show",
              id: "profile-4",
              role: "tabpanel",
              "aria-labelledby": "profile-tab-4",
              children: [
                /* @__PURE__ */ jsx("div", { className: "row g-5", children: /* @__PURE__ */ jsxs("table", { className: "rbt-table table table-borderless", children: [
                  /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Kursus"
                    ) }),
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Rating"
                    ) }),
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Terakhir Diperbarui"
                    ) })
                  ] }) }),
                  /* @__PURE__ */ jsx("tbody", { children: course_review.data.map(
                    (item) => /* @__PURE__ */ jsxs("tr", { children: [
                      /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { href: "#", children: item.reviewable.name }) }),
                      /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                        RatingStar,
                        {
                          rating: item.rating
                        }
                      ) }),
                      /* @__PURE__ */ jsx("td", { children: item.updated_at })
                    ] })
                  ) })
                ] }) }),
                /* @__PURE__ */ jsx(
                  Pagination,
                  {
                    preservedState: true,
                    preserverScroll: true,
                    meta: course_review
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "tab-pane fade",
              id: "contact-4",
              role: "tabpanel",
              "aria-labelledby": "contact-tab-4",
              children: [
                /* @__PURE__ */ jsx("div", { className: "row g-5", children: /* @__PURE__ */ jsxs("table", { className: "rbt-table table table-borderless", children: [
                  /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Instuktur"
                    ) }),
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Rating"
                    ) }),
                    /* @__PURE__ */ jsx("th", { children: __(
                      "Terakhir Diperbarui"
                    ) })
                  ] }) }),
                  /* @__PURE__ */ jsx("tbody", { children: instructor_review.data.map(
                    (item) => /* @__PURE__ */ jsxs("tr", { children: [
                      /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs(Link, { href: "#", children: [
                        item.reviewable.first_name,
                        " ",
                        item.reviewable.last_name
                      ] }) }),
                      /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                        RatingStar,
                        {
                          rating: item.rating
                        }
                      ) }),
                      /* @__PURE__ */ jsx("td", { children: item.updated_at })
                    ] })
                  ) })
                ] }) }),
                /* @__PURE__ */ jsx(
                  Pagination,
                  {
                    preservedState: true,
                    preserverScroll: true,
                    meta: instructor_review
                  }
                )
              ]
            }
          )
        ] })
      ] }) }) })
    ] }) }) }) }) }) })
  ] });
}
ListReviews.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_54 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ListReviews
}, Symbol.toStringTag, { value: "Module" }));
function OrderHistories({ orderHistories }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx(LeftBar, {}),
      /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-content bg-color-white rbt-shadow-box", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __(
          "Riwayat Transaksi"
        ) }) }),
        /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-table table-responsive mobile-table-750", children: /* @__PURE__ */ jsxs("table", { className: "rbt-table table table-borderless", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Order ID" }),
            /* @__PURE__ */ jsx("th", { children: __(
              "Kursus"
            ) }),
            /* @__PURE__ */ jsx("th", { children: __(
              "Tanggal"
            ) }),
            /* @__PURE__ */ jsx("th", { children: __(
              "Harga"
            ) }),
            /* @__PURE__ */ jsx("th", { children: "Status" }),
            /* @__PURE__ */ jsx("th", {})
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: orderHistories.map(
            (history) => /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: /* @__PURE__ */ jsx(
                Link,
                {
                  href: history.status == "pending" ? route(
                    "course.checkout.success",
                    history.id
                  ) : "#",
                  children: history.order_reference
                }
              ) }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                Link,
                {
                  href: route(
                    "course.show",
                    history.course.slug
                  ),
                  children: history.course.name
                }
              ) }),
              /* @__PURE__ */ jsx("td", { children: history.created_at }),
              /* @__PURE__ */ jsx("td", { children: history.price.toLocaleString() }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(
                "span",
                {
                  className: `rbt-badge-5 bg-color-${history.status == "success" ? "success" : "warning"}-opacity color-${history.status == "success" ? "success" : "warning"}`,
                  children: history.status
                }
              ) }),
              /* @__PURE__ */ jsx("td", { children: history.status == "success" ? /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => {
                    window.open(
                      route(
                        "invoice",
                        history.id
                      ),
                      "_blank"
                    );
                  },
                  className: "btn btn-sm  btn-primary",
                  children: [
                    __(
                      "Faktur"
                    ),
                    " ",
                    /* @__PURE__ */ jsx("i", { className: "fas fa-eye" })
                  ]
                }
              ) }) : /* @__PURE__ */ jsx(Fragment, { children: history.payment_details != null && /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    window.open(
                      JSON.parse(
                        history.payment_details
                      ).pdf_url,
                      "_blank"
                    );
                  },
                  className: "btn btn-sm btn-secondary",
                  children: __(
                    "Download"
                  )
                }
              ) }) })
            ] })
          ) })
        ] }) })
      ] }) }) })
    ] }) }) }) }) }) })
  ] });
}
OrderHistories.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_55 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: OrderHistories
}, Symbol.toStringTag, { value: "Module" }));
function Wishlists({ wishlists }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Toaster, {}),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom", children: /* @__PURE__ */ jsx("div", { className: "container", children: /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("div", { className: "col-lg-12", children: /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
      /* @__PURE__ */ jsx(LeftBar, {}),
      /* @__PURE__ */ jsx("div", { className: "col-lg-9", children: /* @__PURE__ */ jsx("div", { className: "rbt-dashboard-content bg-color-white rbt-shadow-box", children: /* @__PURE__ */ jsxs("div", { className: "content", children: [
        /* @__PURE__ */ jsx("div", { className: "section-title", children: /* @__PURE__ */ jsx("h4", { className: "rbt-title-style-3", children: __("Daftar Keinginan") }) }),
        /* @__PURE__ */ jsxs("div", { className: "row g-5", children: [
          wishlists.data.length == 0 && /* @__PURE__ */ jsx(
            NoData,
            {
              button: false
            }
          ),
          wishlists.data.map(
            (wishlist) => /* @__PURE__ */ jsx(
              "div",
              {
                className: "col-lg-4 col-md-6 col-12",
                children: /* @__PURE__ */ jsxs("div", { className: "rbt-card variation-01 rbt-hover", children: [
                  /* @__PURE__ */ jsx("div", { className: "rbt-card-img", children: /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: route(
                        "course.show",
                        wishlist.course.slug
                      ),
                      children: /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: wishlist.course.thumbnail,
                          alt: wishlist.course.name
                        }
                      )
                    }
                  ) }),
                  /* @__PURE__ */ jsxs("div", { className: "rbt-card-body", children: [
                    /* @__PURE__ */ jsxs("div", { className: "rbt-card-top", children: [
                      /* @__PURE__ */ jsxs("div", { className: "rbt-review", children: [
                        /* @__PURE__ */ jsx("div", { className: "rating", children: /* @__PURE__ */ jsx(
                          RatingStar,
                          {
                            rating: wishlist.course.reviews_avg_rating
                          }
                        ) }),
                        /* @__PURE__ */ jsxs("span", { className: "rating-count", children: [
                          " ",
                          "(",
                          " ",
                          wishlist.course.reviews_count,
                          " ",
                          "Reviews)"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsx("div", { className: "rbt-bookmark-btn", children: /* @__PURE__ */ jsx(
                        ButtonWithConfirm,
                        {
                          text: "Anda yakin ingin menghapus wishlist ini?",
                          title: "Hapus Wishlist",
                          onConfirm: () => {
                            router.post(
                              route(
                                "course.add_or_remove_wishlist",
                                wishlist.course.id
                              ),
                              {}
                            );
                          },
                          children: /* @__PURE__ */ jsx(
                            "button",
                            {
                              className: "rbt-round-btn",
                              title: "delete",
                              children: /* @__PURE__ */ jsx("i", { className: "feather-trash-2" })
                            }
                          )
                        }
                      ) })
                    ] }),
                    /* @__PURE__ */ jsx("h4", { className: "rbt-card-title", children: /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route(
                          "course.show",
                          wishlist.course.slug
                        ),
                        children: wishlist.course.name
                      }
                    ) }),
                    /* @__PURE__ */ jsxs("ul", { className: "rbt-meta", children: [
                      /* @__PURE__ */ jsxs("li", { children: [
                        /* @__PURE__ */ jsx("i", { className: "feather-book" }),
                        wishlist.course.videos_count,
                        " ",
                        "Videos"
                      ] }),
                      /* @__PURE__ */ jsxs("li", { children: [
                        /* @__PURE__ */ jsx("i", { className: "feather-users" }),
                        wishlist.course.students_count,
                        " ",
                        "Students"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("div", { className: "rbt-card-bottom", children: /* @__PURE__ */ jsxs("div", { className: "rbt-price", children: [
                      "Rp.",
                      " ",
                      /* @__PURE__ */ jsx("span", { className: "current-price", children: wishlist.course.discount != null ? wishlist.course.discount.price && wishlist.course.discount.price.toLocaleString() : wishlist.course.price && wishlist.course.price.toLocaleString() }),
                      /* @__PURE__ */ jsx("span", { className: "off-price", children: wishlist.course.discount != null ? wishlist.course.price.toLocaleString() : "" })
                    ] }) })
                  ] })
                ] })
              },
              wishlist.id
            )
          )
        ] })
      ] }) }) })
    ] }) }) }) }) }) })
  ] });
}
Wishlists.layout = (page2) => /* @__PURE__ */ jsx(App, { children: page2 });
const __vite_glob_0_56 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wishlists
}, Symbol.toStringTag, { value: "Module" }));
createServer(
  (page2) => createInertiaApp({
    page: page2,
    render: ReactDOMServer.renderToString,
    resolve: (name) => {
      const pages = /* @__PURE__ */ Object.assign({ "./Pages/Admin/Categories.jsx": __vite_glob_0_0, "./Pages/Admin/ChartDashboard.jsx": __vite_glob_0_1, "./Pages/Admin/Courses/Index.jsx": __vite_glob_0_2, "./Pages/Admin/Courses/Review.jsx": __vite_glob_0_3, "./Pages/Admin/Courses/ReviewContent.jsx": __vite_glob_0_4, "./Pages/Admin/Courses/Unpublish.jsx": __vite_glob_0_5, "./Pages/Admin/Discounts/Index.jsx": __vite_glob_0_6, "./Pages/Admin/Enrollments/Index.jsx": __vite_glob_0_7, "./Pages/Admin/Index.jsx": __vite_glob_0_8, "./Pages/Admin/Login.jsx": __vite_glob_0_9, "./Pages/Admin/Pages/Create.jsx": __vite_glob_0_10, "./Pages/Admin/Pages/Edit.jsx": __vite_glob_0_11, "./Pages/Admin/Pages/Index.jsx": __vite_glob_0_12, "./Pages/Admin/Payments.jsx": __vite_glob_0_13, "./Pages/Admin/Payouts/Index.jsx": __vite_glob_0_14, "./Pages/Admin/Reviews/Index.jsx": __vite_glob_0_15, "./Pages/Admin/Settings/AwsSetting.jsx": __vite_glob_0_16, "./Pages/Admin/Settings/Google.jsx": __vite_glob_0_17, "./Pages/Admin/Settings/Index.jsx": __vite_glob_0_18, "./Pages/Admin/Settings/Smtp.jsx": __vite_glob_0_19, "./Pages/Admin/Settings/ThirdParty.jsx": __vite_glob_0_20, "./Pages/Admin/Settings/Trx.jsx": __vite_glob_0_21, "./Pages/Admin/Transaction/Index.jsx": __vite_glob_0_22, "./Pages/Admin/Transaction/Show.jsx": __vite_glob_0_23, "./Pages/Admin/Users/Edit.jsx": __vite_glob_0_24, "./Pages/Admin/Users/Index.jsx": __vite_glob_0_25, "./Pages/Auth/ForgotPassword.jsx": __vite_glob_0_26, "./Pages/Auth/Login.jsx": __vite_glob_0_27, "./Pages/Auth/Register.jsx": __vite_glob_0_28, "./Pages/Auth/ResetPassword.jsx": __vite_glob_0_29, "./Pages/ContactUs.jsx": __vite_glob_0_30, "./Pages/Course/Breadcrumb.jsx": __vite_glob_0_31, "./Pages/Course/Search.jsx": __vite_glob_0_32, "./Pages/Course/Show.jsx": __vite_glob_0_33, "./Pages/Course/Topic.jsx": __vite_glob_0_34, "./Pages/Course/backuptopic.jsx": __vite_glob_0_35, "./Pages/Error.jsx": __vite_glob_0_36, "./Pages/Home.jsx": __vite_glob_0_37, "./Pages/Instructor/Courses.jsx": __vite_glob_0_38, "./Pages/Instructor/Dashboard.jsx": __vite_glob_0_39, "./Pages/Instructor/GrafikDashboard.jsx": __vite_glob_0_40, "./Pages/Instructor/ManageCourse/Basic.jsx": __vite_glob_0_41, "./Pages/Instructor/ManageCourse/Content.jsx": __vite_glob_0_42, "./Pages/Instructor/ManageCourse/Settings.jsx": __vite_glob_0_43, "./Pages/Instructor/Payouts.jsx": __vite_glob_0_44, "./Pages/Page.jsx": __vite_glob_0_45, "./Pages/ShowUser.jsx": __vite_glob_0_46, "./Pages/User/Checkout/Checkout.jsx": __vite_glob_0_47, "./Pages/User/Checkout/Success.jsx": __vite_glob_0_48, "./Pages/User/Course/Learn.jsx": __vite_glob_0_49, "./Pages/User/Course/PlayVideo.jsx": __vite_glob_0_50, "./Pages/User/Settings.jsx": __vite_glob_0_51, "./Pages/User/Student/Courses.jsx": __vite_glob_0_52, "./Pages/User/Student/FormReview.jsx": __vite_glob_0_53, "./Pages/User/Student/ListReviews.jsx": __vite_glob_0_54, "./Pages/User/Student/OrderHistories.jsx": __vite_glob_0_55, "./Pages/User/Student/Wishlists.jsx": __vite_glob_0_56 });
      return pages[`./Pages/${name}.jsx`];
    },
    setup: ({ App: App2, props }) => /* @__PURE__ */ jsx(App2, { ...props })
  })
);
