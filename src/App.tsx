import { Route, Routes } from "react-router";
import Layout from "./Layout";
import Questions from "./pages/Questions";
import Cagetory from "./pages/Category";
import UsersPage from "./pages/Users";
import AuthPage from "./Auth";
import RegisterPage from "./Auth/RegisterPage";
import LoginPage from "./Auth/LoginPage";
import CreateTestPage from "./pages/CreateTest";
import TestsPage from "./pages/Tests";
import LeaderBoard from "./pages/LeaderBoard";
import TestDetail from "./pages/TestDetails";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" index element={<LeaderBoard />} />
          <Route path="/questions/category" element={<Cagetory />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/tests" element={<TestsPage />} />
          <Route path="/tests/create" element={<CreateTestPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/tests/:id" element={<TestDetail />} />
        </Route>
        <Route element={<AuthPage />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}
        </Route>
      </Routes>
    </>
  );
};

export default App;
