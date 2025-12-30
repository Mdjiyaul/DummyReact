import React,{ Component } from "react";

class Child extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        
        return <>
        <div>
            <p>
                Hiii props child, My name is {this.props.ename} and age : {this.props.age} isPresent:"{this.props.present}" otherDetails:"{this.props.otherDetails}" skills:"{this.props.skills[1]}" {/* empAddress:"{this.props.empAddress.street}" */} empData:"{this.props.empdata()}"
            </p>
        </div>
        </>
    }
}

export default Child;