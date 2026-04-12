import { IoChevronDownOutline } from "react-icons/io5";

const HeaderMenu = ({ data }) => {
    return (

        <ul>
            <li className="">
                <a  href={data.path} className="nav-link flex items-center">
                    {data.name}
                    {data.dropdown && (
                    <IoChevronDownOutline className="mt-2"></IoChevronDownOutline>
                    )}
                </a>
            </li>
        </ul>

    );
};

export default HeaderMenu;