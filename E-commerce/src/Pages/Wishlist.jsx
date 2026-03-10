import React, { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import {  useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../Components/Navbar";

const WishList = () => {
  const [wishListProducts, setWishListProducts] = useState([]);
  const wishListImg =
    "https://res.cloudinary.com/dcfy1v0ab/image/upload/v1773159348/emptyCart_lbjrhf.png";

  const isLogin = localStorage.getItem("isLogin") === "true";
  const navigate = useNavigate();
  if (!isLogin) {
    navigate("/login");
  }

  useEffect(() => {
    const fetch =  () => {
      const wishListData  = JSON.parse(localStorage.getItem("wishList"));
      if (wishListData) {
        setWishListProducts(wishListData);
      }
    };
    fetch();
  }, []);

  const removeWishListProduct = (product_id) => {
    let wishListData = JSON.parse(localStorage.getItem("wishList")) || [];
    const updatedWishList = wishListData.filter((item) => item.id !== product_id);
    localStorage.setItem("wishList", JSON.stringify(updatedWishList));
    setWishListProducts(updatedWishList);
    toast.success("Product removed from wishlist!");
  };


  return (
    <div className="  min-h-screen h-auto ">
      <Navbar/>
      {wishListProducts && wishListProducts.length == 0 && (
        <>
          <div className="h-screen flex flex-col justify-center items-center">
            <p className=" text-5xl  font-semibold p-3">Empty WishList</p>
            <img src={wishListImg} alt="cart Image" className=" h-48" />
          </div>
        </>
      )}

      {wishListProducts && wishListProducts.length > 0 && (
        <div className="  p-5">
          <h1 className=" text-2xl lg:text-4xl  text-center font-semibold">Your WishList</h1>
          {wishListProducts.map((items, i) => (
            <div
              key={i}
              className=" shadow-sm  bg-gray-50 shadow-gray-500 bg-gray-    w-full  mt-5 flex items-center px-5 py-2"
            >
              <div className="md:flex justify-between items-center w-full grid grid-cols-3 gap-3 md:gap-8   ">
                <div
                  className=" order-1 md:order-none "
                >
                  <img
                    src={items.images}
                    alt="book"
                    className=" h-20 min-w-14 "
                  />
                </div>
                <div
                  className="col-span-3 order-2 md:order-none "
                >
                  <div className=" space-y-1  ">
                    <p className=" text-xl  font-semibold">{items.title}</p>
                    <p className=" text-md  font-semibold">
                      {items.description.slice(0, 100)}...
                    </p>
                  </div>
                </div>
                <div className=" text-2xl  font-semibold order-1 md:order-none ">
                  &#8377;{items.price}
                </div>
                <button
                  className="w-10 cursor-pointer mx-8 bg-red-100 md:hidden hover:bg-red-200 order-1 md:order-none text-red-600 h-10 text-2xl flex justify-center items-center rounded"
                  onClick={() => removeWishListProduct(items.id)}
                >
                  <AiFillDelete />
                </button>
              </div>
              <button
                className="w-10 cursor-pointer mx-8 hidden bg-red-100 hover:bg-red-200 text-red-600 h-10 text-2xl md:flex justify-center items-center rounded"
                onClick={() => removeWishListProduct(items.id)}
              >
                <AiFillDelete />
              </button>
            </div>
          ))}
          
        </div>
      )}
    </div>
  );
};

export default WishList;
