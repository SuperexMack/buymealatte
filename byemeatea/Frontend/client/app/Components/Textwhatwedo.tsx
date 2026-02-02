import DecryptedText from "../../components/DecryptedText";

export function WhatwedoText({text}:any) {
  return (
    <>
      <div className="w-full mt-[10px]">
        <DecryptedText
          text={text}
          speed={100}
          maxIterations={20}
          characters="ABCD1234!?"
          className="revealed"
          parentClassName="all-letters"
          encryptedClassName="encrypted"
        />
      </div>
    </>
  );
}
