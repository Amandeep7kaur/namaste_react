import React from "react";
class UserClass extends React.Component {
    constructor(props) {
        super(props);

        // creating state variables in class based components 
        // this.state = {
        //     count: 0,
        // };
        // console.log(this.props.name + "child constructor called ")


        this.state = {
            userInfo: {
                name: "dummy",
                loaction: "location"
            }
        }
    }

    async componentDidMount() {
        // console.log(this.props.name + "child component did mount called")

        const data = await fetch("https://api.github.com/users/Amandeep7kaur");
        const jsonData = await data.json();
        this.setState({
            userInfo: jsonData
            
        })
        console.log(jsonData);
    }

    render() {
        // console.log("child render called ")
        // const { name, location, contact } = this.props;
        // const { count } = this.state;


        const { name, location } = this.state.userInfo;


        return (
            <div className="class-fxn-user">

                {/* <h1>{count}</h1> */}
                {/*  how to update the state varibles in class based comp */}
                {/* <button onClick={()=>{
                    this.setState({ count: this.state.count + 1 })
                }}>click</button> */}


                <h2>Name: {name}</h2>
                <h3>location:{location}</h3>
                {/* <h3>contact:{contact} </h3> */}
            </div>
        )
    }
}
export default UserClass;