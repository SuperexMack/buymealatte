import Shuffle from "../../components/Shuffle";

export function TextAlways({text}:any) {
  return (
    <>
      <Shuffle
        className="md:text-[60px] sm:text-[50px] text-[40px] text-white mt-6"
        text={text}
        shuffleDirection="right"
        duration={0.35}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0.1}
        triggerOnce={true}
        triggerOnHover={true}
        respectReducedMotion={true}
      />
    </>
  );
}
