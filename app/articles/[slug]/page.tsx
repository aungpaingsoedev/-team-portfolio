"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import api from "@/lib/api";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

dayjs.extend(relativeTime);

export default function Article() {
  const { slug } = useParams<{ slug: string }>();

  const { data: article, isLoading } = useQuery({
    queryKey: ["articles"],
    queryFn: async () => {
      const response = await api.get(`/articles/${slug}`);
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
          <Link href="/articles" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all articles
          </Link>
        </Button>
      </div>

      {/* Article header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          {article.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>
              {dayjs(article.created_at).format("MMMM D, YYYY h:mm A")}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{dayjs(article.created_at).fromNow()}</span>
          </div>
        </div>
      </div>

      {/* Featured image */}
      <div className="relative aspect-[16/9] mb-8 rounded-xl overflow-hidden">
        <Image
          src={article.cover_photo || "/placeholder.svg"}
          alt={article.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {/* Author info */}
      <div className="flex items-center justify-between mb-8 p-4 border rounded-lg bg-muted/10">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage
              src={article.author?.profile_photo}
              alt={article.author?.name}
            />
            <AvatarFallback>
              {article.author?.name?.charAt(0) || "A"}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">
              {article.author?.name || "Unknown Author"}
            </p>
            <p className="text-sm text-muted-foreground">
              {article.author?.bio || "No bio available."}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <a href={article.author?.social_links[0]?.url} target="_black">
            <Button variant="outline" size="icon" aria-label="Share article">
              <Github className="h-4 w-4" />
            </Button>
          </a>
          <a href={article.author?.social_links[1]?.url} target="_black">
            <Button variant="outline" size="icon" aria-label="Bookmark article">
              <Linkedin className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </div>

      {/* Article content */}
      <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: article.content || "" }} />
      </article>
    </div>
  );
}
