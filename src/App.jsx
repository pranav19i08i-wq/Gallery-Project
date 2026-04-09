import React,{ useEffect, useState } from 'react'
import axios from 'axios';  
import Card from './components/Card';


const App = () => {

const [userData, setUserData] = useState([]);
const [index, setIndex] = useState(1)


const getData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    
      setUserData(response.data)

    }
    useEffect(function() {
      getData();
    }, [index]);




    let printUserData = <h1 className='text-xl top-1/2 left-1/2 font-semibold -translate-x-1.5 -translate-y-1.5'> Loading...</h1>
    
    if(userData.length > 0) {
      printUserData = userData.map(function (elem,idx) {
        
        return (


        <div key={idx}>
         <Card elem={elem}/>
        </div>
        
        )
        
      })

    }

  return (
    
    


    <div className= ' overflow-auto h-screen text-white bg-black p-6'>
        <div className='flex flex-wrap gap-4'>
           {printUserData}
        </div>
      <div className='justify-center gap-6 items-center flex p-4'>
        <button 
        style={{opacity:index == 1 ? 0.6 : 1 }}
        onClick={()=>{
          if(index > 1){
            setIndex(index-1)
            setUserData([])
          }
        }}
        className='text-sm rounded bg-yellow-500 cursor-pointer px-4 py-2  text-black font-bold'>
          Prev
        </button>
        <h4>Page {index}</h4>
        <button onClick={()=>{
          setIndex(index+1)
          setUserData([])
        }}
        className='bg-yellow-500 text-sm rounded  cursor-pointer px-4 py-2  text-black font-bold '>
         Next
        </button>
      </div>
         
    </div>
  )
}

export default App
