"use client";

import PixelBlast from "@/components/PixelBlast";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";

export default function Signin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [loadingWhileLogin, setLoadingWhileLogin] = useState(false);

  const createLogin = () => {
    if (!username || !password || !walletAddress) {
      toast.error("Please fill all fields!");
      return;
    }

    setLoadingWhileLogin(true);
    fetch("http://localhost:4000/v1/users/getbackuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
        walletAddress,
      }),
    })
      .then((respone) => respone.json())
      .then((data) => {
        setLoadingWhileLogin(false);
        toast.success(data.msg);
        localStorage.setItem("Authorization", "Bearer " + data.token);
        setTimeout(() => router.push("/"), 2500);
      })
      .catch((error) => {
        setLoadingWhileLogin(false);
        toast.error("Something went wrong");
        console.error("Error while login user: ", error);
      });
  };

  return (
    <>
      {loadingWhileLogin ? (
        <div className="w-full h-screen bg-black flex flex-col space-y-4 items-center justify-center">
          <div className="w-[70px] h-[70px] md:w-[100px] md:h-[100px] rounded-full border-4 border-t-black border-purple-700 animate-spin"></div>
          <p className="text-white text-[22px] md:text-[30px] font-bold">
            Loading...
          </p>
        </div>
      ) : (
        <div className="relative flex items-center justify-center w-full h-screen bg-black overflow-hidden">
          <PixelBlast
            variant="circle"
            pixelSize={6}
            color="#B19EEF"
            patternScale={3}
            patternDensity={1.2}
            pixelSizeJitter={0.5}
            enableRipples
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.6}
            edgeFade={0.25}
            transparent
          />

          <div className="absolute w-[90%] max-w-[480px] md:max-w-[500px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl p-6 md:p-8 flex flex-col items-center">
            <h1 className="text-white font-bold text-2xl md:text-3xl mb-2 text-center">
              Sign In
            </h1>
            <p className="text-white/80 text-sm md:text-base mb-4 text-center">
              Login to your account and continue your journey
            </p>

            <div className="w-full flex flex-col space-y-3">
              <div className="flex flex-col">
                <label className="text-white font-semibold text-sm md:text-base mb-1">
                  Username
                </label>
                <input
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-white p-2 rounded-md border border-white/30 bg-transparent focus:border-purple-400 outline-none text-sm"
                  placeholder="msatosan@123"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-semibold text-sm md:text-base mb-1">
                  Wallet Address
                </label>
                <input
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="text-white p-2 rounded-md border border-white/30 bg-transparent focus:border-purple-400 outline-none text-sm"
                  placeholder="8e5665h......"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-semibold text-sm md:text-base mb-1">
                  Password
                </label>
                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-white p-2 rounded-md border border-white/30 bg-transparent focus:border-purple-400 outline-none text-sm"
                  placeholder="password123"
                />
              </div>

               <div className="flex flex-col">
                <label className="text-white font-semibold text-sm md:text-base mb-1">
                  Re-Enter Password
                </label>
                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-white p-2 rounded-md border border-white/30 bg-transparent focus:border-purple-400 outline-none text-sm"
                  placeholder="password123"
                />
              </div>

              <div className="flex items-center justify-center mt-3">
                <Link
                  href="/Signup"
                  className="text-purple-300 text-sm md:text-base hover:underline"
                >
                  Don't have an account? Sign Up
                </Link>
              </div>

              <button
                onClick={createLogin}
                className="mt-5 bg-purple-600 hover:bg-purple-700 transition-all text-white font-bold py-2 md:py-3 rounded-lg border border-white/20"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
    </>
  );
}
