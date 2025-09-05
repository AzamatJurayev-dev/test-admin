import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegiterType } from "./types";
import { RegisterUser } from "./api";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm<RegiterType>({
    resolver: zodResolver(registerSchema),
  });

  const mutation = useMutation({
    mutationFn: RegisterUser,
    onSuccess: () => {
      reset();
    },
  });

  const onSubmit = (data: RegiterType) => {
    mutation.mutate(data);
  };

  return (
    <div className="w-full max-w-lg bg-white dark:bg-gray-800 dark:text-white p-8 rounded-xl">
      <h1 className="text-3xl font-semibold text-gray-800 dark:text-white mb-2">
        Sign Up
      </h1>
      <p className="mb-6">Enter your email and password to sign up!</p>

      <div className="flex gap-4 mb-6">
        <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2  hover:bg-gray-50 transition">
          Sign up with Google
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2  hover:bg-gray-50 transition">
          Sign up with X
        </button>
      </div>

      <div className="flex items-center mb-6">
        <hr className="flex-grow border-gray-300" />
        <span className="mx-2 text-gray-400">Or</span>
        <hr className="flex-grow border-gray-300" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block  font-medium mb-1">
              First Name<span className="text-red-500">*</span>
            </label>
            <input
              {...register("firstName")}
              type="text"
              placeholder="Enter your first name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block  font-medium mb-1">
              Last Name<span className="text-red-500">*</span>
            </label>
            <input
              {...register("lastName")}
              type="text"
              placeholder="Enter your last name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block  font-medium mb-1">
            Email<span className="text-red-500">*</span>
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block  font-medium mb-1">
            Password<span className="text-red-500">*</span>
          </label>
          <input
            {...register("password1")}
            type="password"
            placeholder="Enter your password"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block  font-medium mb-1">
            Confirm Password<span className="text-red-500">*</span>
          </label>
          <input
            {...register("password2")}
            type="password"
            placeholder="Re-enter your password"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        {/* 
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="w-4 h-4 border-gray-300 rounded"
            required
          />
          <span className="text-gray-600 text-sm">
            By creating an account you agree to the{" "}
            <a href="#" className="text-blue-500 font-semibold">
              Terms and Conditions
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-500 font-semibold">
              Privacy Policy
            </a>
          </span>
        </div> */}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center text-gray-500 text-sm mt-6">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="text-blue-600 font-semibold hover:underline"
        >
          Sign In
        </button>
      </p>
    </div>
  );
};

export default RegisterPage;
