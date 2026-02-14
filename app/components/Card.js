import React from 'react'
import NoButtonWithMusic from './NoButtonWithMusic'
import { useRouter } from "next/navigation";

const Card = () => {
    const router = useRouter();

  return (
 


<div className="text-lg md:text-xl text-white leading-relaxed font-medium space-y-6">
  
 <div className="flex justify-center px-6">
  <div className="relative bg-gradient-to-br from-pink-400 via-rose-400 to-red-400 p-[2px] rounded-3xl shadow-2xl animate-fadeIn">

   
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl px-8 py-10 md:px-12 md:py-12 text-center">

      <p className="text-lg md:text-xl text-white leading-relaxed font-medium">
  Chand, sitare, phool, parinde, shaam, savera ek taraf, <br />
  Saari duniya us ka charba, us ka chehra ek taraf… <br /><br />

  Wo lad kar bhi so jaye to us ka matha choomun main, <br />
  Us se mohabbat ek taraf hai usse jhagda ek taraf… <br /><br />

  Jis shai par wo ungli rakh de us ko wo diwani hai, <br />
  Us ki khushiyan sab se aawal, sasta mahnga ek taraf… <br /><br />

  Saari duniya jo bhi bole, sab kuchh shor-sharaba hai, <br />
  Sab ka kahna ek taraf hai, us ka kahna ek taraf 💖 <br/>

  '''''''''I Love U Meri Jaan'''''''''''''''
</p>


    </div>
  </div>
</div>



  <p className="text-2xl font-semibold">
    Kya tum meri Valentine banogi? 🌹✨
  </p>

  <div className="flex justify-center gap-6 mt-6">
    
    <button className="px-8 py-3 bg-white text-pink-600 font-semibold rounded-full shadow-lg hover:scale-110 hover:bg-pink-100 transition duration-300"  onClick={() => router.push("/love")}>
      Yes 💕
    </button>

    {/* <button className="px-8 py-3 bg-pink-500 text-white font-semibold rounded-full shadow-lg hover:scale-110 hover:bg-pink-600 transition duration-300">
      No 
    </button> */}
    <NoButtonWithMusic/>

  </div>

</div>


  )
}

export default Card