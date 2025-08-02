import React from 'react';

const Navebar = ({Data}) => {

    return (
        
        <div className="w-full px-20 py-3  bg-sky-600 flex justify-between items-center">
            
            <h2>Orange</h2>
            <div className="flex p-2 px-4 bg-orange-500 text-white rounded-md text-sm gap-3">
                <h2>Favourites</h2>
                <h4>{Data.filter(item => item.Add).length}</h4>
            </div>
         

        </div>

    );
}

export default Navebar;
