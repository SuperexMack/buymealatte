import TrueFocus from "../../components/TrueFocus";

export function HeadingText() {
  return (
    <>
      <TrueFocus
        sentence="BuymeaLatte is here...."
        manualMode={false}
        blurAmount={5}
        borderColor="red"
        animationDuration={2}
        pauseBetweenAnimations={1}
      />
    </>
  );
}
