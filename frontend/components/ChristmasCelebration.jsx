"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HiPause, HiPlay, HiSparkles, HiX } from "react-icons/hi";
import { COMPANY_INFO } from "@/lib/constants";

const SNOWFLAKES = [
  { id: 1, left: "2%", size: 12, duration: "11s", delay: "-2s", sway: "22px", opacity: 0.75, char: "❄" },
  { id: 2, left: "6%", size: 7, duration: "14s", delay: "-7s", sway: "-18px", opacity: 0.6, char: "•" },
  { id: 3, left: "10%", size: 14, duration: "13s", delay: "-4s", sway: "28px", opacity: 0.8, char: "❅" },
  { id: 4, left: "14%", size: 6, duration: "10s", delay: "-1s", sway: "-24px", opacity: 0.55, char: "•" },
  { id: 5, left: "18%", size: 11, duration: "15s", delay: "-9s", sway: "18px", opacity: 0.7, char: "✦" },
  { id: 6, left: "22%", size: 8, duration: "12s", delay: "-5s", sway: "-20px", opacity: 0.65, char: "•" },
  { id: 7, left: "26%", size: 15, duration: "16s", delay: "-11s", sway: "30px", opacity: 0.8, char: "❄" },
  { id: 8, left: "30%", size: 7, duration: "11s", delay: "-3s", sway: "-15px", opacity: 0.6, char: "•" },
  { id: 9, left: "35%", size: 12, duration: "13.5s", delay: "-8s", sway: "24px", opacity: 0.75, char: "❅" },
  { id: 10, left: "39%", size: 6, duration: "9.5s", delay: "-6s", sway: "-22px", opacity: 0.5, char: "•" },
  { id: 11, left: "43%", size: 13, duration: "14.5s", delay: "-10s", sway: "26px", opacity: 0.8, char: "❄" },
  { id: 12, left: "47%", size: 8, duration: "12.5s", delay: "-2.5s", sway: "-19px", opacity: 0.6, char: "•" },
  { id: 13, left: "51%", size: 11, duration: "15.5s", delay: "-12s", sway: "20px", opacity: 0.7, char: "✦" },
  { id: 14, left: "55%", size: 7, duration: "10.5s", delay: "-4.5s", sway: "-26px", opacity: 0.55, char: "•" },
  { id: 15, left: "59%", size: 14, duration: "13s", delay: "-7.5s", sway: "25px", opacity: 0.85, char: "❅" },
  { id: 16, left: "63%", size: 6, duration: "11.5s", delay: "-1.5s", sway: "-18px", opacity: 0.55, char: "•" },
  { id: 17, left: "67%", size: 12, duration: "14s", delay: "-9.5s", sway: "22px", opacity: 0.75, char: "❄" },
  { id: 18, left: "71%", size: 8, duration: "12s", delay: "-5.5s", sway: "-24px", opacity: 0.65, char: "•" },
  { id: 19, left: "75%", size: 13, duration: "16s", delay: "-13s", sway: "18px", opacity: 0.8, char: "❅" },
  { id: 20, left: "79%", size: 7, duration: "10.5s", delay: "-3.5s", sway: "-16px", opacity: 0.6, char: "•" },
  { id: 21, left: "83%", size: 15, duration: "14.5s", delay: "-6.5s", sway: "24px", opacity: 0.8, char: "❄" },
  { id: 22, left: "87%", size: 6, duration: "11.5s", delay: "-8.5s", sway: "-20px", opacity: 0.55, char: "•" },
  { id: 23, left: "91%", size: 11, duration: "13.5s", delay: "-2.2s", sway: "19px", opacity: 0.7, char: "✦" },
  { id: 24, left: "94%", size: 14, duration: "15.5s", delay: "-10.5s", sway: "-25px", opacity: 0.8, char: "❅" },
  { id: 25, left: "97%", size: 7, duration: "10s", delay: "-4.2s", sway: "15px", opacity: 0.6, char: "•" },
  { id: 26, left: "20%", size: 10, duration: "17s", delay: "-14s", sway: "32px", opacity: 0.45, char: "❄" },
  { id: 27, left: "50%", size: 10, duration: "16.5s", delay: "-5.8s", sway: "-30px", opacity: 0.45, char: "❅" },
  { id: 28, left: "81%", size: 10, duration: "15.8s", delay: "-11.2s", sway: "28px", opacity: 0.45, char: "❄" },
];

