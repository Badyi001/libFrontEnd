import { useState, type SyntheticEvent } from "react";
import { useEffect } from "react";
type Book = {
    ID: number;
    Title: string;
    Author: string;
    Stock: number;
};
type PastBooks = {
    ID: number;
    BookID: number;
    Status: string;
}

export default function UserHome() {
    const [message, setMessage] = useState("");
    const [books, setBooks] = useState<Book[]>([]);
    const [pastBooks, setPastBooks] = useState<PastBooks[]>([]);
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        }
        else {
            fetch('/api/books', {
                method: 'GET',
                headers: {
                    'Authorization': token,
                    "Content-Type": "application/json"
                }
            })
                .then(response => {
                    if (!response.ok)
                        throw new Error("查询图书失败");
                    return response.json();
                })
                .then(data => setBooks(data))
                .catch(error => console.error('Error:', error))
        }
    }, []);
    useEffect(() => {// 查询记录
        const token = localStorage.getItem("token");
        if (token === null) { console.log("请先登录") }
        else {
            fetch('/api/borrows', {
                method: 'GET',
                headers: {
                    'Authorization': token,
                    "Content-Type": "application/json"
                }
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("查询记录失败")
                    }
                    else { return response.json() }
                })
                .then(data => setPastBooks(data))
                .catch(Error => console.error("error", Error))
        }
    }, [])

    function handleBorrow(event: SyntheticEvent<HTMLFormElement>) {/*借书动作*/
        event.preventDefault();
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            const form = new FormData(event.currentTarget);
            const borrow_book_id = Number(form.get("borrow_book_id"));
            fetch("/api/borrow", {
                method: 'POST',
                headers: { 'Authorization': token, "Content-Type": "application/json" },
                body: JSON.stringify({ "book_id": borrow_book_id })
            })
                .then(response => response.json())
                .then(data => setMessage(data.msg))
                .catch(error => console.log(error))
        }
    }


    function handleReturn(event: SyntheticEvent<HTMLFormElement>) {/*还书动作*/
        event.preventDefault();
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            const form = new FormData(event.currentTarget);
            const return_book_id = Number(form.get("return_book_id"));
            fetch("/api/return", {
                method: 'POST',
                headers: { 'Authorization': token, "Content-Type": "application/json" },
                body: JSON.stringify({ "book_id": return_book_id })
            })
                .then(response => response.json())
                .then(data => setMessage(data.msg))
                .catch(error => console.log(error))
        }
    }
    return (
        <>
            <h2 className="loginTitle">账户管理页</h2>
            <div>
                <div>书库现共有{books.length}本书</div>
                <table className="bookTable">
                    <thead>
                        <tr>
                            <th>图书编号</th>
                            <th>书名</th>
                            <th>作者</th>
                            <th>库存</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map(book => (
                            <tr key={book.ID}>
                                <td>{book.ID}</td>
                                <td>《{book.Title}》</td>
                                <td>{book.Author}</td>
                                <td>{book.Stock}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="homebox">
                <div className="borrow">
                    <form onSubmit={handleBorrow}>
                        <label htmlFor="borrow_book_id">图书编号</label>
                        <br></br>
                        <input id="borrow_book_id" name="borrow_book_id" />
                        <button type="submit">借出</button>
                        <p>{message}</p>
                    </form>
                </div>
                <div className="return">
                    <form onSubmit={handleReturn}>
                        <label htmlFor="return_book_id">图书编号</label>
                        <br></br>
                        <input id="return_book_id" name="return_book_id" />
                        <button type="submit">归还</button>
                        <p>{message}</p>
                    </form>
                </div>
                <div className="return">
                    <ul>
                        <table>
                            <thead>
                                <tr>
                                    <th>序号</th>
                                    <th>书号</th>
                                    <th>目前状态</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    pastBooks.map(books => (
                                        <tr key={books.ID}>
                                            <td>{books.ID}</td>
                                            <td>{books.BookID}</td>
                                            <td>{books.Status}</td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </ul>
                </div>
            </div>

        </>
    )
};
