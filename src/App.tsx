import { Routes, Route, Link } from "react-router";
import Login from "./login.tsx";
import Register from "./register.tsx";
import AdminHome from "./adminhome.tsx";
import UserHome from "./userhome.tsx";
import FirstPage from "./firstpage.tsx";
export default function APP() {
    return (
        <>
            <h1 className="title">Library Management</h1>
            <Link to="/">首页</Link>
            <Link to="/login">登录页</Link>
            <Link to="/register">注册页</Link>
            <Link to="/adminhome">管理页</Link>
            <Link to="/userhome">用户页</Link>

            <Routes>
                <Route path="/" element={<FirstPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/adminhome" element={<AdminHome />} />
                <Route path="/userhome" element={<UserHome />} />
            </Routes >

        </>

    )
}
