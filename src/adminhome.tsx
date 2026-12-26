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
    UserID: number;
    BookID: number;
    Status: string;
}

export default function AdminHome() {
    const [checkMessage, setCheckMessage] = useState("");
    const [borrowMessage, setBorrowMessage] = useState("");
    const [returnMessage, setReturnMessage] = useState("");
    const [addBookMessage, setAddBookMessage] = useState("");
    const [DeleteBookMessage, setDeleteBookMessage] = useState("");
    const [updateBookMessage, setUpdateBookMessage] = useState("");
    const [books, setBooks] = useState<Book[]>([]);
    const [pastBooks, setPastBooks] = useState<PastBooks[]>([]);
    const [checkbook, setcheckbook] = useState<Book>();

    useEffect(() => {//查询全部图书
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
                .then(data => setBorrowMessage(data.msg))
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
                .then(data => setReturnMessage(data.msg))
                .catch(error => console.log(error))
        }
    }
    function handleCheck(event: SyntheticEvent<HTMLFormElement>) {/*查书动作*/
        event.preventDefault();
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            const form = new FormData(event.currentTarget);
            const check_book_id = Number(form.get("check_book_id"));
            fetch(`/api/books/${check_book_id}`, {
                method: 'GET',
                headers: { 'Authorization': token }
            })

                .then(response => {
                    if (!response.ok) {
                        setcheckbook(undefined);
                        setCheckMessage("未查询到该书！");
                        throw new Error;
                    }
                    else { return response.json() }
                })
                .then(data => {
                    setCheckMessage("");
                    setcheckbook(data);
                })
                .catch(error => console.log(error))
        }
    }
    function handleAddBook(event: SyntheticEvent<HTMLFormElement>) {//管理员加书动作
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const title = form.get("title");
            const author = form.get("author");
            const stock = Number(form.get("stock"));
            fetch("/api/books", {
                method: 'POST',
                headers: { 'Authorization': token, "Content-Type": "application/json" },
                body: JSON.stringify({ "title": title, "author": author, "stock": stock })
            })
                .then(response => response.json())
                .then(data => setAddBookMessage(data.msg))
                .catch(error => console.log(error))
        }
    } function handleUpdateBook(event: SyntheticEvent<HTMLFormElement>) {//管理员更改动作
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const title = String(form.get("title")).trim();
            const author = String(form.get("author")).trim();
            const stockText = String(form.get("stock") ?? "").trim();
            let stock: number | undefined;

            if (stockText === "") {
                stock = undefined;
            } else {
                stock = Number(stockText);
                if (!Number.isInteger(stock) || stock < 0) {
                    setUpdateBookMessage("库存请填写非负整数");
                    return;
                }
            }
            const updateBookID = form.get("updateBookID");
            fetch(`/api/books/${updateBookID}`, {
                method: 'PUT',
                headers: { 'Authorization': token, "Content-Type": "application/json" },
                body: JSON.stringify({
                    "title": title || undefined,
                    "author": author || undefined,
                    "stock": stock
                })
            })
                .then(response => response.json())
                .then(data => setUpdateBookMessage(data.msg))
                .catch(error => console.log(error))
        }
    }
    function handleDeleteBook(event: SyntheticEvent<HTMLFormElement>) {//管理员删书动作
        const token = localStorage.getItem("token");
        if (token === null) {
            console.log("未登录");
        } else {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const deleteBookID = form.get("deleteId");
            fetch(`/api/books/${deleteBookID}`,
                {
                    method: 'DELETE',
                    headers: { 'Authorization': token }
                })
                .then(response => response.json())
                .then(data => setDeleteBookMessage(data.msg))
                .catch(() => setDeleteBookMessage("请求失败"))
        }
    }
    return (
        <>
            <h2 className="loginTitle">账户管理页</h2>
            <div>
                <h3 className="loginTitle">书库</h3>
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
            <h3 className="loginTitle">图书查询</h3>
            <form onSubmit={handleCheck}>
                <label htmlFor="id">图书编号</label>
                <input name="check_book_id" id="id"></input>
                <button type="submit">查询</button>
                <p>{checkMessage}</p>
            </form>
            {checkbook && (
                <table>

                    <thead>
                        <tr>
                            <th>图书编号</th>
                            <th>书名</th>
                            <th>作者</th>
                            <th>库存</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>

                            <td>{checkbook.ID}</td>
                            <td>{checkbook.Title}</td>
                            <td>{checkbook.Author}</td>
                            <td>{checkbook.Stock}</td>
                        </tr>
                    </tbody>

                </table>
            )}

            <div className="homebox">
                <div className="borrow">
                    <form onSubmit={handleBorrow}>
                        <label htmlFor="borrow_book_id">图书编号</label>
                        <br></br>
                        <input id="borrow_book_id" name="borrow_book_id" />
                        <button type="submit">借出</button>
                        <p>{borrowMessage}</p>
                    </form>
                </div>
                <div className="return">
                    <form onSubmit={handleReturn}>
                        <label htmlFor="return_book_id">图书编号</label>
                        <br></br>
                        <input id="return_book_id" name="return_book_id" />
                        <button type="submit">归还</button>
                        <p>{returnMessage}</p>
                    </form>
                </div>
                <div className="return">
                    <ul>
                        <table>
                            <thead>
                                <tr>
                                    <th>序号</th>
                                    <th>书号</th>
                                    <th>借阅用户</th>
                                    <th>目前状态</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    pastBooks.map(books => (
                                        <tr key={books.ID}>
                                            <td>{books.ID}</td>
                                            <td>{books.BookID}</td>
                                            <td>{books.UserID}</td>
                                            <td>{books.Status}</td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </ul>
                </div>
            </div>
            <div className="bookActions">
                <form onSubmit={handleAddBook}>
                    <h3>新增图书</h3>
                    <div className="bookFields">
                        <label className="addBookTitle" htmlFor="addTitle">
                            书名
                            <input id="addTitle" name="title" />
                        </label>
                        <label htmlFor="addAuthor">
                            作者
                            <input id="addAuthor" name="author" />
                        </label>
                        <label htmlFor="addStock">
                            入库数量（本）
                            <input id="addStock" name="stock" />
                        </label>
                        <button type="submit">加书</button>
                    </div>
                    <p role="status">{addBookMessage}</p>
                </form>
                <form onSubmit={handleUpdateBook}>
                    <h3>修改图书</h3>
                    <div className="bookFields">
                        <label htmlFor="updateBookID">
                            图书编号
                            <input id="updateBookID" name="updateBookID" required />
                        </label>
                        <label htmlFor="title">
                            书名
                            <input id="title" name="title" />
                        </label>
                        <label htmlFor="author">
                            作者
                            <input id="author" name="author" />
                        </label>
                        <label htmlFor="stock">
                            库存（本）
                            <input id="stock" name="stock" />
                        </label>
                        <button type="submit">更改</button>
                    </div>
                    <p role="status">{updateBookMessage}</p>
                </form>
                <form onSubmit={handleDeleteBook}>
                    <h3>删除图书</h3>
                    <div className="bookFields deleteBookFields">
                        <label htmlFor="deleteId">
                            图书编号
                            <input id="deleteId" name="deleteId" required />
                        </label>
                        <button type="submit">删除</button>
                    </div>
                    <p role="status">{DeleteBookMessage}</p>
                </form>
            </div>
        </>
    )
}
