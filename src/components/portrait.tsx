"use client";

import Image from "next/image";
import { useState } from "react";

import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Squircle } from "@/components/squircle";

export function Portrait({ className }: { className?: string }) {
  const [errored, setErrored] = useState(false);

  return (
    <div className={cn("relative w-full max-w-[320px]", className)}>
      <Squircle radius={72} className="relative aspect-[4/5] w-full bg-card">
        {errored ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-card">
            <span className="font-mono text-5xl font-bold text-primary">
              {profile.initials}
            </span>
          </div>
        ) : (
          <Image
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="320px"
            priority
            onError={() => setErrored(true)}
            className="object-cover object-top"
          />
        )}
      </Squircle>
    </div>
  );
}
