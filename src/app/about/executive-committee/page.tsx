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

const president = {
  name: "Dr. Iftekhar Ahmed Chowdhury",
  role: "President",
  org: "Diplomat and Educator",
  detail:
    "Former Advisor, Ministry of Foreign Affairs, Caretaker Government of Bangladesh",
  img: "/assets/ec/dr-iftekhar-ahmed-chowdhury.jpg",
};

const members = [
  {
    name: "Md. Shakawat Hossain Mamun",
    role: "Vice-President",
    org: "Vice Chairman, Bhaiya Group of Industries Dhaka, Bangladesh",
    img: "/assets/ec/mamun.jpg",
  },
  {
    name: "Mohammad Abdul Quadir",
    role: "Vice-President",
    org: "Former General Secretary, Bangladesh Judo Federation",
    img: "/assets/ec/quadir.jpg",
  },
  {
    name: "Tofazzal Hossain Bhuiyan",
    role: "Vice-President",
    org: "Head of Bangladesh Operations, Servier Pharmaceuticals",
    img: "/assets/ec/pintu.jpg",
  },
  {
    name: "Monir Ahmed Bhuiyan",
    role: "General Secretary",
    org: "Branch Chief, IKO Kyokushin Bangladesh",
    img: "/assets/ec/monir-bhuiyan.jpg",
  },
  {
    name: "Arifur Rahman",
    role: "Joint Secretary",
    org: "Branch Chief, IKO Kyokushin Bangladesh",
    img: "/assets/ec/arifur-rahman.jpg",
  },
  {
    name: "Ahsan Habib",
    role: "Joint Secretary",
    org: "Asst. General Manager, Premier Cement Mills",
    img: "/assets/ec/habib.jpg",
  },
  {
    name: "Farhadul Haque",
    role: "Treasurer",
    org: "Chairman, Hanasan Art Gallery",
    img: "/assets/ec/farhadul-haque.jpg",
  },
  {
    name: "Shahariyajjaman Sumon",
    role: "Member",
    org: "Instructor, IKO Kyokushin BD — Haluaghat Branch",
    img: "/assets/ec/sumon.jpg",
  },
  {
    name: "Mathew Ricky Gomes",
    role: "Member",
    org: "Teacher",
    img: "/assets/ec/ricky.jpg",
  },
  {
    name: "Obaidur Rahman",
    role: "Member",
    org: "Instructor, IKO Kyokushin BD — DOHS Mohakhali Branch",
    img: "/assets/ec/obaidur.jpg",
  },
  {
    name: "Shrabosti Das",
    role: "Member",
    org: "Architect",
    img: "/assets/ec/srabosti-das.jpg",
  },
  {
    name: "Raisa Sharmin Choudhury",
    role: "Member",
    org: "Senior Program Manager, Tech, ShopUp",
    img: "/assets/ec/raisa-choudhury.jpg",
  },
];

function MemberCard({
  name,
  role,
  org,
  img,
}: {
  name: string;
  role: string;
  org: string;
  img: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="px-6 pt-6">
        <div className="relative aspect-4/5 w-full overflow-hidden rounded-lg">
          <Image src={img} fill alt={name} className="object-cover" />
        </div>
      </div>
      <CardHeader className="px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
          {role}
        </p>
        <CardTitle className="text-lg font-bold text-neutral-800 dark:text-white">
          {name}
        </CardTitle>
        {org && <CardDescription className="text-sm">{org}</CardDescription>}
      </CardHeader>
    </Card>
  );
}

const ExecutiveCommittee = () => {
  return (
    <div className="flex w-full flex-col">
      <div className="relative flex h-175 w-full flex-col items-center justify-center overflow-hidden bg-black md:shadow-xl">
        <p className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
          Executive Committee
        </p>
        <DotPattern
          className={cn(
            "mask-[radial-gradient(300px_circle_at_center,white,transparent)] mt-8",
          )}
          height={10}
          width={10}
        />
      </div>

      {/* President — centered solo card */}
      <div className="mx-auto w-full max-w-sm px-4 py-14 sm:max-w-md">
        <MemberCard
          name={president.name}
          role={president.role}
          org={president.detail}
          img={president.img}
        />
      </div>

      {/* Rest of the committee */}
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 pb-14 sm:px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {members.map((m) => (
          <MemberCard key={m.name} {...m} />
        ))}
      </div>
    </div>
  );
};

export default ExecutiveCommittee;
