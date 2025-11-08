import React, { useState } from 'react';

import user from '../../assets/user1.png'
import flags from '../../assets/report1.png'

const Card = ({player,setbalance,balance,selectedplayer,setselectedplayer}) => {
    const [isclick,setclick]=useState(false)
    
    return (

        // card---
        <section className=' bg-gray-200 mt-5 p-5 rounded-2xl '>

                <div className=''><img className='w-full rounded-2xl mb-2' src={player.player_image } alt="" /></div>

                 
              <section className={`rounded-2xl p-5 ${isclick? 'bg-cyan-300':'bg-gray-200'}`}>
                 <div className='flex items-center mt-3 '>
                <img src={user} alt="" />
                <h1 className={` ${isclick? 'font-extrabold text-red-500 text-3xl':'font-bold text-black'}`}>{player.
                 player_name}</h1>
               </div>

               <div className='flex justify-between mt-3'>
                <div className='flex items-center'>
                    <img src={flags} alt="" />
                    <p className='font-bold text-gray-600 ml-2'>{player.player_country}</p>
                </div>
                <button className='font-bold text-gray-600'>{player.
                 playing_role
                  }</button>
               </div>

               <h3 className='font-bold text-gray-600'> Ratting: {player.
                rating
                }</h3>
               <div className='border-1 bg-red-600'></div>

               <div className='flex justify-between'>
                <p className='font-bold text-black text-gray-600'>{player.batting_style
                 }</p>
                <p className='font-bold text-black text-gray-600'>{player.
                  bowling_style
                  }</p>
               </div>
               <div className='flex justify-between items-center mt-5'>
                <p className='font-bold text-black'> Price:{player.player_price}</p>
                <button disabled={isclick}  onClick={()=>{
                    const playerprice=parseInt(player.player_price.split('USD').join('').split(',').join('').split('$').join(''))
                    
                    if(balance<playerprice){
                        alert('not a balance')
                        return
                    }
                    if(selectedplayer.length===6){
                        alert('not selected player')
                        return
                    }
                    setclick(true)
                   
                    setbalance(balance-playerprice)
                    setselectedplayer([...selectedplayer,player])

                    
                }}
                className= {`hover:bg-fuchsia-500  text-black  p-2 font-bold  rounded-[9px] btn ${isclick? 'bg-amber-300':'bg-[#15f865]'}`}>{isclick===true? 'selected':'chose player'}</button>
               </div>
              </section>
                 </section>
    );
};

export default Card;