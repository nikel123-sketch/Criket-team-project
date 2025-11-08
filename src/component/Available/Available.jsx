import React, { use } from 'react';

import Card from '../card/card';

const Available = ({promise,setbalance,balance,selectedplayer,setselectedplayer}) => {
    const promisedata=use(promise);
   
    return (
        <div className='  w-11/12 mx-auto   bg-[#d5b6b60d] grid grid-cols-1 md:grid-cols-3 gap-2  '>
             
            {
              promisedata.map(player=><Card selectedplayer={selectedplayer} setselectedplayer={setselectedplayer} balance={balance} setbalance={setbalance} player={player}></Card>)
            }

            

            

            
            
            
            </div>
        
    );
};

export default Available;