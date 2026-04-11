import { useCallback, useState } from "react";
import { useNavigate } from "react-router";
import InputField from './InputField';


const Login = () => {
    const [loginForm, SetLoginForm] = useState({ email: "", password: "" });

    const handleSetLoginForm = useCallback((e) => {
        const { id, value } = e.target;
        SetLoginForm(prevState => ({ ...prevState, [id]: value }));
    }, []);

    const navigate = useNavigate();

    return (
        <div className="px-4 py-8">
            <h1 className="heading max-w-50"> Signin to your Popx account</h1>
            <p className="para"> Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    const { email, password } = loginForm;
                    if (!(email && password)) return;
                    navigate("/profile");
                }}
            >
                <InputField
                    id="email"
                    title="Email Address"
                    type="email"
                    placeholder="Enter email address"
                    value={loginForm.email}
                    onChange={handleSetLoginForm}
                />

                <InputField
                    id="password"
                    title="Password"
                    type="password"
                    placeholder="Enter password"
                    value={loginForm.password}
                    onChange={handleSetLoginForm}
                />

                <button
                    type="submit"
                    className={`btn text-white -mt-2 w-full
                         ${loginForm.email && loginForm.password
                            ? "bg-[#6C25FF] hover:bg-[#4c19b5] cursor-pointer"
                            : "bg-[#CBCBCB] cursor-not-allowed"}`}
                >Login
                </button>

            </form>
        </div>
    )
}

export default Login;