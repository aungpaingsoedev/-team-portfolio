"use client";

import {
  Zap,
  Layers,
  LaptopMinimal,
  TrendingUp,
  Cloud,
  FolderCode,
  Handshake,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    name: "Web Application Development",
    description:
      "Scalable, responsive web apps built with modern stacks like Laravel, Node.js, Vue.js, React, and Next. E-commerce, LMS, CMS, Digital Health Care, Realtime applications, SaaS solutions, Customization products and enterprise-grade systems.",
    icon: Zap,
  },
  {
    name: "Mobile Application Development",
    description:
      "Cross-platform & native apps for iOS and Android using React Native and Flutter. User-centric design, real-time features, and seamless third-party integrations.",
    icon: Layers,
  },
  {
    name: "Odoo ERP & HR Solutions",
    description:
      "End-to-end Odoo development for ERP, HRMS, and automation tailored to industries like retail, logistics, manufacturing, and services. We provide full ERP implementation, custom module development, and API integrations for seamless workflows. Our solutions cover Sales, POS, Inventory, Accounting, HR, and more—delivered via secure cloud or on-premise deployment.",
    icon: LaptopMinimal,
  },
  {
    name: "DevOps & Cloud Solutions",
    description:
      "End-to-end DevOps pipelines with CI/CD, Docker, Kubernetes, and AWS/GCP/Alibaba/Digital Ocean. Infrastructure automation, monitoring, and scalable cloud architecture.",
    icon: Cloud,
  },
  {
    name: "Custom Software Development",
    description:
      "Bespoke solutions for niche challenges: workflow automation, data analytics, and ERP systems. Legacy system modernization and API-driven integrations.",
    icon: FolderCode,
  },
  {
    name: "Product Development & Licensing",
    description:
      "Build, launch, and scale your own software products with our end-to-end support. White-label solutions and SaaS platforms tailored to your brand.",
    icon: TrendingUp,
  },
];

const partnerships = [
  {
    name: "Long-Term Contracts",
    description:
      "Partner with us for dedicated team support, maintenance, and iterative improvements.",
    icon: Handshake,
  },
  {
    name: "Vendor Collaboration",
    description:
      "Extend your capabilities with our specialized teams for large-scale or niche projects.",
    icon: Users,
  },
];

export default function Services() {
  return (
    <div className="py-20 bg-background relative overflow-hidden" id="services">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/2 -right-1/4 w-1/2 h-1/2 bg-primary-light rounded-full"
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
          className="absolute -bottom-1/2 -left-1/4 w-1/2 h-1/2 bg-secondary-light rounded-full"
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
        <div className="lg:text-center">
          <motion.h2
            className="text-base text-primary font-semibold tracking-wide uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>
          <motion.p
            className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-foreground sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Optimize Your Workflow Effortlessly
          </motion.p>
          <motion.p
            className="mt-4 max-w-2xl text-xl text-muted-foreground lg:mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Unlock a powerful suite of features designed to enhance productivity
            and streamline your business operations with ease.
          </motion.p>
        </div>

        <div className="mt-20">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <dt>
                  <motion.div
                    className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </motion.div>
                  <p className="ml-16 text-lg leading-6 font-medium text-foreground">
                    {service.name}
                  </p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-muted-foreground">
                  {service.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* Partnership Section */}
        <div className="mt-24">
          <div className="lg:text-center">
            <motion.h2
              className="text-base text-primary font-semibold tracking-wide uppercase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Partnership & Collaboration
            </motion.h2>
            <motion.p
              className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-foreground sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Let's Build Something Amazing Together
            </motion.p>
            <motion.p
              className="mt-4 max-w-2xl text-xl text-muted-foreground lg:mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Build, launch, and scale your own software products with our
              end-to-end support. White-label solutions and SaaS platforms
              tailored to your brand.
            </motion.p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {partnerships.map((partnership, index) => (
              <motion.div
                key={partnership.name}
                className="relative bg-muted/50 p-6 rounded-lg border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                    <partnership.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground">
                    {partnership.name}
                  </h3>
                </div>
                <p className="mt-4 text-muted-foreground">
                  {partnership.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
