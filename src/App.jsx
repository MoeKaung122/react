import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import PostCreate from "./pages/PostCreate";
import PostList from "./pages/PostList";
import PostUpdate from "./pages/PostUpdate";
import PostDetail from "./pages/PostDetail";
import PostDelete from "./pages/PostDelete";
import paths from "./utils/path";
import AuthLayout from "./components/layouts/auth/AuthLayout";
import RootLayout from "./components/layouts/Layout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import PageNotFound from "./pages/error/PageNotFound";
import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectRoute";
import MyAccount from "./pages/MyAccount";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path={paths.home} element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path={paths.account} element={<MyAccount />} />
            <Route path={paths.postCreate} element={<PostCreate />} />
            <Route path={paths.postList} element={<PostList />} />
            <Route path={`${paths.postUpdate}/:id`} element={<PostUpdate />} />
            <Route path={`${paths.postDetail}/:id`} element={<PostDetail />} />
            <Route path={`${paths.postDelete}/:id`} element={<PostDelete />} />
          </Route>
        </Route>

        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={paths.login} element={<Login />} />
            <Route path={paths.register} element={<Register />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
