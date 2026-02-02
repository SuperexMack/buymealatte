// Component ported and enhanced from https://codepen.io/JuanFuentes/pen/eYEeoyE

import FuzzyText from "../../components/FuzzyText";

export function EnterText({ value }: any) {
  return (
    <>
      <div className="w-full h-screen flex items-center justify-center">
        <FuzzyText
          baseIntensity={0.2}
          hoverIntensity={2}  
          enableHover={true}
        >
          {value}
        </FuzzyText>
      </div>
    </>
  );
}