const FAIRY_LIGHTS = [
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.75)", duration: "3.4s", delay: "0s" },
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.75)", duration: "4.1s", delay: "0.4s" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.75)", duration: "3.8s", delay: "0.8s" },
  { color: "#ffffff", glow: "rgba(255, 255, 255, 0.75)", duration: "4.4s", delay: "1.2s" },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.75)", duration: "3.6s", delay: "0.2s" },
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.75)", duration: "4.2s", delay: "0.9s" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.75)", duration: "3.5s", delay: "1.5s" },
  { color: "#ffffff", glow: "rgba(255, 255, 255, 0.75)", duration: "4.0s", delay: "0.6s" },
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.75)", duration: "3.7s", delay: "1.1s" },
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.75)", duration: "4.3s", delay: "0.3s" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.75)", duration: "3.9s", delay: "1.4s" },
  { color: "#ffffff", glow: "rgba(255, 255, 255, 0.75)", duration: "4.5s", delay: "0.7s" },
];

const TWINKLE_STARS = [
  { id: 1, left: "5%", top: "18%", size: 12, duration: "3.2s", delay: "0s" },
  { id: 2, left: "14%", top: "70%", size: 9, duration: "4.1s", delay: "0.7s" },
  { id: 3, left: "26%", top: "24%", size: 14, duration: "3.6s", delay: "1.2s" },
  { id: 4, left: "41%", top: "74%", size: 10, duration: "4.5s", delay: "0.4s" },
  { id: 5, left: "56%", top: "20%", size: 13, duration: "3.4s", delay: "1.6s" },
  { id: 6, left: "71%", top: "68%", size: 11, duration: "4.2s", delay: "0.9s" },
  { id: 7, left: "84%", top: "22%", size: 15, duration: "3.9s", delay: "1.4s" },
  { id: 8, left: "94%", top: "72%", size: 10, duration: "4.3s", delay: "0.3s" },
];

const CARD_STARS = [
  { id: 1, left: "10%", top: "14%", size: 15, duration: "3.1s", delay: "0.1s" },
  { id: 2, left: "24%", top: "9%", size: 11, duration: "4.0s", delay: "0.8s" },
  { id: 3, left: "74%", top: "10%", size: 13, duration: "3.5s", delay: "0.4s" },
  { id: 4, left: "88%", top: "18%", size: 15, duration: "4.2s", delay: "1.1s" },
  { id: 5, left: "14%", top: "42%", size: 10, duration: "3.8s", delay: "1.5s" },
  { id: 6, left: "85%", top: "44%", size: 12, duration: "3.3s", delay: "0.6s" },
];

const STORAGE_MODE_KEY = "roof_christmas_banner_mode";
const STORAGE_PAUSED_KEY = "roof_christmas_animation_paused";

