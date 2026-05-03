import React from "react";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <div className="hero">
      <img
        src="/Image/background.jpg"
        alt="hero-image"
        className="hero-img"
      />

      {/* Overlay Content */}
      <div className="overlay">
        <h2 className="text-white text-center mb-5">
          Select Your Identity
        </h2>

        <div className="row justify-content-center">
          
          {/* Student */}
          <div className="col-md-4 d-flex justify-content-center">
            <div className="card" style={{ width: "35rem" }}>
              <img src="/Image/card1.jpg" className="card-img-top" alt="student" />
              <div className="card-body">
                <h5 className="card-title">Student</h5>
                <p className="card-text">
                  Access your dashboard using your Student credentials.
                </p>
                <Link className="btn btn-primary" to="/studentLogin">Go</Link>
              </div>
            </div>
          </div>

          {/* Faculty */}
          <div className="col-md-4 d-flex justify-content-center">
            <div className="card" style={{ width: "35rem" }}>
              <img src="/Image/faculty.jpg" className="card-img-top" alt="faculty" />
              <div className="card-body">
                <h5 className="card-title">Faculty</h5>
                <p className="card-text">
                  Manage attendance and records Using Faculty Credentials provided to you.
                </p>
                <Link className="btn btn-success" to="/facultyLogin">Go</Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;