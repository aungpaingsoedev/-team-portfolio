"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { Button } from "@/components/ui/button";
import { IArticle } from "@/types";
import ArticleCard from "@/app/articles/_components/article-card";

dayjs.extend(relativeTime);

export default function Articles() {
  const { data: articles, isPending } = useQuery({
    queryKey: ["articles"],
    queryFn: async () => {
      const response = await api.get("/articles?page=1&per_page=4");
      return response?.data?.data;
    },
  });

  if (isPending) {
    return <></>;
  }

  return (
    <div className="py-24 bg-background relative overflow-hidden" id="articles">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/2 -right-1/4 w-1/2 h-1/2 bg-primary-light rounded-full"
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
          className="absolute -bottom-1/2 -left-1/4 w-1/2 h-1/2 bg-secondary-light rounded-full"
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
            Articles
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Insights, thoughts, and knowledge from our team of experts
          </p>
        </motion.div>

        {articles?.data?.length === 0 && (
          <div className="mt-16 text-center text-muted-foreground">
            Coming Soon – We Are Developing Our Publications
          </div>
        )}

        <div className="mt-16">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {articles?.data?.map((article: IArticle) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </dl>
        </div>

        <div
          className={`flex justify-center ${
            articles?.data?.length === 0 ? "hidden" : "mt-8"
          }`}
        >
          <Link href="/articles">
            <Button variant="outline" size="lg">
              Read all articles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
