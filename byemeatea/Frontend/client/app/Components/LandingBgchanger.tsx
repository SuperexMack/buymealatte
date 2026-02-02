"use client"
import LiquidEther from "../../components/LiquidEther"
import { ConfettiCustomShapes } from "./Button"
import { HeadingText } from "./MainheadingText"
import { HighlighterDemo } from "./TextHeading"

export function LandingBackground(){
  console.log("hello")
  return(

<div className="flex overflow-x-hidden flex-col items-center" style={{ width: '100%', height: 1000}}>
  <LiquidEther
    colors={[ '#5227FF', '#FF9FFC', '#B19EEF' ]}
    mouseForce={20}
    cursorSize={100}
    isViscous={false}
    viscous={30}
    iterationsViscous={32}
    iterationsPoisson={32}
    resolution={0.5}
    isBounce={false}
    autoDemo={true}
    autoSpeed={0.5}
    autoIntensity={2.2}
    takeoverDuration={0.25}
    autoResumeDelay={200}
    autoRampDuration={0.6}
  />
  <div className="absolute z-10 mt-[200px] md:mt-[200px] w-[80%] md:w-[50%] h-auto flex justify-center">

    <div className="w-[90%] flex flex-col space-y-7 items-center">

      <h1 className="myonText overflow-hidden text-center font-bold text-white"><HeadingText></HeadingText></h1>

      <h1 className="text-white text-[18px] text-center">
        <HighlighterDemo></HighlighterDemo>
      </h1>

      <p className="text-white font-medium md:font-bold text-[14px] md:text-[16px] text-center">
        So now no need to use other platform 
        use BuymeaLatte and get the donation/reward
        via crypto .
        Create Account and Lets goooo.....
      </p>

      <div className="mt-5 w-full flex md:flex-row flex-col space-y-4 items-center justify-center md:space-x-6">
       <ConfettiCustomShapes property={"bg-purple-500 p-3 md:w-[200px] w-[300px] rounded-lg font-bold text-white"} buttonName={"Explore"}></ConfettiCustomShapes>
       <ConfettiCustomShapes property={"bg-black-400 border-2 border-white w-[300px] p-3 font-bold md:w-[200px] text-white"} buttonName={"Donate"}></ConfettiCustomShapes>
      </div>

    </div>

  </div>
</div>
  )
}