import { memo } from "react";

const InputField = ({ title, id, type, placeholder, value, onChange, errorMsg, required }) => {
    return (
        <div className="border-2 border-[#DCDDDD] relative rounded-md mb-8">
            <label
                htmlFor={id}
                className="text-[#6C25FF] text-[14px] font-medium absolute top-0 left-2 -translate-y-[60%] bg-[#F7F8F9] ps-1 pr-2"
            >
                {title}
                {required && <sup className="text-red-500 text-[16px] relative top-[1%]">*</sup>}
            </label>

            <input
                type={type}
                id={id}
                className="w-full text-[14px] font-medium outline-none placeholder-[#9D9D9E] px-4 py-2.5"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />

            {errorMsg && <p className="text-red-500 text-[12px] font-medium absolute top-full left-4">{errorMsg}</p>}
        </div>
    )
}

export default memo(InputField);