import { Outlet } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

const AuthPage = () => {
  return (
    <div className="grid grid-cols-2 h-screen">
      <div className="bg-gray-900 text-white flex flex-col justify-center items-center px-10 relative">
        <div className="text-center">
          {/* <img src="/logo.svg" alt="Logo" className="w-16 h-16 mx-auto mb-4" /> */}
          <h1 className="text-4xl font-bold mb-2">KVARK</h1>
          <p className="text-lg text-gray-300">
            Quiz app uchun tayyorlangan admin sayt
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-grid-pattern"></div>
        <div className="absolute bottom-6 right-6 bg-white rounded-full flex items-center justify-center shadow">
          <ThemeToggle />
        </div>
      </div>
      <div className="flex justify-center items-center bg-white dark:bg-gray-800 dark:text-white">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthPage;
