"use client";
import Image from "next/image";
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Main() {
  const [show, setShow] = React.useState(false);
  const [email, setEmail] = React.useState("");

  function handleClick() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      setShow(false);
    } else {
      setShow(true);
    }
  }

  return (
    <main className="flex flex-col items-center pt-10 gap-2 mb-10 ">
      <Image
        className="mb-10"
        src="/logo.svg"
        alt="Logo"
        width={70}
        height={70}
      />
      <h1 className="text-2xl text-gray-400 text-center font-extralight min-[31.2rem]:text-3xl">
        We are launching <span className="text-black font-black">soon!</span>
      </h1>
      <p className="text-[12px] text-gray-600 ">Subscribe and get notified</p>
      <div className=" mt-4 mb-10 flex flex-col items-baseline gap-3 min-[31.2rem]:flex-row">
        <div className="flex flex-col gap-2">
          <input
            className={`text-gray-500 border-1  rounded-4xl py-2 w-72 placeholder:pl-6 ${
              show ? "border-red-600" : "border-blue-200"
            }`}
            type="email"
            name="email"
            placeholder="Your email address..."
            aria-label="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {show && (
            <span className="text-[12px] text-red-500 ml-6">
              Please provide a valid email address
            </span>
          )}
        </div>

        <button
          onClick={handleClick}
          className="bg-blue-500 shadow-md text-white rounded-4xl py-2 w-full text-center cursor-pointer hover:bg-blue-400 hover:shadow-blue-400 min-[31.2rem]:px-10"
          aria-label="Notify Me"
          required
        >
          Notify Me
        </button>
      </div>
      <Image
        className="mb-10 min-[31.2rem]:w-md"
        src="/illustration-dashboard.png"
        alt="illustration dashboard"
        width={350}
        height={100}
      />

      <div className="flex items-center gap-4">
        <a
          href="https://facebook.com"
          aria-label="Facebook"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook className="text-blue-400 text-3xl p-1 shadow-md border-1 border-white rounded-4xl hover:bg-blue-400 hover:text-white" />
        </a>
        <a
          href="https://twitter.com"
          aria-label="Twitter"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTwitter className="text-blue-400 text-3xl p-1 shadow-md border-1 border-white rounded-4xl hover:bg-blue-400 hover:text-white" />
        </a>
        <a
          href="https://instagram.com"
          aria-label="Instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="text-blue-400 text-3xl p-1 shadow-md border-1 border-white rounded-4xl hover:bg-blue-400 hover:text-white" />
        </a>
      </div>
    </main>
  );
}
