import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";


function StudentSignupPage(){
        const navigate = useNavigate(); 
        const [captchaValue, setCaptchaValue] = useState(null);
        const [formData, setFormData] = useState({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        });
        
        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name] : e.target.value
            });
        };

        const handleSubmit = async(e) => {
            e.preventDefault();

            if (
                formData.password.trim() !== formData.confirmPassword.trim()
                ) {
                alert("Password Not Matched, Try Again!");
                return;
            }           
            if (!captchaValue) {
                alert("Please verify captcha!");
                return;
            }
            try{
                const res = await fetch("http://localhost:8080/signup", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        password: formData.password,
                        captcha: captchaValue
                    }),
                });
                const data = await res.text();
                alert(data);
            }
            catch(err){
                console.log(err);
                alert("Something Went Wrong");
            }
        };

    return(

        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                backgroundImage: "url('/Image/5.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <button 
                className="btn btn-light position-absolute top-0 start-0 m-3"
                onClick={() => navigate("/")}
                >
                ← Back
            </button>

            <div className="p-4 rounded shadow-lg login-card">
                <h2 className="text-center mb-4" style={{color: "white"}}>Student Sign Up</h2>

                <form onSubmit={handleSubmit} style={{width: "350px"}}>

                    <div className="mb-3">
                        <label style={{color: "white"}}>Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control input-hover"
                            placeholder="Enter Your Name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label style={{color: "white"}}>Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control input-hover"
                            placeholder="Enter Your Email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label style={{color: "white"}}>Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control input-hover"
                            placeholder="create your password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label style={{color: "white"}}>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-control input-hover"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="text-center my-3 captcha-wrapper mt-4">
                        <ReCAPTCHA
                            sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                            onChange={(value) => setCaptchaValue(value)}
                        />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-success px-4" style={{color: "white"}}>SignUp</button>
                    </div>

                    <p className="text-center mt-3" style={{color: "white"}}>
                        Already have an Account?{"  "}
                        <Link to="/studentLogin" style={{textDecoration: "none"}}>Login</Link>
                    </p>

                </form>

            </div>

        </div>
        
    )
};

export default StudentSignupPage;