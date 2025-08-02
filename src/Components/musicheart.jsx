import React from 'react';
import Navebar from '/Component/Navebar';
import Musicplaylist from "./Components/musicplaylist";

const Musicheart = () => {
    const raw =[
              {
                 image : "https://images.unsplash.com/photo-1730632694635-562d4356fd8d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D",
                 Song : "One Love",
                 Artist : "Prashant",
                 Add : false
              },
              {
                 image:"https://plus.unsplash.com/premium_photo-1707563216156-e33bf94d36c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHN0YXJzfGVufDB8fDB8fHww",
                 Song : "Counting Stars",
                 Artist:"OneRepublic",
                 Add : false
              },
              {
                 image:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                 Song : "Shape of You",
                 Artist:"Ed Sheeran",
                 Add : false
              },
              {
                 image:"https://images.unsplash.com/photo-1700751615485-48e9bdeccec1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3V0ZSUyMGdpcmx8ZW58MHx8MHx8fDA%3D",
                 Song : "Sugar",
                 Artist:"Maroon 5",
                 Add : false
              },
              {
                 image:"https://images.unsplash.com/photo-1595522115181-964a1c59baa3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2VlJTIweW91JTIwYWdhaW58ZW58MHx8MHx8fDA%3D",
                 Song : "See You Again",
                 Artist:"Charlie Puth",
                 Add : false
              },
              {
                 image:"https://images.unsplash.com/photo-1617467191050-a146c64ae37f?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                 Song : "Perfect",
                 Artist:"Ed Sheeran",
                 Add : false
              },
              {
                 image:"https://images.unsplash.com/photo-1487139975590-b4f1dce9b035?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxvd2VyfGVufDB8fDB8fHww",
                 Song : "Girls Like You",
                 Artist:"Maroon 5",
                 Add : false
              },
              {
                 image:"https://i.ytimg.com/vi/kffacxfA7G4/maxresdefault.jpg",
                 Song : "Baby",
                 Artist:"Justin Bieber",
                 Add : false
              },
              {
                 image:"https://th.bing.com/th/id/OIP.LMjqIWsyphyHCjChtXm3rAAAAA?rs=1&pid=ImgDetMain",
                 Song :"Believer",
                 Artist:"Imagine Dragons",
                 Add : false
              },
              {
                 image:"https://i.ytimg.com/vi/bn0cG7MysSY/maxresdefault.jpg",
                 Song : "Alone",
                 Artist:"Marshmello",
                 Add : false
              }
           ]
        
           const [data,setdata] = useState(raw)
        
        
           const handleClick = (index) => {
              setdata((prev) =>{
                 return prev.map((item,songindex)=> 
                 {
                    if(songindex===index)
                    {
                       return {...item, Add:!item.Add}
                    }
                    return item;
                 })
              })
           }
        
           return(
              <>
              
               <div className="w-full h-screen bg-zinc">
               <Navebar Data={data} />
               <div className="w-full h-screen bottom-[-10] bg-zinc-300 flex flex-wrap gap-4 items-center justify-center">
               {data.map((item,index) => <Musicplaylist key={index} index={index} click={handleClick} Value={item}/>)}
               </div>
                 </div>
              </>
           )
}

export default Musicheart;
