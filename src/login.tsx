import React, { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const username = form.get("username");
        const password = form.get("password");
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ "username": username, "password": password })
        })
            .then(async response => {
                const data = await response.json();
                if (response.ok) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("role", data.role);
                    if (localStorage.getItem('role') === "admin") { navigate('/adminhome') }
                    else { navigate('/userhome') }
                }
                else { setMessage(data.msg); }
            })
            .catch(error => {
                console.error(error);
                setMessage("网络请求失败");
            });
    }
    return (
        <>
            <h2 className="loginTitle">读者登录</h2>
            <h3 style={{ textAlign: "center" }}>{message}</h3>
            <div className="loginMain">
                <div className="loginCard">
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">账号</label>
                        <input id="username" name="username" required></input><br />
                        <label htmlFor="password">密码</label>
                        <input id="password" name="password" required></input><br />
                        <button type="submit">登录</button>
                    </form>
                </div>
            </div >
        </>
    )
};
