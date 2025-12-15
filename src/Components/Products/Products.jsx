
import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";



export default function Products() {
    const [myProduct, setMyProduct] = useState([])
    
async function getProduct() {
    try {
        let {data} = await axios.get(` https://api.escuelajs.co/api/v1/products`)
        console.log(data);
  setMyProduct(data);
        
    } catch (error) {
        console.log(error);
        
    }
}
useEffect(() => {
  getProduct();
}, []);

return <>
    <h1 className="text-center bg-body-secondary py-2 mt-3">
        Products 
      </h1>
        <div className="row">
        {myProduct.length > 0 ? (
          myProduct.map((obj) => {
            return (
              <div key={obj.id} className="col-lg-3 col-md-4 col-sm-5">
                <div className="card my-2 p-3 text-center shadow rounded-3 bg-dark">
                  <img className="w-100" src={obj.images[0]} alt="" />
                  <h5 className="text-white mt-4"> {obj.title.split("").slice(0,40).join("")} </h5>
                  <h6 className="text-white"> ${obj.price}</h6>

                </div>
              </div>
            );
          })
        ) : (
          <span class="loader"></span>
        )}
      </div>



</>

}
