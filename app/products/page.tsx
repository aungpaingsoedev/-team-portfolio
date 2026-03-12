"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ArticlesPagination from "../_components/pagination";
import ProductCard from "./_components/product-card";
import { IProduct } from "@/types";

export default function Products() {
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data: products, isPending } = useQuery({
    queryKey: ["products", { searchQuery, page }],
    queryFn: async () => {
      const response = await api.get("/projects", {
        params: { search: searchQuery, page, per_page: 6 },
      });
      return response?.data?.data;
    },
  });

  if (isPending) {
    return <></>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="space-y-2 text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Our Products
        </h1>
        <p className="text-muted-foreground max-w-[700px] mx-auto">
          Discover innovative products designed to elevate your business,
          enhance efficiency, and drive success.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mb-8">
        <div className="relative w-full sm:w-auto sm:min-w-[400px]">
          <div className="flex gap-2">
            <Input
              type="search"
              placeholder="Search products..."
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

      {/* Products  */}
      {products?.data?.length === 0 && (
        <div className="mt-16 text-center text-xl text-muted-foreground">
          Coming Soon – We Are Developing Our Innovations
        </div>
      )}

      <div className="my-8">
        <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-8">
          {products?.data?.map((product: IProduct) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </dl>
      </div>

      {/* Pagination */}
      <div
        className={`mt-8 flex justify-center ${
          products?.data?.length === 0 && "hidden"
        }`}
      >
        <ArticlesPagination
          pagination={products}
          onPageChange={(page: any) => setPage(page)}
        />
      </div>
    </div>
  );
}
