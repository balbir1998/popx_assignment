import { Link } from "react-router";

const Home = () => {
    return (
        <div className="h-full flex flex-col justify-end px-4 py-8">
            <h1 className="heading"> Welcome to PopX</h1>
            <p className="para">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

            <div className="flex flex-col gap-3">
                <Link
                    to="/signup"
                    className="btn bg-[#6C25FF] hover:bg-[#4c19b5] text-white"
                >Create Account
                </Link>

                <Link
                    to="/login"
                    className="btn bg-[#CEBAFB] hover:bg-[#c2aeed] text-[#1D2226]"
                >Already Registered? Login
                </Link>
            </div>
        </div>
    )
}

export default Home;