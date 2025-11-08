import React from 'react';

import dilete from '../../assets/Frame.png';
const Selected = ({selectedplayer,remove,settogol}) => {
    
   
    return (
        <div className='w-11/12 mx-auto rounded-2xl  bg-gray-600'>
            {/* selected player  */}

            {
                selectedplayer.map(select=> 
                    
                <section className='flex justify-between items-center p-2  border-2 rounded-2xl  mt-3'>
                <div className='flex items-center gap-4  '>
                    <div><img className='h-[60px] w-[60px] rounded-2xl' src={select.player_image} alt="" /></div>
                    <div>
                        <h1 className='font-bold text-2xl'>{select.player_name}</h1>
                        <p className='font-bold'>{select.player_price} USD</p>
                    </div>
                </div>
                 
                <div onClick={()=>{remove(select)}}>
                <img className='' src={dilete} alt="" />
                </div>



            </section>)
            }
            <div  className='flex items-center w-11/12 mx-auto  bg-amber-300 p-10'>
       <button onClick={()=>{settogol(true)}} className='text-white font-bold btn'>addmore</button>
    </div>

            
        </div>
    );
};

export default Selected;