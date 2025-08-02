import React from 'react';

function Playlist()
{

const data =[
    {
        name:"Mahi Ve",description:"Mahi ve this song is playing on this website and"
    },
    {
        name:"Channa Ve",description:"Channa ve this song is playing on this website and"
    },
    {
        name :"ha ji ",description:"Ha ji this song is playing on this website"
    }
]

    return (
<>

<div className="w-full h-screen bg-zinc-300 flex flex-row gap-10 justify-center items-center ">

  { data.map((item,index) => (  <div className="w-60  h-65 px-3 py-2 bg-zinc-100 rounded-md">
        <h3 className='font-semibold text-xl '>{item.name}</h3>
        {/* <img className='w-60 h-35' src="https://plus.unsplash.com/premium_photo-1729708655330-c1be62ec0f32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOXx8fGVufDB8fHx8fA%3D%3D" alt="" /> */}
     <p className='text-xs mt-3'>{item.description}</p>

           <button className='px-2 py-0.5 bg-blue-600 rounded-md mt-3'>Download Now</button>
    </div>

))}


</div>

</>
    );
}

export default Playlist;
