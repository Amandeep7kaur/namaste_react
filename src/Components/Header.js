import { useState } from "react";
import { LOGO_URL } from "../../utils/Constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";

const Header = () => {
const [loginButton, setloginButton] = useState("Login");
const onlineStatus = useOnlineStatus();

  return(<div className="header-container">
    <img
      src={LOGO_URL}
      className="logo"
    ></img>
    <div className="menu">
      <ul>
        {/* linking -by traditional a href vs link  */}
        {/* a href -> relaods the whole page. our whole page is getting refreshed - a new htttp request is made to the server and it returns a about page 
        but in linking only it refreshed the component which has changed, whole page is not reloaded.  
      
        */}

        <li>online Status :{onlineStatus ? "✅" : "🔴"} </li>
        <li><Link to="/" >Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact" >Contact us</Link></li>
        <li><Link to="/groceries" >Groceries</Link></li>
        <button onClick={()=>{
         
       loginButton === "Login" ? setloginButton("Logout") : setloginButton("Login");
        }} className="login-btn">{loginButton}</button>
      </ul>
    </div>
  </div>)
};
export default Header;