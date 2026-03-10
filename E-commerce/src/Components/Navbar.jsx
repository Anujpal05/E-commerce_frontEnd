import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineLightMode } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { IoIosHeart } from "react-icons/io";
import toast from "react-hot-toast";
import { IoIosLogOut } from "react-icons/io";

function Navbar() {

  const handleLogOut = () => {
    localStorage.removeItem("isLogin");
    toast.success("LogOut Successfully!");
  };

  return (
    <div className=" flex justify-between items-center p-2 lg:px-10 bg-zinc-800 py-2 lg:py-4 text-white font-semibold">
      <Link to={"/"}>
        <button className="outline-none cursor-pointer">IndiaMart</button>
      </Link>
      <div className=" lg:flex gap-10 gap-5 hidden">
        <Link to={"/"} className=" cursor-pointer">
          Home
        </Link>
        <Link to={"/products"} className=" cursor-pointer">
          Products
        </Link>
        <Link to={"/cart"} className=" cursor-pointer">
          Cart
        </Link>
        <Link to={"/wishList"} className=" cursor-pointer">
          WishList
        </Link>
      </div>
      <div>
        <Link to={"/"} className=" cursor-pointer px-10" onClick={handleLogOut}>
          Logout
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
