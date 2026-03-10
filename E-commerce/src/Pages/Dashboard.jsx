import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();
    const [name , setName] = useState("");
    const isLogin = localStorage.getItem("isLogin") === "true";
    if(!isLogin){
        navigate("/login");
    }
    const userData = localStorage.getItem("userData");
    useEffect(() => {
        if (userData) {
            const { name } = JSON.parse(userData);
            setName(name);
        }
        }, []);
    
  return (
    <div>
      <Navbar />
      <div>
        <h1 className="text-4xl font-semibold text-center py-10 h-[60vh] flex justify-center items-center">Welcome to IndiaMart, {name}!</h1>
      </div>
    </div>
  );
};

export default Dashboard;

