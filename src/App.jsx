import { Component } from "react";
import Child from "./Child";
import Cards from "./Cards";
import "./App.css";
import {cardsDetails,hotelCards} from "./Data";
import DefaultProps from "./DefaultProps";

class App extends Component{
  render(){
    return <>
      {/* <Child ename ="zia" 
            age={23} 
            present={true} 
            otherDetails={null} 
            skills={['java','python','sql']}
            empAddress={{area:"kphb",street:"brandfactory"}} 
            empdata={function(){console.log("hello zia");}}
            /> */}
      {/* <Child ename ="Abdul" age={22}/> */}
      {/* <Child ename ="Noor" age={25}/> */}

      {/* {cardsDetails.map(res =>{
        return <Cards imgsrc={res.imgsrc} imgAlt={res.imgAlt} title={res.title} description={res.description} />
      })} */}

      <Cards />
      <DefaultProps userName="Zia"/>
    </>
  }
}

export default App;