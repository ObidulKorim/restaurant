

const Food = ({food}) => {
    return (
        <div className="">
            <img className="w-24" src={food.img} alt="" />
            <div className="flex flex-col">
            <h3>{food.name}</h3>
            <p>Reviews({food.reviews})</p>
            <p>${food.price}</p>
            </div>

        </div>
    );
};

export default Food;