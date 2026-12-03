import React from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import LabeledInput from "../components/Elements/LabeledInput";
import { Link } from "react-router-dom";

function SignUpPage() {
  return (
    <AuthLayout>
      <div className="mt-12">
        <form>
          <div className="mb-6">
            <LabeledInput
              id="name"
              label="Name"
              type="text"
              placeholder="John Doe"
              backgroundColor="bg-special-mainBg"
            />
          </div>
          <div className="mb-6">
            <LabeledInput
              id="email"
              label="Email address"
              type="email"
              placeholder="hello@example.com"
              backgroundColor="bg-special-mainBg"
            />
          </div>
          <div className="mb-6">
            <LabeledInput
              id="password"
              label="Password"
              type="password"
              placeholder="************"
              backgroundColor="bg-special-mainBg"
            />
          </div>
          <button
            className="h-12 rounded-md text-sm bg-primary w-full text-white"
            type="submit"
          >
            Sign Up
          </button>
        </form>
        <div className="flex justify-center mt-6">
          <Link to="/login" className="text-primary text-sm font-bold">
            Already have an account? Sign in here
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default SignUpPage;
