"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const slides = [
  "/assets/info/dojo.jpg",
  "/assets/info/dojo2.jpg",
  "/assets/info/summercamp.jpg",
];

const feeBreakdown = [
  { item: "Monthly Fee", amount: "Tk. 2,000/-" },
  { item: "One Set Karate Uniform (Dogi)", amount: "Tk. 2,000/-" },
  { item: "Registration", amount: "Tk. 3,000/-" },
  { item: "Total", amount: "Tk. 7,000/-", highlight: true },
];

const requiredDocuments = [
  "3 copies of passport-size photo",
  "Identity documents (copy of NID or Birth Certificate)",
  "Documents related to your current profession",
  "Current residence document (any utility bill or rent receipt copy)",
  "Documents related to your permanent address",
  "For underage students: parent NID copy with signature and one passport-size photo",
];

function HeroSlider() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setIndex((p) => (p + 1) % slides.length),
      4000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index]}
            alt="hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/55" />
        </motion.div>
      </AnimatePresence>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-linear-to-b from-white to-white/60 bg-clip-text text-center text-6xl font-bold tracking-tight text-transparent md:text-8xl"
        >
          Admission
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 max-w-xl text-center text-sm text-white/80 md:text-lg"
        >
          Rules &amp; requirements for Bangladesh Kyokushin Karate Association
        </motion.p>
      </div>
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2 bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}

const Admission = () => {
  return (
    <div className="flex w-full flex-col">
      <HeroSlider />
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
            Admission Rules &amp; Requirements
          </h2>
          <p className="mt-3 text-zinc-500">
            Everything you need to know before joining IKO Kyokushin Bangladesh.
          </p>
        </div>
        {/* Admission fee — full width */}
        <Card className="mb-6 overflow-hidden">
          <CardHeader className="bg-rose-800 px-6 py-5">
            <CardTitle className="text-xl font-bold text-white">
              Admission Fee
            </CardTitle>
            <CardDescription className="text-rose-200">
              One-time at enrollment
            </CardDescription>
          </CardHeader>
          <div className="divide-y divide-zinc-100 px-6 py-4">
            {feeBreakdown.map((fee) => (
              <div
                key={fee.item}
                className={`flex items-center justify-between py-3 text-sm ${fee.highlight ? "font-bold text-rose-700" : "text-zinc-700"}`}
              >
                <span>{fee.item}</span>
                <span>{fee.amount}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Study book + Dogi + Yearly reg — three cards in a row */}
        <div className="mb-12 grid gap-4 md:grid-cols-3">
          <Card className="overflow-hidden">
            <div className="px-4 pt-4">
              <div className="relative w-full overflow-hidden rounded-lg bg-zinc-50">
                <Image
                  src="/assets/info/book-poster-web.jpg"
                  alt="Study book"
                  width={400}
                  height={500}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Study Book
              </p>
              <p className="mt-1 font-bold text-zinc-800">Tk. 1,000/-</p>
              <p className="mt-1 text-sm text-zinc-500">
                Sold separately from the admission fee.
              </p>
            </div>
          </Card>
          <Card className="overflow-hidden">
            <div className="px-4 pt-4">
              <div className="relative w-full overflow-hidden rounded-lg bg-zinc-50">
                <Image
                  src="/assets/info/dogi.jpg"
                  alt="Karate Dogi"
                  width={400}
                  height={500}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Karate Dogi
              </p>
              <p className="mt-1 font-bold text-zinc-800">Included</p>
              <p className="mt-1 text-sm text-zinc-500">
                One set of karate uniform provided upon enrollment.
              </p>
            </div>
          </Card>
          <Card className="flex flex-col justify-center px-5 py-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Yearly Registration
            </p>
            <p className="mt-2 text-2xl font-extrabold text-zinc-800">
              Tk. 2,000/-
            </p>
            <p className="mt-1 text-sm text-zinc-500">per year</p>
            <p className="mt-3 text-sm text-zinc-500">
              Exempt for lifetime students.
            </p>
          </Card>
        </div>
        <Separator className="my-10" />
        <div>
          <h3 className="mb-6 text-2xl font-bold text-zinc-900">
            Required Documents
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {requiredDocuments.map((doc, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700">
                  {i + 1}
                </span>
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Admission;