export function FourPointStar({ size = 14, className = "", style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

function FestiveRoofEmblem({ className = "w-10 h-10" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Chimney & animated cozy sparkles */}
      <rect x="41" y="21" width="5" height="9" rx="1" fill="#065F46" stroke="#FDE68A" strokeWidth="1.2" />
      <circle cx="43.5" cy="17" r="1.6" fill="#FDE68A" className="christmas-chimney-sparkle-1" />
      <circle cx="46" cy="14" r="1.3" fill="#FFFFFF" className="christmas-chimney-sparkle-2" />
      {/* Warm pulsing golden star */}
      <path
        d="M32 4L34.4 10.6L41 11.2L35.8 15.6L37.4 22.2L32 18.6L26.6 22.2L28.2 15.6L23 11.2L29.6 10.6L32 4Z"
        fill="#FBBF24"
        className="christmas-star-pulse"
      />
      {/* Snow-covered roof */}
      <path
        d="M10 38L32 20L54 38"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 38L32 23.5L50 38"
        stroke="#DC2626"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* House base & warm window */}
      <rect x="19" y="38" width="26" height="17" rx="2" fill="#064E3B" stroke="#FDE68A" strokeWidth="1.5" />
      <rect x="27" y="43" width="10" height="8" rx="1.5" fill="#FBBF24" />
      <path d="M32 43V51M27 47H37" stroke="#78350F" strokeWidth="1.2" />
      {/* Holly wreath accent */}
      <circle cx="32" cy="31.5" r="3.5" fill="#059669" stroke="#FEF3C7" strokeWidth="1" />
      <circle cx="32" cy="31.5" r="1.2" fill="#EF4444" />
    </svg>
  );
}

export function ChristmasTreeIcon({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`christmas-tree-sway ${className}`}
      aria-hidden="true"
    >
      {/* Golden star topper */}
      <path
        d="M32 3L34.2 8.2L39.8 8.7L35.5 12.4L36.8 17.8L32 14.9L27.2 17.8L28.5 12.4L24.2 8.7L29.8 8.2L32 3Z"
        fill="#FBBF24"
        className="christmas-star-pulse"
      />
      {/* Tree tiers */}
      <path d="M32 13L21 27H43L32 13Z" fill="#059669" stroke="#D1FAE5" strokeWidth="1" strokeLinejoin="round" />
      <path d="M32 22L17 39H47L32 22Z" fill="#047857" stroke="#D1FAE5" strokeWidth="1" strokeLinejoin="round" />
      <path d="M32 31L13 51H51L32 31Z" fill="#065F46" stroke="#A7F3D0" strokeWidth="1" strokeLinejoin="round" />
      {/* Garland curves */}
      <path d="M23 26C28 29 36 29 41 26" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19 37C26 41 38 41 45 37" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 48C25 52 39 52 48 48" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
      {/* Twinkling ornaments */}
      <circle cx="29" cy="23" r="1.9" fill="#EF4444" className="christmas-light-bulb" style={{ "--bulb-duration": "3.2s", "--bulb-delay": "0.1s" }} />
      <circle cx="36" cy="31" r="2" fill="#FBBF24" className="christmas-light-bulb" style={{ "--bulb-duration": "3.6s", "--bulb-delay": "0.6s" }} />
      <circle cx="25" cy="35" r="2" fill="#FFFFFF" className="christmas-light-bulb" style={{ "--bulb-duration": "3.9s", "--bulb-delay": "0.3s" }} />
      <circle cx="39" cy="44" r="2.2" fill="#EF4444" className="christmas-light-bulb" style={{ "--bulb-duration": "3.4s", "--bulb-delay": "0.9s" }} />
      <circle cx="22" cy="46" r="2.1" fill="#FBBF24" className="christmas-light-bulb" style={{ "--bulb-duration": "4.1s", "--bulb-delay": "1.2s" }} />
      <circle cx="32" cy="43" r="2.1" fill="#FFFFFF" className="christmas-light-bulb" style={{ "--bulb-duration": "3.7s", "--bulb-delay": "0.5s" }} />
      {/* Trunk & snow base */}
      <rect x="28.5" y="51" width="7" height="7" rx="1" fill="#9A3412" />
      <ellipse cx="32" cy="59" rx="16" ry="2.2" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

export function SantaClausIcon({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Waving left arm */}
      <g className="christmas-santa-arm">
        <path d="M21 40L11 31" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
        <circle cx="10.5" cy="30.5" r="3.4" fill="#FFFFFF" />
      </g>
      {/* Santa coat & belt */}
      <path d="M18 56C18 44 23 37 32 37C41 37 46 44 46 56H18Z" fill="#DC2626" />
      <rect x="19" y="47" width="26" height="4" fill="#061D17" />
      <rect x="29" y="46.2" width="6" height="5.6" rx="1" fill="#FBBF24" stroke="#78350F" strokeWidth="0.9" />
      {/* Face & beard */}
      <circle cx="32" cy="28" r="9.5" fill="#FDE6D2" />
      <path
        d="M22 29C22 36.5 26.5 41.5 32 41.5C37.5 41.5 42 36.5 42 29C39 31.5 36 31.5 32 31C28 31.5 25 31.5 22 29Z"
        fill="#FFFFFF"
      />
      {/* Rosy cheeks, eyes & smile */}
      <circle cx="28.5" cy="26.5" r="1.2" fill="#061D17" />
      <circle cx="35.5" cy="26.5" r="1.2" fill="#061D17" />
      <circle cx="26" cy="29" r="1.6" fill="#FB7185" opacity="0.55" />
      <circle cx="38" cy="29" r="1.6" fill="#FB7185" opacity="0.55" />
      <circle cx="32" cy="28.5" r="1.6" fill="#EF4444" />
      {/* Mustache */}
      <path d="M27 31C29 32.5 31 31.5 32 30.5C33 31.5 35 32.5 37 31" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
      {/* Santa hat */}
      <path d="M22 22C23 13 28 9 35 10C40 11 43 15 44 21H22Z" fill="#DC2626" />
      <path d="M35 10C40 10 45 13 46 17" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="47" cy="18" r="3.2" fill="#FFFFFF" />
      <rect x="20.5" y="19.5" width="23" height="4.5" rx="2.25" fill="#FFFFFF" />
    </svg>
  );
}

