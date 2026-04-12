import { CiSearch } from "react-icons/ci";
import { LuPhoneCall } from "react-icons/lu";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const HeaderButtons = () => {
    return (
        <div className="flex items-center  gap-12">
            <CiSearch className="text-2xl"></CiSearch>
            <p className="flex relative w-fit">
                <HiOutlineShoppingBag className="text-2xl">
                </HiOutlineShoppingBag>
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
            </p>
            <div className="flex bg-green-500 text-white text-xl items-center gap-2 rounded-4xl p-3 px-6">
                <LuPhoneCall></LuPhoneCall>
                <p>Contact</p>
            </div>
        </div>
    );
};

export default HeaderButtons;