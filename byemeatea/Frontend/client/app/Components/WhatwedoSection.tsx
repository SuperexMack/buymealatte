import { WhatwedoText } from './Textwhatwedo';
import { TextAlways } from './useTextAlways';

export function WhatweDosection() {
  return (
    <>

    <div className='w-full h-auto p-1 flex flex-col items-center mt-[200px] space-y-4'>

        <TextAlways text={"How BuymeaLatte Works ?"}></TextAlways>

        <div className='h-auto p-2 mt-[200px] w-full md:w-[70%] absolute flex flex-col space-y-3 items-center justify-center'>
         
        
            <WhatwedoText text={"BuyMeaLatte is a Web3 twist on the classic “Buy Me a Coffee” built specially for developers, by developers. It’s a platform where creators and developers can set up their profiles, integrate a “Buy Me a Latte” button into their websites, and receive direct support from their community through Solana transactions."}></WhatwedoText>
       

       
            <WhatwedoText text={"Whether you’ve built an open-source tool, written a helpful blog, or just love building cool stuff — BuyMeaLatte lets your supporters appreciate your work in a truly decentralized way. No middlemen, no waiting, just instant peer-to-peer contributions."}></WhatwedoText>
      

        
            <WhatwedoText text={"Because great developers deserve more than just claps they deserve a latte "}></WhatwedoText>
        

       </div>

    </div>

    </>
  );
}
