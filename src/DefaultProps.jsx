import { Component } from "react";

export default class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps ={
        email:"ajjuprince173@gmail.com",
        mobile:7730946601,
        gender:"M"
    }
    render(){
        console.log(this.props);
        
        return <>
            <div>{this.props.gender}</div>
        </>
    }
}
