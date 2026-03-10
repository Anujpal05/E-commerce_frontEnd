import React, { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../Components/Navbar";

const Cart = () => {
  const [cartProducts, setCartProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const cartImg =
    "https://res.cloudinary.com/dcfy1v0ab/image/upload/v1773159348/emptyCart_lbjrhf.png";

  const isLogin = localStorage.getItem("isLogin") === "true";
  const navigate = useNavigate();
  if (!isLogin) {
    navigate("/login");
  }

  useEffect(() => {
    const fetch = () => {
      const cartData = JSON.parse(localStorage.getItem("cart"));
      if (cartData) {
        setCartProducts(cartData);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    const updateTotal = () => {
      if (cartProducts.length === 0) {
        setTotal(0);
      } else {
        const totalPrice = cartProducts.reduce(
          (sum, item) => sum + item.price,
          0,
        );
        setTotal(totalPrice);
      }
    };

    updateTotal();
  }, [cartProducts]);

  const removeCartBook = (product_id) => {
    let cartData = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cartData.filter((item) => item.id !== product_id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartProducts(updatedCart);
    toast.success("Product removed from cart!");
  };

  return (
    <div className="  min-h-screen h-auto ">
      <Navbar />
      {cartProducts && cartProducts.length == 0 && (
        <>
          <div className="h-screen flex flex-col justify-center items-center">
            <p className=" text-5xl  font-semibold p-3">Empty Cart</p>
            <img src={cartImg} alt="cart Image" className=" h-48" />
          </div>
        </>
      )}

      {cartProducts && cartProducts.length > 0 && (
        <div className="  p-5">
          <h1 className=" text-2xl lg:text-4xl text-center font-semibold ">Your Cart</h1>
          {cartProducts.map((items, i) => (
            <div
              key={i}
              className=" shadow-sm  bg-gray-50 shadow-gray-500 bg-gray-    w-full  mt-5 flex items-center px-5 py-2"
            >
              <div className="md:flex justify-between items-center w-full grid grid-cols-3 gap-3 md:gap-8   ">
                <div className=" order-1 md:order-none ">
                  <img
                    src={items.images}
                    alt="book"
                    className=" h-20 min-w-14 "
                  />
                </div>
                <div className="col-span-3 order-2 md:order-none ">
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
                  onClick={() => removeCartBook(items.id)}
                >
                  <AiFillDelete />
                </button>
              </div>
              <button
                className="w-10 cursor-pointer mx-8 hidden bg-red-100 hover:bg-red-200 text-red-600 h-10 text-2xl md:flex justify-center items-center rounded"
                onClick={() => removeCartBook(items.id)}
              >
                <AiFillDelete />
              </button>
            </div>
          ))}
          <div className=" w-full flex justify-end">
            <div className="  h-36 m-5 w-52 p-2 rounded-md space-y-3 bg-gray-100 shadow-sm shadow-gray-800">
              <h1 className=" text-3xl font-semibold  text-center">
                Total Amount
              </h1>
              <div className=" flex justify-between w-full  font-semibold px-3">
                <p className="">{cartProducts.length} products</p>
                <p>&#8377; {total}</p>
              </div>
              <button className=" bg-blue-400 p-2  font-semibold text-md w-full rounded-md hover:bg-blue-500 outline-none transition-all duration-300">
                Place your order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
