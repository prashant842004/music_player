import React from 'react';

 
const Card = () => {


    const data = [

        
        {image:'https://plus.unsplash.com/premium_photo-1729708655330-c1be62ec0f32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOXx8fGVufDB8fHx8fA%3D%3D',
            name:"flipcart",
            description:"Flipkart Private Limited is an Indian e-commerce company, headquartered in Bangalore, and incorporated in Singapore as a private limited company. The company initially focused on online book sales before expanding",
            instock: true
        },

        {image:'https://images.unsplash.com/photo-1529612700005-e35377bf1415?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGdvb2dsZXxlbnwwfHwwfHx8MA%3D%3D',
            name:"Google",
            description:"Google LLC is an American multinational corporation and technology company focusing on online advertising, search engine technology, cloud computing, computer software, quantum computing, e-commerce, consumer electronics, and art"

        },

        {image:'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZmFjZWJvb2t8ZW58MHx8MHx8fDA%3D',
            name:"Facebook",
            description:"Facebook customer Global Science Research sold information on over 87 million Facebook users to Cambridge Analytica, a political data analysis firm led by Alexander Nix. [413] While approximately 270,000 people used the app, Faceboo"

        },

        {image:"https://media.istockphoto.com/id/1750162232/photo/ai-big-data-blocks-concepts.webp?a=1&b=1&s=612x612&w=0&k=20&c=LH4GulbMOkEVC-uBB3YqB4WRqVJ6BuysMlxtyvp6xYg=",
            name:"twitter",
            description:"Twitter, officially known as X since July 2023, is a social networking service. It is one of the world's largest social media websites and one of the most-visited websites. Users can share short text messages, images, and videos in short posts commonly known",
        
        },

        {
            image:"https://media.istockphoto.com/id/1353761951/photo/5g-mobile-technology-circuit-board.webp?a=1&b=1&s=612x612&w=0&k=20&c=1hyUYmoXEwUpVpnhMJHvrOdEl0dwr2speya7gOEcoqA=",
            name:"5G",
            description:"What is 5G and how does it work? Learn more about 5G technology and 5G networks, how it differs from 4G, and how it impacts communication and entertainment.",
            instock: true
        }

    ]
    return (  
        <div className="w-full h-screen flex items-center justify-center gap-10 bg-zinc-200">
            
        {data.map((value,index) => (

<div className="w-52 bg-zinc-100 rounded-md overflow-hidden">

<div className="w-full h-32 bg-zinc-300">
    <img className="w-full h-full object-cover"
    src={value.image} alt="" />
</div>
<div className="w-full px-3  px-4 ">
    <h2 className='font-semibold mt-2'>{value.name}</h2>
    <p className='text-xs mt-3 '>{value.description}</p>

    <button className={`px-4 py-1 ${value.instock ? 'bg-blue-600' : 'bg-red-600'} text-xs rounded-full text-zinc-100 mt-2`}>
        {value.instock ? "In Stock" : "Out Of Stock"}
        
        </button>


</div>

</div>
        ) )}
   

 </div>


    )
}

export default Card;

