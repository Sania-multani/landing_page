import React from "react";
import canImg from "../assets/images/img.png"; 

const Banner = () => {
  return (
    <section className="energy-banner">
      <div className="container-fluid">
        <div className="row align-items-center min-vh-100">

          {/* LEFT CONTENT */}
          <div className="col-lg-4 banner-left px-5">
            <h1 className="banner-title">
              ENERGY <br /> DRINK
            </h1>

            <p className="banner-text">
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry’s
              standard dummy text ever since the 1500s.
            </p>

            <button className="btn banner-btn">
              READ MORE
            </button>
          </div>

          {/* CENTER CAN IMAGE */}
          <div className="col-lg-5 position-relative text-center">
            <img
              src={canImg}
              alt="Energy Drink"
              className="energy-can"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-3 banner-right px-4">
            <div className="drink-item">
              <h5>DRINK NAME</h5>
              <p>Lorem Ipsum is simply dummy text of printing industry.</p>
            </div>

            <div className="drink-item">
              <h5>DRINK NAME</h5>
              <p>Lorem Ipsum is simply dummy text of printing industry.</p>
            </div>

            <div className="drink-item">
              <h5>DRINK NAME</h5>
              <p>Lorem Ipsum is simply dummy text of printing industry.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;
