import React, { useState } from 'react';
import { FaArrowRight } from "react-icons/fa";

const Swapcard = () => {

    const [value,setvalue] = useState(false)
    return (
        <div className='w-full h-screen flex justify-center items-center '>
            <div className="relative w-60 h-32 rounded-md flex overflow-hidden">
                <img className={`shrink-0 ransition-transform duration-1000 ease-in-out ${value===false ? "-translate-x-[0%]" :"-translate-x-[100%]"} w-full h-full object-cover `} src="https://images.unsplash.com/photo-1721297013317-e4976cc284d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D" alt="" />
                <img className={`shrink-0 ransition-transform duration-1000 ease-in-out ${value===false ? "-translate-x-[0%]" :"-translate-x-[100%]"} w-full h-full object-cover`} src="https://images.unsplash.com/photo-1730033294225-17f36264feec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIzfDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D" alt="" />
                <span onClick={()=> setvalue(()=> !value )} className='w-8 h-8 flex items-center justify-center bg-[#dadada8b] rounded-full  absolute button-0 left-1/2 -translate-x-[-200%] -translate-y-[-270%]'>
               <FaArrowRight size={".8em"} />
               </span>

            </div>
        </div>
    );
}

export default Swapcard;
