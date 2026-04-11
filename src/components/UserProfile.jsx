import UserImg from "../assets/user.png";
import CameraImg from "../assets/camera.png";

const UserProfile = () => {
    return (
        <>
            <h2 className="text-[20px] font-medium px-4 py-6 bg-white shadow">
                Account Settings
            </h2>
            <div className="px-4 py-6 border-b border-dashed border-[#DADBDB]">
                <div className="flex gap-4">
                    <div className="max-w-18.75 relative">
                        <img
                            src={UserImg}
                            className="w-full"
                            alt="user-img"
                        />
                        <img
                            src={CameraImg}
                            className="max-w-5.5 absolute top-[67%] -right-1"
                            alt="profile-camera"
                        />
                    </div>
                    <div>
                        <h3 className="font-medium">Marry Doe</h3>
                        <p>marry@gmail.com</p>
                    </div>
                </div>
                <p className="mt-6">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel esse, aliquid iure ea possimus blanditiis tempore. Quasi excepturi incidunt deserunt.
                </p>
            </div>
        </>
    )
}

export default UserProfile;