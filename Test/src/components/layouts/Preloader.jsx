import React from "react";
import preloader from "./../../assets/images/preloader.gif";

const Preloader = () => {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <img src={preloader} alt="loading page" />
    </div>
  );
};

export default Preloader;
