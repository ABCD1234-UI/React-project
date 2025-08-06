import { Component } from "react";
class Classcompo extends Component{
constructor(props){
    super(props);
    this.state={
        count:0,
    }
   
}

handle=()=>{
    this.setState({count:this.state.count+1});
};


render(){
    return(
        <>
        <p>{this.state.count}</p>
        <button onClick={this.handle}>increase</button>
        <Child/>
        </>
    )
  }
}

class Child extends Component{

    shouldComponentUpdate(nextprops){
        return false;
    }
    render(){
        return(
            console.log("am from child")
        )
    }
}
export default Classcompo
