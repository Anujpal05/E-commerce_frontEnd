import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ProductCard = (props) => {
  const [product, setproduct] = useState();

  useEffect(() => {
    const fetch = async () => {
      setproduct(props.product);
    };
    fetch();
  }, []);

  const addToWishList = async () => {
    let wishList = JSON.parse(localStorage.getItem("wishList")) || [];
    const exists = wishList.find((item) => item.id === product.id);
    if (exists) {
      toast.error("Product already in wishlist!");
      return;
    }
    wishList.push(product);
    localStorage.setItem("wishList", JSON.stringify(wishList));
    toast.success("Product added to wishlist!");
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      toast.error("Product already in cart!");
      return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    toast.success("Product added to cart!");
  };

  return (
    <>
      {product && (
        <div className="bg-gray-200 p-3 rounded-md mb-2">
          <div className=" ">
            <div className=" group bg-gray-200 p-1 ">
              <div>
                <div className=" flex justify-end pb-2">
                  <div className=" px-2 py-1 font-semibold bg-pink-700 text-white rounded-full w-fit text-center">
                    {product.category.name}
                  </div>
                </div>
                <div className=" flex justify-center items-center overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt=""
                    className=" h-64 group-hover:scale-105 transition-all duration-300 "
                  />
                </div>
              </div>
            </div>
          </div>
          <div className=" py-3 space-y-2">
            <h1 className=" text-xl font-semibold text-gray-800">
              {product.title}
            </h1>
            <h2 className=" text-sm font-semibold text-gray-800">
              {product.description.slice(0, 100) + "..."}
            </h2>
            <p className=" text-md font-semibold text-gray-600">
              Price: &#8377; {product.price}
            </p>
            <div
              className=" bg-pink-700 py-1 text-center text-xl font-semibold  rounded-full hover:scale-105 transition-all duration-300 "
              onClick={() => addToCart(product)}
            >
              <div
                className="w-full outline-none cursor-pointer "
              >
                Add to Cart
              </div>
            </div>
            <div
              className=" bg-pink-700 py-1 text-center text-xl font-semibold rounded-full hover:scale-105 transition-all duration-300 "
              onClick={() => addToWishList(product)}
            >
              <div
                className="w-full outline-none cursor-pointer "
              >
                Add to WishList
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
