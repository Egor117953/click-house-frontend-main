import { useState } from "react";
import axios from "axios";

export default function SignSideBar({ openSign, onCloseSign }) {
    const [isLogin, setIsLogin] = useState(true);
    const [identifier, setIdentifier] = useState("");
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState(""); 
    const [password, setPassword] = useState("");

    const toggleForm = () => {
        setIsLogin(!isLogin);
        
        setIdentifier("");
        setEmail("");
        setUserName("");
        setPassword("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isLogin) {
                const res = await axios.post(
                    "http://localhost:4000/auth/login",
                    { identifier, password }, // отправляем identifier для логина
                    { withCredentials: true }
                );
                console.log("Успешный вход:", res.data);
                onCloseSign();
            } else {
                const res = await axios.post(
                    "http://localhost:4000/auth/register",
                    { email, userName, password }, 
                    { withCredentials: true }
                );
                console.log("Успешная регистрация:", res.data);
                onCloseSign();
            }
        } catch (error) {
            console.error("Ошибка регистрации:", error);
            alert(error.response?.data?.message || "Произошла ошибка.");
        }
    };

    return (
        <div
            className={`bg-white w-[350px] fixed top-0 right-0 h-screen shadow-md transform transition-transform duration-300 ease-in-out z-5
        ${openSign ? "translate-x-0" : "translate-x-full"}`}
        >
            <header className="flex flex-col">
                <div className="flex justify-end p-5 mr-3">
                    <img
                        onClick={onCloseSign}
                        src="./X.svg"
                        alt="Close"
                        className="cursor-pointer"
                    />
                </div>

                <div className="flex flex-col p-5 gap-2 mx-5">
                    <h2 className="text-2xl font-bold mb-4">
                        {isLogin ? "Войти в аккаунт" : "Создать аккаунт"}
                    </h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {isLogin ? (
                            <input
                                type="text"
                                placeholder="Email или Имя пользователя"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                                required
                            />
                        ) : (
                            <>
                                <input
                                    type="text"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Имя пользователя"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                                    required
                                />
                            </>
                        )}
                        <input
                            type="password"
                            placeholder="Пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-[#FF8A1E] text-white p-2 rounded hover:bg-[#ba6312] transition-colors rounded-full"
                        >
                            {isLogin ? "Войти" : "Зарегистрироваться"}
                        </button>
                    </form>
                    <div className="mt-4 text-center">
                        <button onClick={toggleForm} className="text-blue-600 hover:underline">
                            {isLogin ? "Нет аккаунта? Зарегистрируйтесь" : "Уже есть аккаунт? Войдите"}
                        </button>
                    </div>
                </div>
            </header>
        </div>
    );
}
