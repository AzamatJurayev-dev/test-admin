/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginUser } from "./api";
import type { LoginType } from "./types";

const LoginPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<LoginType>();

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data: any) => {
      localStorage.setItem("token", data.jwt);
      navigate("/");
    },
  });

  const onSubmit = (data: LoginType) => {
    mutation.mutate(data);
  };

  return (
    <div className="w-full max-w-md p-8">
      <h1 className="text-3xl font-semibold mb-2">Sign In</h1>
      <p className=" mb-6">Enter your email and password to sign in!</p>

      <div className="flex gap-4 mb-6">
        <button className="w-1/2 border border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
          {/* <img src="/google-icon.svg" alt="Google" className="w-5 h-5" /> */}
          Google
        </button>
        <button className="w-1/2 border border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
          FaceBook
        </button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <hr className="flex-1 border-gray-300" />
        <span className="text-gray-400 text-sm">Or</span>
        <hr className="flex-1 border-gray-300" />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block  text-sm mb-1">Email*</label>
          <input
            {...register("identifier", { required: "Email is required" })}
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg w-full px-4 py-2"
          />
        </div>
        <div>
          <label className="block  text-sm mb-1">Password*</label>
          <input
            type="password"
            {...register("password", { required: "Password is required" })}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg w-full px-4 py-2"
          />
        </div>

        {/* <div className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="w-4 h-4" />
          <span>
            By signing in, you agree to our{" "}
            <a href="#" className="text-blue-500">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-500">
              Privacy Policy
            </a>
            .
          </span>
        </div> */}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Sign In
        </button>

        <p className="text-center text-sm ">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-blue-500"
          >
            Sign Up
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
