"use client"
import { useEffect } from "react";

export default function App({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(()=>{
    window.location.href=`${window.location.origin}/p/npm/react/15.0`

},[])
  return (
    
      <h1 className="m-auto w-screen h-screen">
        Loading... 
       
      </h1> 

  );
}