function SantaSleighSilhouette() {
  return (
    <svg
      viewBox="0 0 132 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-6 text-amber-200/90 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"
      aria-hidden="true"
    >
      {/* Golden stardust trail */}
      <circle cx="5" cy="16" r="1.3" fill="#FDE68A" opacity="0.65" />
      <circle cx="12" cy="13" r="1.7" fill="#FFFFFF" opacity="0.85" />
      <circle cx="19" cy="17" r="1.2" fill="#FBBF24" opacity="0.85" />
      {/* Sleigh runners & body */}
      <path
        d="M24 22H52C55 22 57 20 57 17"
        stroke="#FBBF24"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M28 19H50L53 13H47L45 16H33L30 11H25L28 19Z"
        fill="#DC2626"
        stroke="#FDE68A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Santa in sleigh */}
      <circle cx="38" cy="12" r="3.2" fill="#DC2626" />
      <circle cx="38" cy="8.2" r="2.2" fill="#FDE6D2" />
      <path d="M35.5 7.5C36.5 4.5 39.5 4.5 40.5 7.5H35.5Z" fill="#EF4444" />
      <circle cx="41" cy="6.2" r="1.1" fill="#FFFFFF" />
      {/* Reins */}
      <path d="M51 14L84 11" stroke="#FDE68A" strokeWidth="1" strokeDasharray="2 2" />
      {/* Reindeer */}
      <path
        d="M84 16L87 11L96 11L100 6.5L103 4M100 6.5L105 6.8M87 11L85 19M94 11L96 19M99 11L101 19"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="105.5" cy="6.8" r="1.6" fill="#EF4444" />
    </svg>
  );
}

