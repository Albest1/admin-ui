import React from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import LabeledInput from "../components/Elements/LabeledInput";
import { Link } from "react-router-dom";

function SignInPage() {
  return (
    <AuthLayout>
      <div className="mt-16">
        <form>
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
            Login
          </button>
        </form>
        <div className="flex justify-center mt-6">
          <Link to="/register" className="text-primary text-sm font-bold">
            Create an account
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default SignInPage;
