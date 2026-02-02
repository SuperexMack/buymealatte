"use client";

import PixelBlast from "@/components/PixelBlast";
import Link from "next/link";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [loadingWhileRegister, setLoadingWhileRegister] = useState(false);

  const RegisterUser = () => {
    if (!username || !password || !walletAddress) {
      toast.error("Please fill all fields!");
      return;
    }

    setLoadingWhileRegister(true);
    fetch("http://localhost:4000/v1/users/createUser", {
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
        setLoadingWhileRegister(false);
        setTimeout(() => toast.success(data.msg), 500);
        localStorage.setItem("Authorization", "Bearer " + data.token);
        setTimeout(() => router.push("/"), 2500);
      })
      .catch((error) => {
        setLoadingWhileRegister(false);
        toast.error("Something went wrong");
        console.error("Error while registering user: ", error);
      });
  };

  return (
    <>
      {loadingWhileRegister ? (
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
              Sign Up
            </h1>
            <p className="text-white/80 text-sm md:text-base mb-4 text-center">
              Create your account to enjoy our services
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
                  {" "}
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
                  {" "}
                  Password{" "}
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
                  href="/Signin"
                  className="text-purple-300 text-sm md:text-base hover:underline"
                >
                  Already have an account? Login
                </Link>
              </div>

              <button
                onClick={RegisterUser}
                className="mt-5 bg-purple-600 hover:bg-purple-700 transition-all text-white font-bold py-2 md:py-3 rounded-lg border border-white/20"
              >
                {" "}
                Sign Up{" "}
              </button>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
    </>
  );
}
