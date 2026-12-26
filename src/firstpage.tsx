import { Link } from "react-router"
export default function FirstPage() {
    return (
        <>
            <h2 className="shouyeTitle">图书管理系统</h2>
            <div className="line">
                <Link to='/login' className="FirstPageButton">登录</Link>
                <Link to='register' className="FirstPageButton">注册</Link>
            </div>
        </>
    )
}