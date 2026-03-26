import { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa6";

function Login() {
    const [data, setData] = useState({
        email: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const canSave = Object.values(data).every(Boolean)

    const handleOnChange = (e) => {
        const { name, value } = e.target

        setData((prev) => {
            return {
                ...prev,
                [name]: value
            }
        }
        )
    }

    const handleOnSubmit = (e) => {
        e.preventDefault()
        try {
            // API CODE GOES HERE

            navigate('/Home')
        }
        catch {

        }
    }
    return (
        <>
            <section className=" w-full container mx-auto px-2 bg-red-50">
                <div className="bg-white my-4 max-w-lg rounded p-6 mx-auto">
                    <p className='font-semibold text-4xl'>LOGIN</p>

                    <form className="grid my-6 gap-2" onSubmit={handleOnSubmit}>
                        <div className="grid text-left">
                            <label htmlFor="email">Email: </label>
                            <input
                                id="email"
                                type="email"
                                className="p-2 bg-blue-50 focus-within:outline-amber-300"
                                name="email"
                                placeholder="Enter email"
                                value={data.email}
                                onChange={handleOnChange}
                            />
                        </div>

                        <div className="grid text-left">
                            <label htmlFor="password">Password: </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter password"
                                    className="p-2 bg-blue-50 w-full focus-within:outline-amber-300"
                                    name="password"
                                    value={data.password}
                                    onChange={handleOnChange}
                                />
                                <div
                                    className="flex items-center cursor-pointer absolute translate-x-[92%] inset-0"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <FaRegEye size={25} />
                                    ) : (
                                        <FaRegEyeSlash size={25} />
                                    )}
                                </div>
                            </div>
                            <Link
                                to={"/forgot_password"}
                                className="text-gray-600 hover:text-green-700 block ml-auto my-2 transition-colors duration-300 delay-150"
                            >
                                Forgot Password ??
                            </Link>
                        </div>



                        <button
                            className={`${canSave ? "bg-green-700 hover:bg-green-600" : "bg-gray-400"
                                } tracking-wider mt-3 text-white font-semibold py-2 rounded transition-all duration-150`}
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-center">
                        Don't have an account?{" "}
                        <Link
                            to={"/register"}
                            className="font-semibold text-lg text-green-700 hover:text-green-600"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}

export default Login
