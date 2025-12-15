import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
export default function About() {
  const [product, setProduct] = useState([]);

  async function getProducts() {
    try {
      let { data } = await axios.get(`https://fakestoreapi.com/products`);
      console.log(data);
      setProduct(data);
    } catch (error) {}
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <h1 className="text-center bg-body-secondary py-2 mt-3">
        Colthes Website
      </h1>

      <div className="row g-3">
        {product.length > 0 ? (
          product.map((obj) => {
            return (
              <div key={obj.id} className="col-lg-3 col-md-4 col-sm-5">
                <div className="card w-100 h-100 my-2 p-3 text-center rounded-3 bg-dark">
                  <img className="w-75  ms-5 " src={obj.image} alt="" />
                  <h3 className="text-white mt-3"> {obj.category} </h3>
                  <h5 className="text-white"> {obj.description.split("").slice(0,40).join("")} </h5>
                  <h6 className="text-white"> ${obj.price}</h6>
                  <div className="icon text-start ">
                    <div>
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <span class="loader"></span>
        )}
      </div>
    </>
  );
}
