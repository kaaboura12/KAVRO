"use client";

import { useI18n } from "@/providers/I18nProvider";

const REPEAT_COUNT = 4;

export function AnnouncementBar() {
  const { dict } = useI18n();

  const renderTrack = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {Array.from({ length: REPEAT_COUNT }).map((_, index) => (
        <span
          key={index}
          className="inline-flex items-center whitespace-nowrap font-mono text-label-sm uppercase tracking-wider px-gutter-lg"
        >
          <span>{dict.announcement}</span>
          <span
            className="ms-gutter-xl text-on-primary/60"
            aria-hidden="true"
          >
            ·
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-container bg-primary text-on-primary border-b border-outline-variant overflow-hidden py-gutter-sm"
      role="region"
      aria-label="Store announcements"
    >
      <div className="animate-kavro-marquee">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
