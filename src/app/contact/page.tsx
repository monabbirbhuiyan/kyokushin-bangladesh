import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const contactItems = [
  {
    label: "Address",
    value:
      "1 (Ground Floor) Bonorupa (বনরূপা), Lake Circus Road, Dhaka, Bangladesh",
  },
  {
    label: "Mobile No",
    value: "+880 1819-276779 / +880 1630 277052",
  },
  {
    label: "Email Address",
    value: "kyokushinent@yahoo.com",
    href: "mailto:kyokushinent@yahoo.com",
  },
  {
    label: "Facebook",
    value: "Kyokushin Bangladesh",
  },
];

const Contact = () => {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_32%),linear-gradient(180deg,#090909_0%,#121212_32%,#171717_100%)] pt-20 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_42%,rgba(255,255,255,0.03))]" />
        <div className="container relative mx-auto px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-rose-300">
              Get In Touch
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Contact
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">
              Reach the Kyokushin Bangladesh branch for training inquiries,
              branch information, and organizational contact.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-stretch">
          <Card className="border-white/10 bg-white/5 py-0 text-white backdrop-blur-sm">
            <CardHeader className="border-b border-white/10 px-6 py-6">
              <CardTitle className="text-2xl font-semibold text-white">
                Branch Information
              </CardTitle>
              <CardDescription className="text-zinc-300">
                Official contact details for IKO Kyokushinkai Bangladesh.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6 px-6 py-6">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-3 block text-lg font-medium text-white transition-colors hover:text-rose-300"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-3 text-lg font-medium leading-8 text-white">
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-white/10 bg-white/5 py-0 text-white backdrop-blur-sm">
            <CardHeader className="border-b border-white/10 px-6 py-6">
              <CardTitle className="text-2xl font-semibold text-white">
                Location Map
              </CardTitle>
              <CardDescription className="text-zinc-300">
                Find the dojo location and surrounding area directly from the
                embedded map.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-0 pb-0">
              <div className="h-95 w-full lg:h-full lg:min-h-135">
                <iframe
                  title="Kyokushin Bangladesh location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7303.889723031824!2d90.3803196761864!3d23.74934557867109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b040ad289f%3A0xe50a369265b9a356!2sKyokushin!5e0!3m2!1sen!2sca!4v1776330540056!5m2!1sen!2sca"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Contact;
