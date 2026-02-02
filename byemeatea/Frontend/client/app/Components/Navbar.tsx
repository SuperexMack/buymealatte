"use client";
import Link from "next/link";
import { jwtDecode } from "jwt-decode"; 
import React, { FC, useEffect, useMemo, useState } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { UnsafeBurnerWalletAdapter } from "@solana/wallet-adapter-wallets";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import { User , DoorOpen , LogOut , CornerUpRight} from 'lucide-react';
import { useRouter } from "next/navigation";

// Default styles that can be overridden by your app
import "@solana/wallet-adapter-react-ui/styles.css";
import { ToastContainer, toast } from 'react-toastify';
import { List } from 'lucide-react';

interface useridinfo{
  userId:string
}

export function Navbar() {
  const [loading, setLoading] = useState(true);
  const [userPresent,setUserPresent] = useState(false);
  const [userId, setUserId] = useState("");
  const [pressed,setPresssed] = useState(false);

  const router = useRouter()

  // So bhai use this function for the hamburger effect

  const openBox = ()=>{
    console.log("Value of pressed is " + pressed)
    setPresssed(!pressed)
  }

  useEffect(() => {
    let a = 0;
    setInterval(() => {
      a++;
    }, 1000);

    setTimeout(() => {
      setLoading(false);
    }, 6000);
  }, []);

  const LogoutFunction = ()=>{
    localStorage.removeItem("Authorization")
    setUserPresent(false);
    toast.success("User Logout !!")
    setTimeout(()=>router.push("/Signup"),2000)
  }

  const findUserID = () => {
    let findId = localStorage.getItem("Authorization");
    if (findId) {
      try {
        const Getid = jwtDecode<useridinfo>(findId);
        setUserPresent(true)
        setUserId(Getid.userId);
      } catch (error) {
        console.log("something went wrong " + error);
      }
    }
  };

  useEffect(() => {
    findUserID();
  }, []);


  useEffect(()=>{
    let itemFromLocalhost = localStorage.getItem("Authorization")
    if(!itemFromLocalhost || itemFromLocalhost === "Bearer undefined") setUserPresent(false)
    else setUserPresent(true)
  },[])

  return (
    <>
      {loading ? (
        <>
        </>
      ) : (
        <>
          <div className="w-full h-20 sticky top-0 z-50 flex items-center justify-center px-6 bg-black">
            <nav className="w-full z-50 max-w-7xl h-14 border border-slate-700/50 backdrop-blur-xl bg-gradient-to-r from-white/10 to-white/5 shadow-lg shadow-black/20 flex items-center justify-between px-6 rounded-full">
             
              <div className="flex items-center">
                <Link 
                  href="/" 
                  className="text-2xl font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300 bg-clip-text text-transparent hover:from-amber-400 hover:via-orange-500 hover:to-amber-400 transition-all duration-300"
                >
                  BuymeaLatte
                </Link>
              </div>

                <div>
                    <List onClick={openBox} className="h-[30px] min-[880px]:hidden w-[30px] text-white "></List>
                </div>

             
              <div className="flex items-center max-[880px]:hidden gap-6">
                {userPresent?(
                  <>

                  <div className="flex space-x-2">
                    <button onClick={LogoutFunction}  className="text-white"><LogOut></LogOut></button>
                    <button onClick={LogoutFunction} className="text-white font-bold">Logout</button>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={"/Signup"} className="text-white"><User></User></Link>
                    <Link className="text-white font-bold" href={`/donateuser/${userId}`}>Myprofile </Link>
                  </div>

                  
                 
                  </>
                ):(
                  <>

                  <div className="flex space-x-2">
                    <Link href={"/Signin"} className="text-white"><DoorOpen></DoorOpen></Link>
                    <Link className="text-white font-bold" href={"/Signin"}>Login </Link>
                  </div>

                  <div className="flex space-x-2">
                      <Link href={"/Signup"} className="text-white"><CornerUpRight></CornerUpRight></Link>
                      <Link className="text-white font-bold" href={"/Signup"}>Signup</Link>
                  </div>

                  </>
                )}
                <WalletMultiButton/>
                <WalletDisconnectButton/>
              </div>

              {pressed?(

                <>
                <div className="flex flex-col w-full items-center h-auto bg-black p-2 absolute right-[10px] mt-[300px] space-y-3">
                {userPresent?(
                  <>

                  <div className="flex space-x-2">
                    <button onClick={LogoutFunction}  className="text-white"><LogOut></LogOut></button>
                    <button onClick={LogoutFunction} className="text-white font-bold">Logout</button>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={"/Signup"} className="text-white"><User></User></Link>
                    <Link className="text-white font-bold" href={`/donateuser/${userId}`}>Myprofile </Link>
                  </div>

                  
                 
                  </>
                ):(
                  <>

                  <div className="flex space-x-2">
                    <Link href={"/Signin"} className="text-white"><DoorOpen></DoorOpen></Link>
                    <Link className="text-white font-bold" href={"/Signin"}>Login </Link>
                  </div>

                  <div className="flex space-x-2">
                      <Link href={"/Signup"} className="text-white"><CornerUpRight></CornerUpRight></Link>
                      <Link className="text-white font-bold" href={"/Signup"}>Signup</Link>
                  </div>

                  </>
                )}
                <WalletMultiButton/>
                <WalletDisconnectButton/>
              </div>
                </>

              ):(
                <>
                </>
              )}


            </nav>
          </div>
          <ToastContainer></ToastContainer>
        </>
      )}
    </>
  );
}