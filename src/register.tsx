import React, { useState } from "react";
import { useNavigate } from "react-router";
export default function Register() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const username = form.get("username");
        const password = form.get("password");
        fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ "username": username, "password": password })
        })
            .then(async response => {
                const data = await response.json();
                if (response.ok) { setMessage("注册成功！"); navigate('/login'); }
                else { setMessage(data.msg) }
            })
            .catch(error => {
                console.error(error);
                setMessage("网络请求失败");
            });
    }
    return (
        <>
            <h2 className="loginTitle">读者注册</h2>
            <h3>{message}</h3>
            <div className="loginMain">

                <div className="loginCard">
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">账号</label>
                        <input id="username" name="username" required></input><br />
                        <label htmlFor="password">密码</label>
                        <input id="password" name="password" required></input><br />
                        <button type="submit">注册</button>
                    </form>
                </div>
            </div >
        </>
    )
};