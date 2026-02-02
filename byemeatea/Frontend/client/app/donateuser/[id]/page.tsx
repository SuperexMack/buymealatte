"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Hyperspeed from "../../../components/Hyperspeed";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { useParams } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import GradientBlinds from "@/components/GradientBlinds";

export default function () {
  const [selectedAmount, setSelectedAmount] = useState("0.000001");
  const [userWalletPublicAddress, setUserwalletPublicAddress] = useState("");
  const [userFound, setUserFound] = useState(true);
  const [userName, setUserName] = useState("User404");

  const [loading, setLoading] = useState(true);
  const [loadingPayment, setLoadingPayment] = useState(false);

  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  let params = useParams();
  let { id } = params;

  console.log("The id is : " + id);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 6000);
  }, []);

  useEffect(() => {
    fetch(`http://localhost:4000/v1/users/finduser/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        return response.json();
      })
      .then((result) => {
        if (result.found) {
          setUserwalletPublicAddress(result.walletAddress);
          console.log("The public key is " + result.walletAddress);
          console.log(
            "Type of " +
              result.walletAddress +
              " is" +
              typeof result.walletAddress
          );
          console.log("The username is " + result.username);
          setUserFound(true);
          setUserName(result.username);
        } else {
          setUserFound(false);
        }
      })
      .catch((error) => {
        setUserFound(false);
        console.log("Something went wrong while finding the user " + error);
      });
  }, []);

  const sendMoney = useCallback(async () => {
    try {
      if (!publicKey || !connection) {
        toast.error("Wallet not connected or connection not ready");
        return;
      }

      if (!userWalletPublicAddress) {
        toast.error(" Recipient wallet address is not loaded yet");
        return;
      }

      if (userWalletPublicAddress.trim() === "") {
        toast.error("Recipient wallet address is empty ");
        return;
      }

      let recipientPubkey = new PublicKey(userWalletPublicAddress.trim());

      const lamports = parseFloat(selectedAmount) * LAMPORTS_PER_SOL;

      const { blockhash, lastValidBlockHeight } =
        await connection.getLatestBlockhash();

      const transaction = new Transaction({
        recentBlockhash: blockhash,
        feePayer: publicKey,
      }).add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: recipientPubkey,
          lamports,
        })
      );

      const signature = await sendTransaction(transaction, connection);

      let doneTranstionMsg = await connection.confirmTransaction({
        blockhash,
        lastValidBlockHeight,
        signature,
      });
      if (doneTranstionMsg) {
        setLoadingPayment(true);
        setTimeout(() => {
          setLoadingPayment(false);
        }, 5000);
      }
    } catch (error) {
      console.log("Unable to perform the transition error is : " + error);
      toast.error("Unable to perform the transition Retry");
    }
  }, [
    publicKey,
    sendTransaction,
    connection,
    userWalletPublicAddress,
    selectedAmount,
  ]);

  const amounts = [
    "0.000001",
    "0.000005",
    "0.00001",
    "0.00005",
    "0.0001",
    "0.0005",
    "0.001",
    "0.005",
    "0.01",
    "0.05",
    "0.1",
    "0.15",
    "0.2",
    "0.25",
    "0.3",
    "0.35",
    "0.4",
    "0.45",
    "0.5",
    "0.55",
    "0.6",
    "0.65",
    "0.7",
    "0.75",
    "0.8",
    "0.85",
    "0.9",
    "0.95",
    "1.0",
  ];

  return (
    <>
      {!userFound ? (
        <div className="flex bg-black flex-col w-full h-screen justify-center items-center">
          <h1 className="text-[30px] font-bold text-white">
            User Not Found .......
          </h1>
        </div>
      ) : (
        <>
          {loading ? (
            <div className="flex w-full h-screen bg-black flex-col items-center justify-center">
              <div className="w-full flex space-y-4 bg-black flex-col justify-center items-center h-auto p-2">
                <div className="h-[100px] w-[100px] border-4 rounded-full border-purple-700 animate-spin border-t-black"></div>

                <h1 className="text-white font-bold text-[20px]">
                  Welcome to the donation section wait a moment....
                </h1>
              </div>
            </div>
          ) : (
            <>
              {loadingPayment ? (
                <>
                  <div className="flex bg-black items-center justify-center w-full h-screen">
                    <div className="w-[600px] rounded-lg border-2 border-white backdrop-blur-lg bg-white/5 h-auto p-3 flex flex-col space-y-6 items-center justify-center">
                      <Image
                        className="mt-4 w-[100px] h-[100px]"
                        alt="payment_gif"
                        height={60}
                        width={60}
                        src={"/paymentdone.gif"}
                      ></Image>
                      <h1 className="text-[30px] text-white font-bold font-serif ">
                        Payment of {selectedAmount} is done ....
                      </h1>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full min-h-screen bg-black flex items-center justify-center p-6 relative">
                    <div className="w-full h-screen">
                       <GradientBlinds
                          gradientColors={['#FF9FFC', '#5227FF']}
                          angle={0}
                          noise={0.3}
                          blindCount={12}
                          blindMinWidth={50}
                          spotlightRadius={0.5}
                          spotlightSoftness={1}
                          spotlightOpacity={1}
                          mouseDampening={0.15}
                          distortAmount={0}
                          shineDirection="left"
                          mixBlendMode="lighten"
                        />
                    </div>
                    <div className="w-full absolute z-10 max-w-3xl bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
                      <div className="flex items-start gap-6 mb-8">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-emerald-500/30 shadow-lg shadow-emerald-500/20">
                          <Image
                            src="/boringappe.jpg"
                            alt="User Profile"
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                          <p className="text-slate-300 text-base leading-relaxed">
                            This profile belongs to{" "}
                            <span className="text-emerald-400 font-medium">
                              {userName}
                            </span>{" "}
                            and you are here to donate or show some support. We
                            hope this will make mack happy. Good day ahead! 🚀
                          </p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-slate-400 text-sm font-medium mb-3">
                          Select Amount (SOL)
                        </label>
                        <select
                          value={selectedAmount}
                          onChange={(e) => setSelectedAmount(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4 text-slate-200 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer"
                        >
                          {amounts.map((amount) => (
                            <option
                              key={amount}
                              value={amount}
                              className="bg-slate-800"
                            >
                              {amount} SOL
                            </option>
                          ))}
                        </select>
                        <p className="text-slate-500 text-xs mt-2">
                          Range: 0.000001 to 1.0 SOL {amounts.length} options
                          available
                        </p>
                      </div>

                      <button
                        disabled={!userWalletPublicAddress}
                        onClick={sendMoney}
                        className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-lg py-4 rounded-lg transition-all duration-200 shadow-lg shadow-emerald-900/50 hover:shadow-xl hover:shadow-emerald-900/70 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Send Donation
                      </button>

                      <div className="mt-6 text-center">
                        <p className="text-slate-500 text-sm">
                          Powered by Web3 • Secure & Transparent
                        </p>
                      </div>
                    </div>
                  </div>
                  <ToastContainer></ToastContainer>
                </>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
