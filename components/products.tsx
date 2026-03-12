"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import Link from "next/link";
import { IProduct } from "@/types";
import ProductCard from "@/app/products/_components/product-card";

export default function Products() {
  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await api.get("/projects?page=1&per_page=4");
      return response?.data?.data;
    },
  });

  if (isLoading) {
    return <></>;
  }

  return (
    <div
      className="bg-background py-16 sm:py-24 relative overflow-hidden"
      id="products"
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
            Our Products
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Discover innovative products designed to elevate your business,
            enhance efficiency, and drive success.
          </p>
        </motion.div>

        {products?.data?.length === 0 && (
          <div className="mt-16 text-center">
            Coming Soon – We Are Developing Our Innovations
          </div>
        )}

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {products?.data?.map((product: IProduct) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div
          className={`flex justify-center ${
            products?.data?.length === 0 ? "hidden" : "mt-8"
          }`}
        >
          <Link href="/products">
            <Button variant="outline" size="lg">
              Read all products
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
