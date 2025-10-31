import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "../assets";
import SearchForm from "./Search-Form";
import { MyContext } from "../Context";

const Navbar = () => {
  const [wishCount, setWishCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { state } = useContext(MyContext);

  useEffect(() => {
    if (state.wishlist) {
      setWishCount(state.wishlist.length > 9 ? "9+" : state.wishlist.length);
    }
  }, [state.wishlist]);

  useEffect(() => {
    if (state.cart) {
      setCartCount(state.cart.length > 9 ? "9+" : state.cart.length);
    }
  }, [state.cart]);

  return (
    <nav className="container mx-auto px-4 py-3 2xl:px-40">
      {/* TOP NAV */}
      <div className="hidden md:flex justify-between items-center text-sm text-second">
        <ul className="flex items-center gap-5">
          <li><NavLink to={"/about"}>О компании</NavLink></li>
          <li><NavLink to={"/delivery"}>Доставка и оплата</NavLink></li>
          <li><NavLink to={"/ages"}>Возврат</NavLink></li>
          <li><NavLink to={"/warranty"}>Гарантии</NavLink></li>
          <li><NavLink to={"/contact"}>Контакты</NavLink></li>
          <li><NavLink to={"/blog"}>Блог</NavLink></li>
        </ul>
        <div className="flex items-center gap-5">
          <p>8 (800) 890-46-56</p>
          <a href="tel:88008904656" className="text-blue-600 hover:underline">
            Заказать звонок
          </a>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="mt-4 flex justify-between items-center gap-4">
        {/* Logo */}
        <Link to="/">
          <img className="w-40 md:w-52" src={Logo} alt="logo" />
        </Link>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-lg">
          <SearchForm />
        </div>

        {/* Icons */}
        <ul className="flex items-center gap-4">
          <li>
            <Link to={"/favorites"} className="flex items-center text-sm justify-center flex-col">
              <div className="relative w-min h-min">
                <i className="fa-regular text-2xl fa-heart"></i>
                <div className="absolute p-0.5 -top-2 -end-3 bg-red-500 rounded-full h-5 flex items-center justify-center text-white text-sm min-w-5">
                  {wishCount}
                </div>
              </div>
              <span className="hidden sm:block">Избранное</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center text-sm justify-center flex-col">
              <i className="fa text-2xl fa-signal"></i>
              <span className="hidden sm:block">Сравнение</span>
            </Link>
          </li>
          <li>
            <Link to={"/cart"} className="flex items-center text-sm justify-center flex-col">
              <div className="relative w-min h-min">
                <i className="fa fa-shopping-cart text-2xl"></i>
                <div className="absolute p-0.5 -top-2 -end-3 bg-red-500 rounded-full h-5 flex items-center justify-center text-white text-sm min-w-5">
                  {cartCount}
                </div>
              </div>
              <span className="hidden sm:block">Корзинка</span>
            </Link>
          </li>

          {/* Mobile Menu Button */}
          <li className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl text-gray-700"
            >
              <i className={`fa ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
            </button>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-3 bg-white shadow-lg rounded-xl p-4 space-y-3">
          <SearchForm />
          <ul className="flex flex-col gap-3 text-sm text-second">
            <li><NavLink to={"/about"} onClick={() => setMenuOpen(false)}>О компании</NavLink></li>
            <li><NavLink to={"/delivery"} onClick={() => setMenuOpen(false)}>Доставка и оплата</NavLink></li>
            <li><NavLink to={"/ages"} onClick={() => setMenuOpen(false)}>Возврат</NavLink></li>
            <li><NavLink to={"/warranty"} onClick={() => setMenuOpen(false)}>Гарантии</NavLink></li>
            <li><NavLink to={"/contact"} onClick={() => setMenuOpen(false)}>Контакты</NavLink></li>
            <li><NavLink to={"/blog"} onClick={() => setMenuOpen(false)}>Блог</NavLink></li>
          </ul>
          <div className="mt-3 border-t pt-3 flex flex-col gap-2 text-sm">
            <p className="text-center font-semibold">8 (800) 890-46-56</p>
            <a
              href="tel:88008904656"
              className="text-center text-blue-600 hover:underline"
              onClick={() => setMenuOpen(false)}
            >
              Заказать звонок
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