export default function ChristmasCelebration() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  // Default to floating window mode so Santa, Tree, Stars & Wish float cleanly on load
  const [showTopBanner, setShowTopBanner] = useState(false);
  const [floatingExpanded, setFloatingExpanded] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    setMounted(true);
    try {
      const savedMode = sessionStorage.getItem(STORAGE_MODE_KEY);
      if (savedMode === "banner") {
        setShowTopBanner(true);
      } else if (savedMode === "pill") {
        setShowTopBanner(false);
        setFloatingExpanded(false);
      }
      if (sessionStorage.getItem(STORAGE_PAUSED_KEY) === "true") {
        setIsPaused(true);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (wishOpen && !dialog.open) {
      dialog.showModal();
    } else if (!wishOpen && dialog.open) {
      dialog.close();
    }
  }, [wishOpen]);

  if (isAdminRoute) {
    return null;
  }

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem(STORAGE_PAUSED_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const switchToFloatingWindow = () => {
    setShowTopBanner(false);
    setFloatingExpanded(true);
    try {
      sessionStorage.setItem(STORAGE_MODE_KEY, "floating");
    } catch {
      // Ignore storage errors
    }
  };

  const switchToPill = () => {
    setShowTopBanner(false);
    setFloatingExpanded(false);
    try {
      sessionStorage.setItem(STORAGE_MODE_KEY, "pill");
    } catch {
      // Ignore storage errors
    }
  };

  const switchToTopBanner = () => {
    setShowTopBanner(true);
    try {
      sessionStorage.setItem(STORAGE_MODE_KEY, "banner");
    } catch {
      // Ignore storage errors
    }
  };

  const motionStateClass = isPaused ? "christmas-paused" : "christmas-active";

  return (
    <div className={motionStateClass}>
      {/* Gentle Falling Snow Overlay */}
      {mounted && !isPaused && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
        >
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className="christmas-snowflake absolute top-0 text-white drop-shadow-[0_1px_4px_rgba(6,78,59,0.4)]"
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                "--flake-duration": flake.duration,
                "--flake-delay": flake.delay,
                "--flake-sway": flake.sway,
                "--flake-opacity": flake.opacity,
              }}
            >
              {flake.char}
            </span>
          ))}
        </div>
      )}

      {/* Gliding Santa Sleigh across upper sky when in floating mode */}
      {mounted && !isPaused && !showTopBanner && (
        <div
          aria-hidden="true"
          className="christmas-santa-sleigh pointer-events-none fixed top-[106px] lg:top-[142px] left-0 z-30 hidden md:block"
        >
          <SantaSleighSilhouette />
        </div>
      )}

      {/* Animated Santa Claus & Decorated Christmas Tree Standing On Screen */}
      {mounted && (
        <div
          aria-hidden="true"
          className="fixed bottom-0 right-24 md:right-28 z-30 pointer-events-none hidden sm:flex items-end gap-0.5 select-none drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
        >
          <div className="relative -mr-3 mb-0.5">
            <FourPointStar
              size={14}
              className="christmas-sky-star absolute -top-2 -left-1"
              style={{ "--star-duration": "3.2s", "--star-delay": "0.2s" }}
            />
            <SantaClausIcon className="w-20 h-20 md:w-24 md:h-24" />
          </div>
          <div className="relative">
            <FourPointStar
              size={16}
              className="christmas-sky-star absolute -top-3 right-1"
              style={{ "--star-duration": "3.8s", "--star-delay": "0.7s" }}
            />
            <ChristmasTreeIcon className="w-24 h-24 md:w-28 md:h-28" />
          </div>
        </div>
      )}

      {/* Optional Pinned Top Christmas Wish Banner */}
      <AnimatePresence initial={false}>
        {showTopBanner && (
          <motion.aside
            key="christmas-banner"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            aria-label="Christmas holiday greeting"
            className="relative overflow-hidden bg-gradient-to-r from-primary-900 via-accent-800 to-primary-900 text-white border-b border-amber-300/35 shadow-md"
          >
            {/* Aurora Shimmer Sweep */}
            <div
              aria-hidden="true"
              className="christmas-aurora-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent skew-x-[-20deg]"
            />

            {/* Twinkling Stars in Banner Sky */}
            {mounted && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {TWINKLE_STARS.map((star) => (
                  <FourPointStar
                    key={star.id}
                    size={star.size}
                    className="christmas-sky-star absolute"
                    style={{
                      left: star.left,
                      top: star.top,
                      "--star-duration": star.duration,
                      "--star-delay": star.delay,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Gliding Santa Sleigh */}
            {mounted && !isPaused && (
              <div
                aria-hidden="true"
                className="christmas-santa-sleigh pointer-events-none absolute top-2 left-0 z-10 hidden md:block"
              >
                <SantaSleighSilhouette />
              </div>
            )}

            {/* Decorative String of Fairy Lights */}
            <div
              aria-hidden="true"
              className="relative z-10 w-full flex justify-around items-center px-4 pt-1 pb-0.5 pointer-events-none border-b border-amber-200/15"
            >
              {FAIRY_LIGHTS.map((bulb, idx) => (
                <span
                  key={idx}
                  className="christmas-light-bulb inline-block w-2 h-2.5 rounded-full"
                  style={{
                    backgroundColor: bulb.color,
                    boxShadow: `0 0 8px ${bulb.glow}`,
                    "--bulb-duration": bulb.duration,
                    "--bulb-delay": bulb.delay,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 container-custom py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <div className="flex items-center justify-center w-11 h-11 rounded-full bg-dark-900/50 border border-amber-300/35 shadow-inner">
                    <SantaClausIcon className="w-9 h-9" />
                  </div>
                  <div className="flex items-center justify-center w-11 h-11 rounded-full bg-dark-900/50 border border-amber-300/35 shadow-inner">
                    <ChristmasTreeIcon className="w-9 h-9" />
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-0.5">
                    <span className="christmas-float-badge inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-300/50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                      <HiSparkles className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      Merry Christmas
                    </span>
                    <span className="text-sm sm:text-base font-heading font-bold text-white">
                      Season&apos;s Greetings from {COMPANY_INFO.name}!
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-50/90">
                    Wishing you and your family warmth, joy, and a safe roof overhead this holiday season.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <motion.button
                  type="button"
                  onClick={() => setWishOpen(true)}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-dark-900 font-semibold text-xs sm:text-sm px-3 py-1.5 transition-colors shadow-sm"
                >
                  <HiSparkles className="w-4 h-4" aria-hidden="true" />
                  Read Holiday Wish
                </motion.button>

                <button
                  type="button"
                  onClick={togglePause}
                  className="inline-flex items-center gap-1 rounded-lg bg-dark-900/50 hover:bg-dark-900/75 border border-amber-200/25 text-white text-xs font-medium px-2.5 py-1.5 transition-colors"
                >
                  {isPaused ? (
                    <>
                      <HiPlay className="w-4 h-4 text-amber-300" aria-hidden="true" />
                      <span>Play snow</span>
                    </>
                  ) : (
                    <>
                      <HiPause className="w-4 h-4 text-amber-200" aria-hidden="true" />
                      <span>Pause snow</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={switchToFloatingWindow}
                  aria-label="Move Christmas greeting to floating window"
                  className="inline-flex items-center justify-center rounded-lg p-1.5 text-amber-100 hover:text-white hover:bg-white/15 transition-colors"
                >
                  <HiX className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Christmas Wish Window (with Santa, Tree & Twinkling Stars) */}
      <AnimatePresence mode="wait">
        {!showTopBanner && floatingExpanded && (
          <motion.aside
            key="christmas-floating-window"
            aria-label="Floating Christmas wish window"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 left-4 md:bottom-8 md:left-8 z-40 w-[min(320px,calc(100vw-6.5rem))] sm:w-[340px] overflow-hidden rounded-2xl bg-gradient-to-br from-dark-900 via-primary-900 to-accent-900 text-white border border-amber-300/45 shadow-2xl backdrop-blur-md"
          >
            {/* Aurora Shimmer */}
            <div
              aria-hidden="true"
              className="christmas-aurora-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent skew-x-[-20deg]"
            />

            {/* Twinkling Stars in Floating Window */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {CARD_STARS.map((star) => (
                <FourPointStar
                  key={star.id}
                  size={Math.max(9, star.size - 2)}
                  className="christmas-sky-star absolute"
                  style={{
                    left: star.left,
                    top: star.top,
                    "--star-duration": star.duration,
                    "--star-delay": star.delay,
                  }}
                />
              ))}
            </div>

            {/* Fairy Lights Top Strip */}
            <div
              aria-hidden="true"
              className="relative z-10 w-full flex justify-around items-center px-3 pt-1.5 pb-1 pointer-events-none border-b border-amber-200/20"
            >
              {FAIRY_LIGHTS.slice(0, 8).map((bulb, idx) => (
                <span
                  key={idx}
                  className="christmas-light-bulb inline-block w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: bulb.color,
                    boxShadow: `0 0 7px ${bulb.glow}`,
                    "--bulb-duration": bulb.duration,
                    "--bulb-delay": bulb.delay,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 p-4">
              {/* Top Controls */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-600/40 border border-amber-300/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                  <HiSparkles className="w-3 h-3 text-amber-300" aria-hidden="true" />
                  Merry Christmas
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={switchToPill}
                    aria-label="Minimize Christmas window"
                    title="Minimize"
                    className="rounded-lg px-2 py-0.5 text-xs font-bold text-amber-100 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={switchToTopBanner}
                    aria-label="Pin Christmas banner to top"
                    title="Pin to top"
                    className="rounded-lg px-1.5 py-0.5 text-[11px] text-amber-100 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Pin Top
                  </button>
                </div>
              </div>

              {/* Santa, Snowy Roof & Christmas Tree Scene */}
              <div className="flex items-center justify-center gap-2.5 my-2">
                <div className="w-12 h-12 rounded-xl bg-dark-900/55 border border-amber-300/30 flex items-center justify-center shadow-inner">
                  <SantaClausIcon className="w-10 h-10" />
                </div>
                <div className="christmas-ornament-sway w-14 h-14 rounded-full bg-dark-900/65 border border-amber-300/50 flex items-center justify-center shadow-md">
                  <FestiveRoofEmblem className="w-11 h-11" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-dark-900/55 border border-amber-300/30 flex items-center justify-center shadow-inner">
                  <ChristmasTreeIcon className="w-10 h-10" />
                </div>
              </div>

              <div className="text-center mb-3">
                <p className="text-sm font-heading font-bold text-white">
                  Warm Holiday Wishes!
                </p>
                <p className="text-xs text-amber-50/90 leading-relaxed mt-0.5">
                  Wishing your home joy, warmth &amp; a safe roof all season from{" "}
                  <span className="text-amber-300 font-semibold">{COMPANY_INFO.name}</span>.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  onClick={() => setWishOpen(true)}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-dark-900 font-semibold text-xs px-3 py-2 transition-colors shadow-sm"
                >
                  <HiSparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Holiday Card
                </motion.button>
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={isPaused ? "Play snow animation" : "Pause snow animation"}
                  className="inline-flex items-center gap-1 rounded-lg bg-dark-900/60 hover:bg-dark-900/80 border border-amber-200/25 text-white text-xs font-medium px-2.5 py-2 transition-colors"
                >
                  {isPaused ? (
                    <>
                      <HiPlay className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <HiPause className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.aside>
        )}

        {/* Minimized Floating Pill (with Santa, Tree, Stars & Pause control) */}
        {!showTopBanner && !floatingExpanded && (
          <motion.div
            key="christmas-pill"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 left-4 md:bottom-8 md:left-8 z-40 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-dark-900 via-primary-900 to-accent-900 text-white border border-amber-300/45 shadow-xl px-2.5 py-1.5 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={switchToFloatingWindow}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 hover:text-white px-1.5 py-0.5 rounded-full transition-colors"
            >
              <SantaClausIcon className="w-5 h-5" />
              <ChristmasTreeIcon className="w-5 h-5" />
              <FourPointStar size={11} className="christmas-sky-star" />
              <span>Holiday Wish</span>
            </button>
            <span className="h-3.5 w-px bg-amber-200/25" aria-hidden="true" />
            <button
              type="button"
              onClick={togglePause}
              aria-label={isPaused ? "Play snow animation" : "Pause snow animation"}
              className="inline-flex items-center gap-1 text-xs text-amber-50 hover:text-white px-2 py-1 rounded-full transition-colors"
            >
              {isPaused ? (
                <>
                  <HiPlay className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span className="hidden sm:inline">Play snow</span>
                </>
              ) : (
                <>
                  <HiPause className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
                  <span className="hidden sm:inline">Pause snow</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Christmas Wish Card Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setWishOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setWishOpen(false);
          }
        }}
        aria-labelledby="christmas-wish-title"
        className="christmas-wish-dialog m-auto max-w-lg w-[calc(100%-2rem)] rounded-2xl p-0 bg-transparent shadow-2xl backdrop:bg-dark-900/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-900 via-primary-900 to-accent-900 text-white border border-amber-300/45 p-6 sm:p-8">
          {/* Card Aurora Shimmer */}
          <div
            aria-hidden="true"
            className="christmas-aurora-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent skew-x-[-20deg]"
          />

          {/* Twinkling Stars inside Wish Card */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CARD_STARS.map((star) => (
              <FourPointStar
                key={star.id}
                size={star.size}
                className="christmas-sky-star absolute"
                style={{
                  left: star.left,
                  top: star.top,
                  "--star-duration": star.duration,
                  "--star-delay": star.delay,
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setWishOpen(false)}
            aria-label="Close Christmas wish card"
            className="relative z-10 ml-auto flex items-center justify-center rounded-full p-2 text-amber-100 hover:text-white hover:bg-white/10 transition-colors"
          >
            <HiX className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="relative z-10 flex flex-col items-center text-center -mt-4">
            {/* Festive Scene: Santa + Snowy Roof + Christmas Tree */}
            <div className="mb-4 flex items-end justify-center gap-3 sm:gap-4">
              <div className="w-16 h-16 rounded-2xl bg-dark-900/55 border border-amber-300/35 flex items-center justify-center shadow-md">
                <SantaClausIcon className="w-14 h-14" />
              </div>

              <motion.div
                animate={
                  prefersReducedMotion || isPaused
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="christmas-ornament-sway w-20 h-20 rounded-full bg-dark-900/65 border border-amber-300/50 flex items-center justify-center shadow-lg"
              >
                <FestiveRoofEmblem className="w-16 h-16" />
              </motion.div>

              <div className="w-16 h-16 rounded-2xl bg-dark-900/55 border border-amber-300/35 flex items-center justify-center shadow-md">
                <ChristmasTreeIcon className="w-14 h-14" />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-600/35 border border-amber-300/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-200 mb-3">
              <HiSparkles className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              Warmest Holiday Wishes
            </span>

            <h2
              id="christmas-wish-title"
              className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3"
            >
              Merry Christmas &amp; Happy New Year!
            </h2>

            <p className="text-amber-50/95 text-sm sm:text-base leading-relaxed mb-5">
              Thank you for trusting <strong className="text-white">Mainstreet Roofing Ltd</strong> with your home and business throughout the year. May your holidays be filled with peace, laughter, and cozy moments under a strong, worry-free roof.
            </p>

            <div className="w-full rounded-xl bg-dark-900/60 border border-amber-300/25 px-4 py-3 text-xs sm:text-sm text-amber-100 mb-6">
              24/7 Emergency Winter Leak &amp; Storm Support remains available throughout the holidays at{" "}
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="font-bold text-amber-300 hover:text-white hover:underline"
              >
                {COMPANY_INFO.phone}
              </a>
              .
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href="/contact"
                onClick={() => setWishOpen(false)}
                className="btn bg-amber-400 hover:bg-amber-300 text-dark-900 font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-md"
              >
                Book Winter Inspection
              </Link>
              <button
                type="button"
                onClick={() => setWishOpen(false)}
                className="btn bg-white/10 hover:bg-white/20 text-white border border-amber-200/30 px-6 py-2.5 rounded-lg transition-colors"
              >
                Close Card
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
