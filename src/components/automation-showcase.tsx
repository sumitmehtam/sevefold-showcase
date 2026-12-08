"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { automationSteps } from "@/lib/data";

export function AutomationShowcase() {
  const lastIndex = automationSteps.length - 1;

  return (
    <section className="dark-mesh overflow-hidden py-24 text-white">
      <div className="section-shell">
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
              AI Automation, end to end
            </p>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-5xl">
              From Patient Inquiry to Google Review, We Handle It All
            </h2>
            <p className="text-pretty text-base leading-7 text-blue-100 sm:text-lg">
              One automated workflow takes every new patient from first message to five-star
              review, so your front desk can focus on the patients in front of them.
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-6">
          {automationSteps.map((step, index) => (
            <motion.li
              key={step.label}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div
                className={[
                  "flex h-full flex-col rounded-lg border p-6 shadow-2xl backdrop-blur",
                  index === 0 || index === lastIndex
                    ? "border-emerald-300/30 bg-emerald-400/[0.12]"
                    : "border-white/10 bg-white/10",
                ].join(" ")}
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-md bg-white/[0.12] text-blue-200">
                    <step.icon className="size-5" />
                  </div>
                  <span className="text-sm font-semibold text-blue-200/80">
                    {index === 0 ? "Start" : index === lastIndex ? "Done" : `Step ${index + 1}`}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.description}</p>
              </div>

              {index < lastIndex ? (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="mx-auto mt-4 size-5 text-blue-300/70 md:hidden"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className={[
                      "absolute -right-[1.85rem] top-1/2 hidden size-5 -translate-y-1/2 text-blue-300/70",
                      index % 3 === 2 ? "" : "lg:block",
                    ].join(" ")}
                  />
                </>
              ) : null}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
