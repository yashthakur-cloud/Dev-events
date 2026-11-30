"use client"
import Image from "next/image"
const Explorebtn = () => {
  return (
    <button type="button"id="explore-btn" onClick={(e) => {console.log('Explore button clicked')}} className="text-white font-bold mt-7 mx-auto py-2 px-4 rounded-xl">
     <a href="#events" className="text-white font-bold">
       Explore Events
       <Image src="/icons/arrow-down.svg" alt="arrow" width={20} height={20} className="inline-block ml-2 " />
     </a>
    </button>
  )
}

export default Explorebtn