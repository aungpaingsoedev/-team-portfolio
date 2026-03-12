"use client";

import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Image from "next/image";

export interface IMember {
  id: number;
  name: string;
  profile_photo: string;
  email: string;
  position: string;
  bio: string;
  social_links: {
    url: string;
    name: string;
  }[];
}

export default function TeamMembers() {
  const { data: members, isPending } = useQuery({
    queryKey: ["members"],
    queryFn: async () => {
      const response = await api.get("members");
      return response?.data?.data;
    },
    staleTime: 5 * 1000,
  });

  if (isPending) {
    return <></>;
  }

  return (
    <div
      className="bg-background py-16 sm:py-24 relative overflow-hidden"
      id="team-members"
    >
      {/* Background animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary-light rounded-full"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-secondary-light rounded-full"
          animate={{ scale: [1, 1.2, 1], rotate: [0, -45, 0] }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Our Team
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Meet the talented individuals behind our success.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 lg:grid-cols-4">
          {members?.map((member: IMember, index: number) => (
            <motion.div
              key={member.name}
              className="border border-border rounded-lg shadow-sm divide-y divide-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
              }}
            >
              <Image
                src={member.profile_photo}
                width={500}
                height={500}
                className="w-[170px] h-[170px] object-cover border rounded-full mx-auto mt-6"
                alt="Profile Photo"
                unoptimized
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-medium text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-muted-foreground text-sm">
                  {member.position}
                </p>
                <p className="mt-4 text-muted-foreground h-[110px]">
                  {member.bio}
                </p>
                <ul className="mt-6 flex justify-center gap-3 my-auto">
                  <li className="hover:text-primary/80 opacity-70 duration-100 transition-all">
                    <a
                      target="_blank"
                      href={member.social_links[0].url}
                      rel="noopener noreferrer"
                    >
                      <Github size={20} />
                    </a>
                  </li>
                  <li className="hover:text-primary/80 opacity-70 duration-100 transition-all">
                    <a
                      target="_blank"
                      href={member.social_links[1].url}
                      rel="noopener noreferrer"
                    >
                      <Linkedin size={20} />
                    </a>
                  </li>
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
