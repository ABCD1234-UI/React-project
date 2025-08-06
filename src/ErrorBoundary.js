import { Component } from "react";
class ErrorBoundary extends Component{


    constructor(props){
        super(props);
        this.state={
             hasError:false,
        }
    }
    static getDerivedstateFromError(error){
        return {
            hasError:true
        }

    }
componentDidCatch(errer){
 console.log(errer);
}

    render(){
        if(this.state.hasError){
            return<h1>donot enter the name as kiran</h1>
        }else{
        return this.props.children;
        }
    }
}
export default ErrorBoundary;