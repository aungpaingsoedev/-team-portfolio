import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IProduct } from "@/types";

export default function ProductCard({ product }: { product: IProduct }) {
  return (
    <motion.div
      className="border border-border rounded-lg shadow-sm divide-y divide-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: product.id * 0.1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Image
        src={product.cover_photo ?? "/placeholder.svg"}
        width={500}
        height={500}
        className="w-full h-[300px] object-cover  rounded-t-md"
        alt={product.cover_photo ?? "/placeholder.svg"}
        unoptimized
      />
      <div className="p-6">
        <h3 className="text-xl font-medium text-foreground">{product.title}</h3>
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              Category : <span>{product.category}</span>
            </Badge>
          </div>
        </div>
        <p className="mt-4 opacity-70 text-foreground">{product.description}</p>
        <div className="flex mt-6 gap-3">
          <Link href={`/products/${product.slug}`} className="w-full">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          <a href={product.url} className="w-full" target="_black">
            <Button className="w-full">Explore</Button>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
