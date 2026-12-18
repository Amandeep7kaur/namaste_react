import React, { useState } from "react";
import UserClass from "./UserClass";
import UserContext from "../../utils/UserContext";


// class based component about as a parent comp
class About extends React.Component {
    constructor(props) {
        super(props);
        // console.log("parent's constructor called ")

    }

    componentDidMount() {
        // console.log("parent's component did mount called");

    }

render() {
    // console.log("parent's render called ")


    return (
        <div className="About-container">
            {/* <h1>name : {name}</h1>
        <h2>location: {location}</h2>
        <p>we provide services for online ordering food in all parts of india .</p> */}
            <UserClass name="first" location=" mohali" />
            <div>logged In user :
                <UserContext.Consumer>
                    {({ loggedInUser }) => <h1>{loggedInUser}</h1>}
                </UserContext.Consumer>
            </div>
        </div>
    )
}
}


// functional comp about

// const About =()=>{
// return (
//     <div className="About-container">
//         <h1>About page</h1>
//         <p>we provide services for online ordering food in all parts of india .</p>
//         <UserClass name = "amandeep" location =" mohali" contact = "1234567894"/>
//     </div>
// )
// }
export default About; 