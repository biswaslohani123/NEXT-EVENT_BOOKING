'use client'

import Image from "next/image"


const Explorer = () => {
  return (
    
    <button type="button" id="explore-btn" className="mt-7 cursor-pointer mx-auto" onClick={() => console.log("CLICK") }>
        <a href="#events">
            Explore Events
            <Image src="/icons/arrow-down.svg" alt="arrow-dow" width={24} height={24}/>
        </a>
    </button>
  )
}

export default Explorer