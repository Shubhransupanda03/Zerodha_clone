import React from "react";

function Signup() {
  const handleSignup = (e) => {
    e.preventDefault();
    alert("Sign up feature coming soon!");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4">Open Your Account</h1>
          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="pan" className="form-label">
                PAN
              </label>
              <input
                type="text"
                className="form-control"
                id="pan"
                placeholder="Enter your PAN"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Sign Up
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-muted">
              Not Zerodha Broking Ltd. This is a learning project.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
