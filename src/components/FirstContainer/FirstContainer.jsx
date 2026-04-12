import Food from "../Food/Food";
import sampleGirl from '../../assets/images/sampleGirl.png'
import { FaRegCirclePlay } from "react-icons/fa6";
const FirstContainer = () => {
    const foods = [
        {
            id: 1,
            name: "Spicy Noodles",
            price: 8.99,
            reviews: 124,
            img: "https://i.ibb.co.com/Tqnj8jrV/spicyy-noodles.jpg"
        },
        {
            id: 2,
            name: "Creamy Alfredo Pasta",
            price: 12.50,
            reviews: 89,
            img: "https://i.ibb.co.com/yFBYGhdv/vegetarian-salad.jpg"
        }
    ];
    return (
        <div className="flex justify-between">
            <div>
                <h2 className="text-6xl font-extrabold">Dive into Delights
                    <br />
                    of Delectable Food
                </h2>
                <p className="text-3xl font-extralight">Where each plate weaves a story of culinary
                    <br />
                    mastery and passionate craftmanship
                </p>
                <div className="flex items-center gap-6">
                    <button className="bg-green-400 rounded-4xl p-2 px-4 text-white text-3xl ">Order Now</button>
                    <p className="flex items-center gap-2 text-3xl font-bold">Watch Video
                        <span><FaRegCirclePlay></FaRegCirclePlay></span>
                    </p>

                </div>
            </div>
            <div>
                <img className="w-180" src={sampleGirl} alt="" />
                <div className="flex justify-between bg-gray-200 absolute">
                    {
                        foods.map(food => <Food key={food.id} food={food}></Food>)
                    }
                </div>
            </div>
        </div>
    );
};

export default FirstContainer;