"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Github,
  Linkedin,
  UserCircle,
} from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import api from "@/lib/api";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";

dayjs.extend(relativeTime);

export default function Article() {
  const { slug } = useParams<{ slug: string }>();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ["portfolios"],
    queryFn: async () => {
      const response = await api.get(`/portfolios/${slug}`);
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">Loading...</div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back button */}
      <div className="mb-8">
        <Button variant="ghost" asChild>
          <Link href="/portfolios" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all portfolios
          </Link>
        </Button>
      </div>

      {/* portfolio header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          {portfolio.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>
              {dayjs(portfolio.created_at).format("MMMM D, YYYY h:mm A")}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{dayjs(portfolio.created_at).fromNow()}</span>
          </div>
        </div>
      </div>

      {/* Featured image */}
      <div className="relative aspect-[16/9] mb-8 rounded-xl overflow-hidden">
        <Image
          src={portfolio.cover_photo || "/placeholder.svg"}
          alt={portfolio.title || "Portfolio alt"}
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      <div className="flex items-center justify-between mb-8 p-4 border rounded-lg bg-muted/10">
        <div className="flex flex-col gap-2 text-sm">
          <span>Client : {portfolio.client_name}</span>
          <span>Category : {portfolio.category}</span>
        </div>
        <div className="flex gap-2">
          <a href={portfolio?.url} target="_black">
            <Button variant="outline" size="icon" aria-label="Share article">
              <ExternalLink />
            </Button>
          </a>
        </div>
      </div>

      <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: portfolio.content || "" }} />
      </article>
    </div>
  );
}
