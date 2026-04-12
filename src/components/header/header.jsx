import letter from '../../assets/images/Green B Sticker.jpg'
import HeaderMenu from '../HeaderButton/HeaderMenu';
import HeaderButtons from '../HeaderButtons/HeaderButtons';

const Header = () => {
    const navbarData = [
        { id: 1, name: "Home", path: "/" , dropdown: false},
        { id: 2, name: "Menu", path: "/menu" ,  dropdown: true },
        { id: 3, name: "Services", path: "/services" ,  dropdown: true},
        { id: 4, name: "Offer", path: "/offer" , dropdown: false}
    ];
    return (
        <div className='flex justify-between items-center p-8 mx-28'>
           
                <h3 className='flex text-2xl font-bold text-center'>
                    <img className='w-8' src={letter} alt="" />
                    ITE<img className='w-8' src={letter} alt="" />UZZ
                </h3>
               <div className='flex text-2xl font-bold gap-12 mr-96'>
                 {
                    navbarData.map(data => <HeaderMenu key={data.id} data={data}></HeaderMenu>)
                }
               </div>
            <div>
                <HeaderButtons></HeaderButtons>
            </div>
        </div>
    );
};

export default Header;