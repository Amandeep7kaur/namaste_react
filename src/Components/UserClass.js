import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (
            <div className="class-fxn-user">
                <h2>Name: {this.props.name}</h2>
                <h3>location:{this.props.location}</h3>
                <h3>contact:{this.props.contact} </h3>
            </div>
        )
    }
}
export default UserClass;