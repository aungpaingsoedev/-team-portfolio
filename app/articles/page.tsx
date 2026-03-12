"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IMember } from "@/components/team-members";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import ArticlesPagination from "../_components/pagination";
import { IArticle } from "@/types";
import ArticleCard from "./_components/article-card";

dayjs.extend(relativeTime);

export default function Articles() {
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data: articles, isPending } = useQuery({
    queryKey: ["articles", { searchQuery, page }],
    queryFn: async () => {
      const response = await api.get("/articles", {
        params: { search: searchQuery, page, per_page: 6 },
      });
      return response?.data?.data;
    },
    staleTime: 5000,
  });

  if (isPending) {
    return <></>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="space-y-2 text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Articles
        </h1>
        <p className="text-muted-foreground max-w-[700px] mx-auto">
          Insights, thoughts, and knowledge from our team of experts
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mb-8">
        <div className="relative w-full sm:w-auto sm:min-w-[400px]">
          <div className="flex gap-2">
            <Input
              type="search"
              placeholder="Search articles..."
              className="w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button
              onClick={() => {
                setSearchQuery(search);
                setPage(1);
              }}
            >
              <Search className="left-2.5 top-2.5 h-4 w-4" />
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Articles  */}
      <div className="my-8">
        <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-4 md:gap-y-8">
          {articles?.data?.map((article: IArticle) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </dl>
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <ArticlesPagination
          pagination={articles}
          onPageChange={(page: any) => setPage(page)}
        />
      </div>
    </div>
  );
}
