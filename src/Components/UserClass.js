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
                results: []
            }
        }
    }

    async componentDidMount() {
        // console.log(this.props.name + "child component did mount called")

        const data = await fetch("https://randomuser.me/api/");
        const jsonData = await data.json();
        this.setState({
            userInfo: jsonData

        })
        console.log(jsonData);
    }
    componentDidUpdate(){
        console.log("component did update !")
    }
    render() {
        // console.log("child render called ")
        // const { name, location, contact } = this.props;
        // const { count } = this.state;

        if (this.state.userInfo.results.length === 0) return <h2>Loading...</h2>;
        const { email, gender, name, location } = this.state.userInfo.results[0];

        return (
            <div className="class-fxn-user">

                {/* <h1>{count}</h1> */}
                {/*  how to update the state varibles in class based comp */}
                {/* <button onClick={()=>{
                    this.setState({ count: this.state.count + 1 })
                }}>click</button> */}

                <h3>name:{name.first + " " + name.last}</h3>
                <h2>email: {email}</h2>
                <h3>gender:{gender}</h3>
                <h3>location:{location.country}</h3>

                {/* <h3>contact:{contact} </h3> */}
            </div>
        )
    }
}
export default UserClass;