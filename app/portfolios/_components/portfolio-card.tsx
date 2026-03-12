import Image from "next/image";
import { motion } from "framer-motion";
import { IPortfolio } from "@/types";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PortfolioCard({
  portfolio,
}: {
  portfolio: IPortfolio;
}) {
  return (
    <motion.div
      className="border border-border rounded-lg shadow-sm divide-y divide-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: portfolio.id * 0.1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Image
        src={portfolio.cover_photo ?? "/placeholder.svg"}
        width={500}
        height={500}
        className="w-full h-[300px] object-cover rounded-t-md"
        alt={portfolio.cover_photo ?? "/placeholder.svg"}
        unoptimized
      />
      <div className="p-6">
        <h3 className="text-xl font-medium text-foreground">
          {portfolio.title}
        </h3>
        <div className="mt-3 text-sm flex flex-col gap-1">
          <Badge variant="outline">
            Client : <span>{portfolio.client_name}</span>
          </Badge>
          <Badge variant="outline">
            Category : <span>{portfolio.category}</span>
          </Badge>
        </div>
        <p className="mt-4 opacity-70 text-foreground">
          {portfolio.description}
        </p>
        <div className="flex mt-6 gap-3">
          <Link href={`/portfolios/${portfolio.slug}`} className="w-full">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          <a href={portfolio.url} className="w-full" target="_black">
            <Button className="w-full">Explore</Button>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
