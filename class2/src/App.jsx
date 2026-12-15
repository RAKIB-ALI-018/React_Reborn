import React,{useState} from 'react';

const App = () => {
  const [a, setA] = useState(0);
  // let a =12;
  console.log(a);
  const increaseVal=()=>{ 
    // setA(a+1);
    // setA(a+1);
    // setA(a+1);
    // setA(a+1);


    setA((prev)=>prev+1); //.....Batch Updating
    setA((prev)=>prev+1); 
  }

  const decreaseVal=()=>{ 
    setA(a-1);
  }

   const resetVal=()=>{ 
    setA(0);
  }

  return (
    <div >
      <h2 className='text-5xl'>{a}</h2>
      <button onClick={()=>{
        increaseVal();
        // a++;
        // console.log(a);
        
      }} className='bg-gray-500 p-2 rounded-2xl active:scale-95 text-white m-1'>Increase</button>

      <button onClick={()=>{
        decreaseVal();
        // a++;
        // console.log(a);
        
      }} className='bg-gray-500 p-2 rounded-2xl active:scale-95 text-white m-1'>Decrease</button>

       <button onClick={()=>{
        resetVal();
        // a++;
        // console.log(a);
        
      }} className='bg-red-500 p-2 rounded-2xl active:scale-95 text-white'>Reset</button>
      
    </div>
  );
}

export default App;
