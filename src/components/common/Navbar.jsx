import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AiOutlineMenu, AiOutlineShoppingCart } from "react-icons/ai";
import { BsChevronDown } from "react-icons/bs";

import logo from "../../assets/Logo/Logo-Full-Light.png";
import { NavbarLinks } from "../../data/navbar-links";
import { apiConnector } from "../../services/apiconnector";
import { categories } from "../../services/apis";
import { ACCOUNT_TYPE } from "../../utils/constants";

import ProfileDropdown from "../core/Auth/ProfileDropDown";
import ProgressBar from "./progressbar";

function Navbar() {
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);
  const location = useLocation();

  const [subLinks, setSubLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const res = await apiConnector("GET", categories.CATEGORIES_API);
        setSubLinks(res.data.data);
      } catch (error) {
        console.error("Could not fetch Categories.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const matchRoute = (route) => location.pathname === route;

  return (
    <div className="navbarContainer sticky top-0 left-0 right-0 z-50">
      <div className="border-b border-richblack-800 bg-black">
        <div className="mx-auto flex w-full max-w-maxContent flex-wrap items-center justify-between gap-4 px-4 py-3">
          <div className="flex w-full items-center justify-between gap-3 lg:w-auto">
            <Link to="/">
              <img src={logo} alt="Logo" className="h-10 w-auto sm:h-11" />
            </Link>

            <button
              type="button"
              className="inline-flex rounded-md p-2 text-2xl text-richblack-25 lg:hidden"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? "✕" : <AiOutlineMenu />}
            </button>
          </div>

          <div
            className={`${
              mobileMenuOpen ? "flex" : "hidden"
            } w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-8`}
          >
            <nav className="w-full lg:w-auto">
              <ul className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                {NavbarLinks.map(({ title, path }, index) => (
                  <li
                    key={index}
                    className="relative cursor-pointer"
                    {...(title === "Catalog"
                      ? {
                          onMouseEnter: () => setDropdownOpen(true),
                          onMouseLeave: () => setDropdownOpen(false),
                        }
                      : {})}
                  >
                    {title === "Catalog" ? (
                      <div className="flex items-center gap-1 text-richblack-25 transition hover:text-yellow-25">
                        <span>{title}</span>
                        <BsChevronDown />
                        {dropdownOpen && (
                          <div className="absolute left-0 top-full z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] rounded-lg bg-white p-4 text-black shadow-lg">
                            {loading ? (
                              <p className="text-center">Loading...</p>
                            ) : subLinks?.length ? (
                              subLinks
                                .filter((sub) => sub?.courses?.length > 0)
                                .map((sub, i) => (
                                  <Link
                                    key={i}
                                    to={`/catalog/${sub.name
                                      .split(" ")
                                      .join("-")
                                      .toLowerCase()}`}
                                    className="block rounded px-2 py-2 hover:bg-gray-200"
                                    onClick={() => setDropdownOpen(false)}
                                  >
                                    {sub.name}
                                  </Link>
                                ))
                            ) : (
                              <p className="text-center">No Courses Found</p>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link to={path} className="block py-1">
                        <span
                          className={`${
                            matchRoute(path)
                              ? "text-yellow-25"
                              : "text-richblack-25"
                          } transition hover:text-yellow-25`}
                        >
                          {title}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex w-full flex-col gap-4 lg:w-auto lg:flex-row lg:items-center">
              {user && user.accountType !== ACCOUNT_TYPE.INSTRUCTOR && (
                <Link
                  to="/dashboard/cart"
                  className="relative inline-flex w-fit items-center"
                >
                  <AiOutlineShoppingCart className="text-2xl text-white" />
                  {totalItems > 0 && (
                    <span className="absolute -bottom-2 -right-2 rounded-full bg-yellow-500 px-1 text-xs text-black">
                      {totalItems}
                    </span>
                  )}
                </Link>
              )}

              {!token ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link to="/login">
                    <button className="rounded bg-yellow-50 px-4 py-2 text-black">
                      Login
                    </button>
                  </Link>
                  <Link to="/signup">
                    <button className="rounded bg-blue-500 px-4 py-2 text-white">
                      Sign Up
                    </button>
                  </Link>
                </div>
              ) : (
                <ProfileDropdown />
              )}
            </div>
          </div>
        </div>
      </div>

      <ProgressBar />
    </div>
  );
}

export default Navbar;
