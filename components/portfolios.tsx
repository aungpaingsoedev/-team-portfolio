"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import Link from "next/link";
import PortfolioCard from "@/app/portfolios/_components/portfolio-card";
import { IPortfolio } from "@/types";

export default function Portfolios() {
  const { data: portfolios, isLoading } = useQuery({
    queryKey: ["portfolios"],
    queryFn: async () => {
      const response = await api.get("/portfolios?page=1&per_page=4");
      return response?.data?.data;
    },
  });

  if (isLoading) {
    return <></>;
  }

  return (
    <div
      className="bg-background py-16 sm:py-24 relative overflow-hidden"
      id="portfolios"
    >
      {/* Add background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary-light rounded-full"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-secondary-light rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -45, 0],
          }}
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
            Portfolios
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Explore creative solutions that transform your business, boost
            productivity, and accelerate growth.
          </p>
        </motion.div>

        {portfolios?.data?.length === 0 && (
          <div className="mt-16 text-center text-muted-foreground">
            Coming Soon – We Are Showcasing Our Creations
          </div>
        )}

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {portfolios?.data?.map((portfolio: IPortfolio) => (
            <PortfolioCard key={portfolio.id} portfolio={portfolio} />
          ))}
        </div>

        <div
          className={`flex justify-center ${
            portfolios?.data?.length === 0 ? "hidden" : "mt-8"
          }`}
        >
          <Link href="/portfolios">
            <Button variant="outline" size="lg">
              Read all portfolios
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
