import { Feature } from "./Features";
import { TextAlways } from "./useTextAlways";

export function FeatureSection(){
    return(
        <>
        <div className="w-full mt-[900px] md:mt-[800px] h-auto p-2 flex flex-col space-y-3 items-center">

            <TextAlways text={"Feature"}></TextAlways>

            <div className="p-3 flex flex-col items-center h-auto w-full">

                <Feature></Feature>

            </div>

        </div>
        </>
    )
}