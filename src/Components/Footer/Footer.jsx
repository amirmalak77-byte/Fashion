import React from "react";

export default function Footer() {
  return (
    <>
      <div className=" bg-body-tertiary p-2 text-center">
    
          <p>Copyright Â© 2025 All Rights Reserved.</p>
  {/* <div className="icons ">
 
  <i className="fa-brands fa-facebook text-primary fs-3"/>
  <i className="fa-brands fa-whatsapp text-success  ms-2 fs-3" />
  <i className="fa-brands fa-linkedin text-primary  ms-2 fs-3" />


  </div> */}
   <div className="icons mb-2 fs-3 ">
  <ul className="social-icons d-flex flex-row justify-content-center list-unstyled">
    <li>
      <a href="https://facebook.com/amer.malak69"><i className="fa-brands fa-facebook-f text-primary ms-2" /></a>
    </li>
    <li>
      <a href="https://web.whatsapp.com/"><i className="fa-brands fa-whatsapp text-success ms-2" /></a>
    </li>
    <li>
      <a href="https://www.instagram.com/amirmalak69"><i className="fa-brands fa-instagram text-danger ms-2" /></a>
    </li>
    <li>
      <a href="https://www.linkedin.com/in/amir-malak-f7f23b221/"><i className="fa-brands fa-linkedin text-primary ms-2" /></a>
    </li>
  </ul>
</div>

      </div>
    </>
  );
}
