import React from 'react';

const Cardprop = ({values,index,handleclick}) => {

    const {image,friend,Name,profession} = values;
    return (
        
        <div className="w-52 bg-white rounded-md overflow-hidden flex items-center justify-center">
            <div className="w-52 h-32">
                <img className='w-full h-full object-cover object-center' src={image} alt="" />
            </div>
            <div className="w-full p-3">
                <h2 className="text-xl font-semibold left-1/2">{Name}</h2>
                <h5 className="text-xs left-1/2">{profession}</h5>
                <button onClick={()=>handleclick(index)} className={`mt-4 px-3 py-1 text-xs text-white ${friend===false ? "bg-blue-600" : "bg-green-600"} font-semibold rounded-md`}>{friend===false ? "Add Friend" : "Friends"}</button>
            
            </div>
        </div>
    );
}

export default Cardprop;
