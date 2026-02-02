import { Cursor } from "./Cursor";
import { TextAlways } from "./useTextAlways";
import { HeroVideoDialogDemo } from "./VideoComponent";

export function DemoVideo(){
    return(
        <>
        <div className="w-full h-auto bg-black p-3 flex flex-col space-y-5 items-center">

            <Cursor></Cursor>
           
            <TextAlways text={"Demo Video"}></TextAlways>

            <HeroVideoDialogDemo></HeroVideoDialogDemo>

        </div>
        </>
    )
}