import React from 'react';
import navber from '../../assets/logo.png'
import baner from '../../assets/banner-main.png'
import coin from '../../assets/dollar1.png'

const Navber = ({balance}) => {
    return (
        <div>
             

                {/* navber */}
        <section className='flex flex-col md:flex-row items-center justify-between w-11/12 mx-auto mt-5 bg-gray-600 p-2 mb-2 rounded-2xl'>
        <div><img src={navber} alt="" /></div>
        <div className='flex gap-5'>
          <button  className='text-black font-bold  p-1 bg-blue-200 rounded-[5px]  hover:bg-fuchsia-500'>Home</button>
          <button className='text-black font-bold  p-1 bg-blue-200 rounded-[5px]  hover:bg-fuchsia-500'>Fixtru</button>
          <button className='text-black font-bold  p-1 bg-blue-200 rounded-[5px]  hover:bg-fuchsia-500'>Teams</button>
          <button className='text-black font-bold p-1 bg-blue-200 rounded-[5px]  hover:bg-fuchsia-500'>Schedules</button>
          
          <div className='flex items-center border-2 bg-blue-200 ' >
            <span className='text-black font-bold hover:bg-fuchsia-500'>{balance}</span>
          <div className='flex items-center '>
            <span className='ml-2 text-black font-bold hover:bg-fuchsia-500' >coin</span>
          <img className='w-4 h-4 text-black hover:bg-fuchsia-500' src={coin} alt="" />
          </div>
          </div>
          
        </div>
      </section>
      

      {/* main baner */}
       <section className='w-11/12 mx-auto bg-gray-600 p-9 rounded-2xl'>
        <div  className=''>
          <div className=' flex justify-center flex-row'><img src={baner} alt="" /></div>
          <h1 className=' flex justify-center flex-row mt-3 font-bold text-2xl'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
          <p className=' flex justify-center flex-row mb-4 mt-3'>Beyond Boundaries Beyond Limits</p>
          <div className='flex justify-center flex-row'><button className='hover:bg-fuchsia-500 bg-[#e7fe29] text-black  p-2 font-bold rounded-[9px] btn '>Claim Free Credit</button></div>
        </div>
      </section>

      
        </div>
    );
};

export default Navber;