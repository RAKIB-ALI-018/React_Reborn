import React,{useContext} from 'react';
import { UserDataContext } from './context/UserContext';

const App = () => {
  const data = useContext(UserDataContext); //step3
  // console.log(data)
  return (
    <div>
      <h1 className='font-bold text-5xl font-mono'>{data} will return in SECRET WAR</h1>
      
    </div>
  );
}

export default App;
