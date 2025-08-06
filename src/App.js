import logo from './logo.svg';
import './App.css';

import Form from './Form';
import Props from './Props';
import { createContext } from 'react';
import Message from './Message';
import ErrorBoundary from './ErrorBoundary';
import GitUser from './GitUser';
import Multiply from './Multiply';
import Counter from './Counter';
import Classcompo from './Classcompo';









export const context=createContext();
function App() {
  const person={
    id:1,
    name:"shaibaz",
    age:22
  }
  return (
    <>
    {/* <ControlledForm/>
    <UncontrolledForm/> */}
    {/* <Form/> */}
{/* <context.Provider value={person}>
    <Props />
   </context.Provider> */}
   {/* <ErrorBoundary>
   <Message name="ravi" />
   </ErrorBoundary>
   <ErrorBoundary>
    <Message name="kiran" />
    </ErrorBoundary>
     <ErrorBoundary>
     <Message name="shaibaz" />
     </ErrorBoundary> */}

{/* <GitUser username="mojombo"/> */}

{/* <Multiply/> */}
{/* <Counter/> */}

<Classcompo/>
    
   </> 
  )
}

export default App;
