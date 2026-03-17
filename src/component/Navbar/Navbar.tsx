import React from "react";

export default function Navbar(){
    return(
        <div className="opacity-50 flex fixed top-0 left-0 right-0 items-center px-6 md:px-10 lg:px-16 justify-between p-4 z-50">
<img src="/Icons/Logo.svg" alt="" className="w-28 md:w-32 lg:w-36" />
 <nav className="hidden md:flex gap-7 items-center justify-between p-3 rounded-xl bg-black">
   <p className="border rounded-lg bg-zinc-900 px-5 py-2">Home</p>
   <p>Movies & Shows</p>
   <p>Support</p>
   <p>Subscriptions</p>
  </nav>
  <img 
  src="/Icons/hamburger.svg" 
  alt="menu" 
  className="w-6 h-6 md:hidden cursor-pointer" 
/>
  <img 
  src="/Icons/Buttons Container.svg" 
  alt="" 
  className="hidden md:block"
/>
        </div>
    )
}