
import { Suspense, useState } from 'react'
import './App.css'

import Available from './component/Available/Available'
import Navber from './component/Navber/Navber'
import Selected from './component/Selected/Selected'



const promise=fetch('/team.json')
.then(res=>res.json())



function App() {

  const [togol,settogol]=useState(true);
  const [balance,setbalance]=useState(1000000)
  const [selectedplayer,setselectedplayer]=useState([]);
  const remove=(p)=>{
    const filter=selectedplayer.filter(ply=>ply.player_name!==p.player_name);
    setselectedplayer(filter)
    setbalance(balance+parseInt(p.player_price.split('USD').join('').split(',').join('').split('$').join('')))
  }
  
  
  
  return (
    <>
      
    <Navber balance={balance}></Navber>

     {/* Available Players */}
      <section className='flex justify-between w-11/12 mx-auto mb-3 rounded-2xl  p-3 mt-3 bg-gray-200'> 
                <div><h1 className='font-bold text-black text-2xl'>{togol===true? "Available Players ":`Selected Player (${selectedplayer.length}/6)`}</h1></div>
                <div className='border-1'>

                    <button onClick={()=>{settogol(true)}} className=  {` text-black rounded-l-2xl  p-2 font-bold border-r-0 ${togol===true? 'bg-[#e7fe29]':''}`}> Available</button>

                    <button onClick={()=>{settogol(false)}} className={`text-black rounded-r-2xl p-2 font-bold text-black-400  border-l-0 ${togol===false? 'bg-[#e7fe29]':''}`}>Selected <span>( {selectedplayer.length})</span></button>
                </div>
            </section>
     

     {
      togol? <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}><Available setselectedplayer={setselectedplayer} selectedplayer={selectedplayer} balance={balance} setbalance={setbalance} promise={promise}></Available></Suspense>:<Selected settogol={settogol} remove={remove} selectedplayer={selectedplayer}></Selected>
     }

    
     
      
      
      
    </>
  )
}

export default App
