import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();
  const loginImg =
    "https://res.cloudinary.com/dcfy1v0ab/image/upload/v1773152961/login_lxvioa.png";
  const [values, setvalues] = useState({
    name: "",
    email: "",
    password: "",
  });

  //Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(values));
    toast.success("Register Successfully!");
    navigate("/login");
  };

  const handleValue = (e) => {
    const { name, value } = e.target;
    setvalues((preValue) => ({ ...preValue, [name]: value }));
  };

  return (
    <div>
      <div className=" grid lg:grid-cols-2">
        <div className=" h-screen lg:flex items-center hidden">
          <img src={loginImg} alt="" className=" h-96 2xl:h-[60%]" />
        </div>
        <div className=" h-screen flex items-center sm:p-4">
          <div className=" border- border-gray-500 shadow-md shadow-gray-400 p-5 rounded-md w-full lg:w-auto m-5">
            <h1 className=" text-xl py-2 font-semibold text-gray-800 text-center 2xl:text-3xl">
              Register Page
            </h1>
            <form
              action=""
              onSubmit={handleSubmit}
              className="space-y-5 2xl:space-y-7"
            >
              <div className=" flex flex-col 2xl:text-xl 2xl:space-y-1 ">
                <label htmlFor="" className=" text-md font-semibold">
                  Name
                </label>
                <div className=" border-[2px] border-gray-300 py-1 px-2 rounded-md w-full md:w-96 2xl:w-[600px]">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={values.name}
                    onChange={handleValue}
                    className=" w-full outline-none"
                    required
                  />
                </div>
              </div>
              <div className=" flex flex-col 2xl:text-xl 2xl:space-y-1 ">
                <label htmlFor="" className=" text-md font-semibold">
                  Email
                </label>
                <div className=" border-[2px] border-gray-300 py-1 px-2 rounded-md w-full md:w-96 2xl:w-[600px]">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={values.email}
                    onChange={handleValue}
                    className=" w-full outline-none"
                    required
                  />
                </div>
              </div>
              <div className=" flex flex-col 2xl:text-xl 2xl:space-y-1 ">
                <label htmlFor="" className=" text-md font-semibold ">
                  Password
                </label>
                <div className=" border-2 border-gray-300 py-1 px-2 rounded-md w-full md:w-96 2xl:w-[600px]">
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={values.password}
                    onChange={handleValue}
                    className=" w-full outline-none"
                    required
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className=" p-1 w-full rounded-md font-semibold text-xl bg-pink-700 text-gray-200 hover:bg-pink-600 cursor-pointer"
                >
                  Register
                </button>
              </div>
            </form>
            <div className=" flex flex-col justify-center items-center py-3">
              <p className=" font-semibold text-lg">Or</p>
              <div className=" flex gap-2 font-semibold text-gray-500">
                <p>Already have an account? </p>
                <Link
                  to={"/login"}
                  className=" underline hover:text-blue-600 hover:scale-105 transition-all duration-300"
                >
                  LogIn
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
