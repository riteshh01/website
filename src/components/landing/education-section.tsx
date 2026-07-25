"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { education, type EducationItem } from "@/config/education";

function EducationCard({ item, delay }: { item: EducationItem; delay: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="animate-in-up-on-view rounded-2xl border border-border bg-card/60 p-5"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="group/card flex flex-row flex-nowrap items-start justify-between gap-4">
        {item.logo && !imgError && (
          <div className="mt-1 shrink-0 overflow-hidden rounded-md border border-border bg-card">
            <Image 
              src={item.logo} 
              alt={`${item.school} Logo`} 
              width={48} 
              height={48} 
              className="object-cover" 
              onError={() => setImgError(true)}
            />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold sm:text-2xl">{item.school}</h3>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <p className="text-base text-secondary">{item.degree}</p>
            {item.grade && (
              <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wider text-secondary">
                {item.grade}
              </span>
            )}
          </div>
        </div>
        <div className="flex min-w-[96px] shrink-0 flex-col text-right text-sm text-secondary md:min-w-[150px]">
          <p>{item.period}</p>
        </div>
      </div>
    </div>
  );
}

export function EducationSection({ limit }: { limit?: number }) {
  const items = limit ? education.slice(0, limit) : education;

  return (
    <Container>
      <SectionHeading title="Education" uppercase />
      <div className="flex flex-col gap-5">
        {items.map((item, index) => (
          <EducationCard key={item.school} item={item} delay={(index + 1) * 0.05} />
        ))}
      </div>
    </Container>
  );
}
