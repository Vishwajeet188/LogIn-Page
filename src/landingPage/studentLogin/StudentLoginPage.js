import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";


function StudentLoginPage(){
    const [captchaValue, setCaptchaValue] = useState(null);
    const [formData, setformData] = useState({
        email: "",
        password:""
    });

    const handleChange = (e) => {
        setformData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = async(e) => {
        e.preventDefault();
        // console.log(formData);
        if (!captchaValue) {
            alert("Please verify captcha!");
            return;
        }
        try{
            const res = await fetch("http://localhost:8080/login",{
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email.trim(),
                    password: formData.password.trim(),
                    captcha: captchaValue
                }),
            });
            const data = await res.json();
            localStorage.setItem("token", data.token);
            alert(data.message);
            // alert(data);
        }
        catch(err){
            console.error(err);
            alert("Something Went Wrong!");
        }
    };

    return(
      <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                backgroundImage: "url('/Image/4.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >

        <div className="p-4 rounded shadow-lg login-card">
            
            <h2 className="text-center mb-4" style={{color:"white"}}>Student Login</h2>

            <form onSubmit={handlesubmit} className="mx-auto" style={{ width: "350px" }}>

            <div className="mb-3">
                <label style={{color:"white"}}>Email</label>
                <input
                type="email"
                name="email"
                className="form-control "
                placeholder="Enter Your Registered Email"
                value={formData.email}
                onChange={handleChange}
                />
            </div>

            <div className="mb-3">
                <label style={{color:"white"}}>Password</label>
                <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter Your Password"
                value={formData.password}
                onChange={handleChange}
                />
            </div>

            <div className="text-end mt-1">
                <a href="/forgot-password" className="small text-decoration-none">
                Forgot Password?
                </a>
            </div>

            <div className="text-center my-3 captcha-wrapper mt-4">
                        <ReCAPTCHA
                            sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                            onChange={(value) => setCaptchaValue(value)}
                        />
            </div>

            <div className="text-center mt-2">
                <button type="submit" className="btn btn-primary px-5 ">
                Login
                </button>
            </div>

            <p className="text-center mt-3" style={{color:"white"}}>
                Don't have an account?  <Link to="/studentSignup" style={{textDecoration:"none"}}>Signup</Link>
            </p>

            </form>
        </div>
       </div>
    )
};

export default StudentLoginPage;