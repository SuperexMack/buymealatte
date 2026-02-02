import { Highlighter } from "../../components/ui/highlighter"

export function HighlighterDemo() {
  return (
    <div className="text-center">
      <h1 className="leading-relaxed text-[15px] md:text-[20px]">
        A web3 platform which helps you get {" "}
        <Highlighter action="underline" color="#FF9800">
          donation from your supporters
        </Highlighter>{" "}
        or your work , .{" "}

        <div className="mt-5">

        <Highlighter action="highlight" color="#87CEFA">
         <p className="text-violet-600 font-bold"> Nah here at BuymeaLatte we call it Art</p>
        </Highlighter>{" "}

        </div>
        
      </h1>
    </div>
  )
}
