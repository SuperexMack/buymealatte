"use client"
import Image from "next/image";
import { Landing } from "./Components/Landing";
import { useEffect, useState } from "react";
import { EnterText } from "./Components/EnteringText";
import { DemoVideo } from "./Components/DemoVideo";
import { WhatweDosection } from "./Components/WhatwedoSection";
import { FeatureSection } from "./Components/FeatureFile";
import Footer from "./Components/Footer";

export default function Home() {

  const [loading,setLoading] = useState(true)
  const [myText,setText] = useState("")
  
    const loadingText = [
      "Welcome to BuymeaLatte",
      "Let the magic begins",
      "Let's support the developers",
      "But Via web3 way",
      "let's gooooo....."
    ]
  
    useEffect(()=>{
      let a = 0;
      setInterval(()=>{
        setText(loadingText[a])
        a++;
      },1000)
  
        setTimeout(()=>{
         setLoading(false)
      },6000)
    },[])

  return(
    <>

     {loading?(

      <div className="w-full h-screen bg-black flex items-center justify-center">

        <div className="w-full flex justify-center items-center h-auto">

          <div className="w-[70%] h-auto">
            <h1 className="text-white text-center font-bold myonTextStart"><EnterText value={myText}></EnterText></h1>
          </div>

        </div>

      </div>

    ):(

    <div className="w-full flex flex-col h-auto p-1 bg-black">
      <Landing></Landing>
      <DemoVideo></DemoVideo>
      <WhatweDosection></WhatweDosection>
      <FeatureSection></FeatureSection>
      <Footer></Footer>
    </div>

    )}
    </>
  )
}
