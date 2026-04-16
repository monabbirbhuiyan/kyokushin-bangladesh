import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DotPattern from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const advisors = [
  {
    name: "Md. Shahjahan Bhuiyan",
    role: "Managing Director",
    org: "Fashion Makers Ltd.",
    img: "/assets/boa/shahjahan-bhuiyan.jpg",
  },
  {
    name: "Shawkat Hossain",
    role: "Managing Director",
    org: "BD Venture Ltd.",
    img: "/assets/boa/shawkat-hossain.jpg",
  },
  {
    name: "Bobby Hajjaj",
    role: "Professor",
    org: "North South University",
    img: "/assets/boa/bobby-hajjaz.jpg",
  },
  {
    name: "Dr. Rashed Mohammad Khan",
    role: "Professor and Head of Dermatology",
    org: "Dhaka Medical College",
    img: "/assets/boa/dr-popel.jpg",
  },
  {
    name: "Fatema Tuz Zohra",
    role: "Artist",
    org: "",
    img: "/assets/boa/fatema-tuz-zohora.jpg",
  },
];

const BoardOfAdvisors = () => {
  return (
    <div className="flex w-full flex-col">
      <div className="relative flex h-175 w-full flex-col items-center justify-center overflow-hidden bg-black md:shadow-xl">
        <p className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
          Board of Advisors
        </p>
        <DotPattern
          className={cn(
            "mask-[radial-gradient(300px_circle_at_center,white,transparent)] mt-8",
          )}
          height={10}
          width={10}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-14 sm:px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {advisors.map((advisor) => (
          <Card key={advisor.name} className="overflow-hidden">
            <div className="px-6 pt-6">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-lg">
                <Image
                  src={advisor.img}
                  fill
                  alt={advisor.name}
                  className="object-cover"
                />
              </div>
            </div>
            <CardHeader className="px-6 py-5">
              <CardTitle className="text-lg font-bold text-neutral-800 dark:text-white">
                {advisor.name}
              </CardTitle>
              <CardDescription>{advisor.role}</CardDescription>
              {advisor.org && (
                <CardDescription className="text-xs">
                  {advisor.org}
                </CardDescription>
              )}
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BoardOfAdvisors;
