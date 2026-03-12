import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IArticle } from "@/types";
import dayjs from "dayjs";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({ article }: { article: IArticle }) {
  return (
    <motion.div
      key={article.title}
      className="border border-border rounded-sm shadow-sm divide-y divide-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: article.id * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="overflow-hidden flex flex-col h-full transition-all duration-200 hover:shadow-md">
        <Link
          href={`/articles/${article.slug}`}
          className="block overflow-hidden relative aspect-[16/9]"
        >
          <Image
            src={article.cover_photo || "/placeholder.svg"}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            unoptimized
          />
        </Link>
        <div className="p-4 pb-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {dayjs(article.created_at).format("MMMM D, YYYY h:mm A")}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{dayjs(article.created_at).fromNow()}</span>
            </div>
          </div>
          <Link href={`/articles/${article.slug}`} className="hover:underline">
            <h3 className="font-semibold text-xl line-clamp-2 mb-2">
              {article.title}
            </h3>
          </Link>
        </div>
        <div className="p-4 pt-2 flex-grow">
          <p className="text-muted-foreground line-clamp-3 mb-4">
            {article.description}
          </p>
        </div>
        <div className="p-4 pt-0 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-10 w-10 border">
              <AvatarImage
                src={article.author?.profile_photo}
                alt={article.author?.name}
              />
              <AvatarFallback>{article.author?.email}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">
                {article.author?.name}
              </span>
              <span className="text-sm">{article.author?.email}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
