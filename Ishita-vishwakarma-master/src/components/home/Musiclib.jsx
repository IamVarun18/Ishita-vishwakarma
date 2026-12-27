"use client";

import React from "react";
import Link from "next/link";
import FadeIn from "@/components/global/FadeIn";

const stats = [
  { value: "42+", label: "Songs Released" },
  { value: "35+", label: "Awards Earned" },
  { value: "6+", label: "Reality Shows" },
];

const Musiclib = () => {
  return (
    <div
      className="relative min-h-screen w-full bg-[url('https://images.unsplash.com/photo-1606219411833-8abd2f112b50?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-center bg-cover px-6 lg:px-[10%] lg:gap-x-40 flex
     lg:flex-row flex-col justify-center lg:items-center gap-y-8 lg:gap-y-0 py-16 lg:py-0"
    >
      {stats.map((stat, i) => (
        <FadeIn key={stat.label} delay={i * 120}>
          <div className='lg:basis-1/3 rounded-[10%] w-full max-w-xs mx-auto lg:mx-0 lg:w-auto h-36 lg:h-[40vh] lg:min-w-[220px] bg-pink flex flex-col justify-center items-center lg:gap-3 gap-2'>
            <h1 className='lg:text-8xl text-5xl font-semibold text-red'>{stat.value}</h1>
            <h2 className='lg:text-3xl text-xl'>{stat.label}</h2>
            <div className='w-12 h-0.5 bg-red rounded-full mt-1' />
          </div>
        </FadeIn>
      ))}

      <Link href="/music" className="lg:absolute lg:bottom-10 lg:left-1/2 lg:transform lg:-translate-x-1/2 mt-4 lg:mt-0">
        <button className="w-full lg:w-auto rounded-xl bg-red px-5 py-3 text-lg text-white active:bg-opacity-80 transition-opacity">
          Open Music Library
        </button>
      </Link>
    </div>
  );
};

export default Musiclib;
