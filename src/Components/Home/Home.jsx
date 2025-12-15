import React from "react";
import Cover from "../../assets/coverhome.jpg";


export default function Home() {
  return (
    <>
      <div>
        <h1 className="bg-body-secondary text-black py-3 text-center">
          Fashion Compnent
        </h1>
      </div>
      <div className="container ">
        <img className="cover w-100 " src={Cover} alt="cover img" />
      </div>
    </>
  );
}
