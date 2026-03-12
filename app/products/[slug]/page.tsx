"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ExternalLink } from "lucide-react";
import Image from "next/image";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import api from "@/lib/api";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

dayjs.extend(relativeTime);

export default function Product() {
  const { slug } = useParams<{ slug: string }>();

  const { data: product, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await api.get(`/projects/${slug}`);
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
          <Link href="/products" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all products
          </Link>
        </Button>
      </div>

      {/* product header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          {product.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>
              {dayjs(product.created_at).format("MMMM D, YYYY h:mm A")}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{dayjs(product.created_at).fromNow()}</span>
          </div>
        </div>
      </div>

      {/* Featured image */}
      <div className="relative aspect-[16/9] mb-8 rounded-xl overflow-hidden">
        <Image
          src={product.cover_photo || "/placeholder.svg"}
          alt={product.title || "Product Alt"}
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      <div className="flex items-center justify-between mb-8 p-4 border rounded-lg bg-muted/10">
        <div className="flex items-center gap-2 text-sm">
          Category : {product.category}
        </div>
        <div className="flex gap-2">
          <a href={product?.url} target="_black">
            <Button variant="outline" size="icon" aria-label="Share article">
              <ExternalLink />
            </Button>
          </a>
        </div>
      </div>

      {/* Content */}
      <article className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: product.content || "" }} />
      </article>
    </div>
  );
}
