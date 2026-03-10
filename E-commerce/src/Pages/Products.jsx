import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Hourglass } from "react-loader-spinner";
import toast from "react-hot-toast";
import ProductCard from "../Components/ProductCard";
import Navbar from "../Components/Navbar";

const AllProduct = () => {
  const [products, setproducts] = useState("");
  const isLogin = localStorage.getItem("isLogin") === "true";
  const navigate = useNavigate();
  if (!isLogin) {
    navigate("/login");
  }

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("https://api.escuelajs.co/api/v1/products");
        setproducts(res.data);
      } catch (error) {
        toast.error("Something went wrong!");
      }
    };
    fetch();
  }, []);

  return (
    <div>
      <div className=" min-h-screen">
        <Navbar />
        <div>
          {products && (
            <div className=" px-10">
              <h1 className="text-2xl lg:text-4xl font-semibold text-gray-700 py-3 text-center py-8">
                All Products Collection
              </h1>
              <div className=" grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10  ">
                {products.map((item, i) => (
                  <div key={i} className="bg-gray-200 p-3 rounded-md mb-5">
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {!products && (
            <div className=" py-20 flex justify-center items-center min-w-screen">
              <Hourglass
                visible={true}
                height="120"
                width="120"
                ariaLabel="hourglass-loading"
                wrapperStyle={{}}
                wrapperClass=""
                colors={["#306cce", "#72a1ed"]}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllProduct;
