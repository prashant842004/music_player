import React from 'react';


const Musicplaylist = ({Value,index,click}) => {
    // top-10 left-10 
    const {Song, Artist,Add,image}= Value;
    return (
        <div className='w-60 bg-zinc-100 p-4 rounded-md flex gap-5 pb-10 relative'>
            <div className="w-20 h-20 bg-orange-600 rounded-md">
                <img className='w-full h-full object-cover' src={`${image}`} alt=""/> 
            </div>
            <div className="">
                <h1 className="text-xl leading-none font-semibold ">{Song}</h1>
                <h6 className="text-sm">{Artist}</h6>
            </div>
            <button onClick={()=>click(index)} className={`px-2 py-1  ${ Add === true ? "bg-green-600" : "bg-orange-600"}  absolute bottom-0 right-2 -translate-y-[50%] text-white rounded-full`}>{ Add === true ? "Added" : "Add to Favourites" }</button>
        </div>
    );
}

export default Musicplaylist;
