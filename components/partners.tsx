"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Partner {
  id: number;
  name: string;
  logo: string;
}

const partners: Partner[] = [
  {
    id: 1,
    name: "Adobe",
    logo: "/logos/adobe-logo.svg",
  },
  {
    id: 2,
    name: "Loom",
    logo: "/logos/loom-logo.svg",
  },
  {
    id: 3,
    name: "Google Analytics",
    logo: "/logos/google-analytics-logo.svg",
  },
  {
    id: 4,
    name: "Spotify",
    logo: "/logos/spotify-logo.svg",
  },
  {
    id: 5,
    name: "Dropbox",
    logo: "/logos/dropbox-logo.svg",
  },
  {
    id: 6,
    name: "Slack",
    logo: "/logos/slack-logo.svg",
  },
  {
    id: 7,
    name: "Microsoft",
    logo: "/logos/microsoft-logo.svg",
  },
];

export default function Partners() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Update current slide index
  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  // Auto-slide functionality
  useEffect(() => {
    if (!api || isPaused) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000); // Slide every 4 seconds

    return () => clearInterval(interval);
  }, [api, isPaused]);

  // Scroll to specific slide
  const scrollToIndex = useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api]
  );

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <div
      className="bg-background py-16 sm:py-24 relative overflow-hidden"
      id="partners"
    >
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
            Our Partners
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Trusted by leading companies around the world
          </p>
        </motion.div>

        <div
          className="relative mt-16"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
              duration: 1000,
            }}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent>
              {partners.map((partner, index) => (
                <CarouselItem
                  key={partner.id}
                  className="pl-4 md:basis-1/3 lg:basis-1/5"
                >
                  <motion.div
                    className="h-full flex items-center justify-center py-8 px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="group flex items-center gap-3 cursor-pointer">
                      <div className="w-[70px] flex-shrink-0">
                        <Image
                          src={
                            partner.logo ||
                            `/placeholder.svg?height=60&text=${
                              partner.name || "/placeholder.svg"
                            }`
                          }
                          alt={partner.name}
                          width={180}
                          height={60}
                          className="object-contain h-12 w-full filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                      <span className="font-bold text-gray-400 dark:group-hover:text-white group-hover:text-gray-600 transition-colors duration-300">
                        {partner.name}
                      </span>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  current === index ? "w-6 bg-primary" : "w-2 bg-gray-300"
                )}
                onClick={() => scrollToIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
