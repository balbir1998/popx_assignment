import { useCallback, useState } from "react";
import { useNavigate } from "react-router";
import InputField from "./InputField";

const Signup = () => {
    const [signUpForm, SetSignUpForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        company: ""
    });
    const [errors, SetErrors] = useState({});
    const navigate = useNavigate();

    const validateConfig = {
        name: [
            { required: true, message: "Please enter your name!" }
        ],
        phone: [
            { required: true, message: "Please enter your phone number!" },
            { length: 10, message: "Phone number length should be 10" }
        ],
        email: [
            { required: true, message: "Please enter your email!" },
            {
                pattern: /^\w+(-|\.)?\w+@[a-zA-Z]+\.[a-zA-Z]{2,}$/,
                message: "Please enter a valid email!"
            }
        ],
        password: [
            { required: true, message: "Please enter your password!" },
            { minLenth: 6, message: "Password minimum length should be 6!" }
        ],
    }

    const handleSetLoginForm = useCallback((e) => {
        const { id, value } = e.target;

        if (id === "phone" && !/^\d{0,10}$/.test(value)) {
            e.preventDefault();
            return;
        };

        SetErrors(prevState => {
            const errorsData = { ...prevState };
            delete errorsData[id];
            return errorsData;
        });

        SetSignUpForm(prevState => ({ ...prevState, [id]: value }));
    }, []);

    function handleSubmit(e) {
        e.preventDefault();
        const validateResult = validation(signUpForm)

        if (Object.keys(validateResult).length) return;

        navigate("/profile");

        SetSignUpForm({
            name: "",
            phone: "",
            email: "",
            password: "",
            company: ""
        });
    }

    function validation(formData) {
        const errorsData = {};
        Object.entries(formData).forEach(([key, value]) => {
            validateConfig[key] && Object.values(validateConfig[key]).some(rule => {
                if (rule.required && !value) {
                    errorsData[key] = rule.message;
                    return true;
                }
                if (rule.length && value.length !== rule.length) {
                    errorsData[key] = rule.message;
                    return true
                }
                if (rule.pattern && !rule.pattern.test(value)) {
                    errorsData[key] = rule.message;
                    return true;
                }
                if (rule.minLenth && value.length < rule.minLenth) {
                    errorsData[key] = rule.message;
                    return true;
                }
            });
        })

        SetErrors(errorsData);
        return errorsData;
    }

    return (
        <div className="px-4 py-8 h-full flex flex-col">
            <h1 className="heading max-w-43.75">Create your PopX Account</h1>

            <form
                noValidate
                className="mt-6 basis-full flex flex-col"
                onSubmit={handleSubmit}
            >
                <InputField
                    id="name"
                    title="Full Name"
                    type="text"
                    placeholder="Enter your full name"
                    value={signUpForm.name}
                    onChange={handleSetLoginForm}
                    errorMsg={errors.name}
                    required={true}
                />

                <InputField
                    id="phone"
                    title="Phone Number"
                    type="text"
                    placeholder="Enter phone number"
                    value={signUpForm.phone}
                    onChange={handleSetLoginForm}
                    errorMsg={errors.phone}
                    required={true}
                />

                <InputField
                    id="email"
                    title="Email Address"
                    type="email"
                    placeholder="Enter email address"
                    value={signUpForm.email}
                    onChange={handleSetLoginForm}
                    errorMsg={errors.email}
                    required={true}
                />


                <InputField
                    id="password"
                    title="Password"
                    type="password"
                    placeholder="Enter the password"
                    value={signUpForm.password}
                    onChange={handleSetLoginForm}
                    errorMsg={errors.password}
                    required={true}
                />


                <InputField
                    id="company"
                    title="Comapny Name"
                    type="text"
                    placeholder="Enter company name"
                    value={signUpForm.company}
                    onChange={handleSetLoginForm}
                />

                <button
                    type="submit"
                    className="btn mt-auto text-white block bg-[#6C25FF] hover:bg-[#4c19b5] cursor-pointer"
                >Register
                </button>

            </form>
        </div>
    )
}

export default Signup;