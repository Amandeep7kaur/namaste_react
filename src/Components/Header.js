import { useState, useContext } from "react";
import { LOGO_URL } from "../../utils/Constants";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";
import UserContext from "../../utils/UserContext";
import { useSelector } from "react-redux";
import logo from "../../static/logo.png";

const Header = () => {
  const [loginButton, setloginButton] = useState("Login");
  const onlineStatus = useOnlineStatus();

  const { loggedInUser } = useContext(UserContext);
  // console.log(defaultUserData);

  // This is how we read data from the store , we subscribed to the store through slector => selector is just a hook ( useSelector), that gives access to the whole store. 
  const cartItems = useSelector((store) => store.cart.items);
  console.log(cartItems);


  return (

    <div className=" bg-[#fbf3c2] pl-2 pr-2">
      <div className="flex justify-between max-w-[1440px] ml-auto mr-auto items-center h-30">
        <img src={logo} className="w-[150px]" alt="Logo" />
        <div className="menu">
          <ul className="flex gap-6">
            {/* linking -by traditional a href vs link  */}
            {/* a href -> relaods the whole page. our whole page is getting refreshed - a new htttp request is made to the server and it returns a about page 
        but in linking only it refreshed the component which has changed, whole page is not reloaded.  
      
        */}

            <li className="text-lg text-amber-800" >online Status :{onlineStatus ? "✅" : "🔴"} </li>
            <li className="text-lg text-amber-800"><Link to="/" >Home</Link></li>
            <li className="text-lg text-amber-800"><Link to="/about">About</Link></li>
            <li className="text-lg text-amber-800"><Link to="/contact" >Contact us</Link></li>
            <li className="text-lg text-amber-800"><Link to="/groceries" >Groceries</Link></li>
            <li className="text-lg text-amber-800 font-semibold"><Link to="/cart">Cart🛒-{cartItems.length}</Link></li>
            <li className="text-lg text-amber-800" >User:{loggedInUser}</li>
            <button onClick={() => {

              loginButton === "Login" ? setloginButton("Logout") : setloginButton("Login");
            }} className="text-amber-500 text-lg bg-black px-4 py-1 rounded-sm">{loginButton}</button>

          </ul>
        </div>
      </div>
    </div>)
};
export default Header;