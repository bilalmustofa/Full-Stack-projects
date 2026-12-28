import { Link } from "react-router-dom";
import { FiHeadphones, FiShield, FiTruck } from "react-icons/fi";
import heroShoe from "../../assets/auth-hero-shoe.jpg";

/**
 * Stylized NOOR brand emblem (N monogram with gold swoosh and spark).
 */
const NoorMark = ({ dark = false, className = "h-12 w-auto" }) => {
  const strokeColor = dark ? "#0D1321" : "#FFFFFF";
  const gradientId = dark ? "noor-gold-dark" : "noor-gold-light";

  return (
    <svg
      viewBox="0 0 110 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="60" x2="105" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B87E1E" />
          <stop offset="50%" stopColor="#E6B95E" />
          <stop offset="100%" stopColor="#FCE4A6" />
        </linearGradient>
      </defs>

      {/* Stylized bold N */}
      <path
        d="M24 58V22C24 19 26.5 17 29.2 17H34.5L56.5 46V21C56.5 18.8 58.3 17 60.5 17H66.5C68.7 17 70.5 18.8 70.5 21V54C70.5 57 68 59 65.2 59H59.5L37.5 29.5V54C37.5 56.2 35.7 58 33.5 58H24Z"
        fill={strokeColor}
      />

      {/* Sweeping golden light curve */}
      <path
        d="M8 61C28 48 54 31 92 21C72 28 48 41 18 61.5L8 61Z"
        fill={`url(#${gradientId})`}
      />

      {/* Inner golden highlight swoosh */}
      <path
        d="M22 39C36 29 52 22 72 19.5C58 24 41 31 28 41L22 39Z"
        fill={`url(#${gradientId})`}
        opacity="0.9"
      />

      {/* 4-point star spark */}
      <path
        d="M78 4L80.2 12.2L88 14.5L80.2 16.8L78 25L75.8 16.8L68 14.5L75.8 12.2L78 4Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
};

/**
 * Amharic tagline ("ኑር") flanked by tapered gold hairlines.
 */
const NoorEthiopicTag = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-2.5 ${className}`}>
    <span className="h-[1.5px] w-10 rounded-full bg-linear-to-r from-transparent to-[#D8A13B]" />
    <span className="font-ethiopic text-base font-bold leading-none tracking-wide text-[#D8A13B]">
      ኑር
    </span>
    <span className="h-[1.5px] w-10 rounded-full bg-linear-to-l from-transparent to-[#D8A13B]" />
  </div>
);

const features = [
  { icon: FiTruck, label: "Fast Delivery" },
  { icon: FiShield, label: "Secure Payment" },
  { icon: FiHeadphones, label: "24/7 Support" },
];

const AuthLayout = ({ children, showBrandLogo = true, compact = false }) => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FCFCFC] lg:flex-row">
      {/* Left Hero Showcase Panel (sticky so it stays full height while the page scrolls) */}
      <aside className="relative flex w-full flex-col justify-between overflow-hidden bg-[#050505] px-6 py-6 text-white sm:px-10 lg:sticky lg:top-0 lg:h-screen lg:w-[63%] lg:px-12 lg:py-7">
        {/* Background Sneaker Image */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={heroShoe}
            alt="Black and gold luxury NOOR running sneaker"
            className="h-full w-full object-cover object-[72%_65%] opacity-90 lg:object-[78%_70%]"
          />

          {/* Smooth dark vignette so text stays crisp on the left */}
          <div className="absolute inset-0 bg-linear-to-r from-[#050505] via-[#050505]/80 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-[#050505]/90 via-transparent to-[#050505]/65" />

          {/* Subtle golden atmospheric glow behind shoe */}
          <div className="absolute -right-10 bottom-16 h-72 w-72 rounded-full bg-[#D49B35]/20 blur-[90px]" />
          <div className="absolute left-1/3 top-1/4 h-48 w-48 rounded-full bg-[#E5B85B]/10 blur-[80px]" />
        </div>

        {/* Top Bar: Brand */}
        <header className="relative z-10 flex flex-wrap items-center justify-between gap-5">
          <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
            <NoorMark className="h-11 w-auto sm:h-12" />
            <div className="flex flex-col items-center leading-none">
              <span className="text-[26px] font-extrabold tracking-[0.06em] text-white sm:text-[30px]">
                NOOR
              </span>
              <NoorEthiopicTag className="mt-1 scale-90" />
            </div>
          </Link>
        </header>

        {/* Main Hero Copy */}
        <div className="relative z-10 my-10 max-w-md lg:my-0 lg:pt-2">
          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[58px]">
            <span className="block text-white">Step Into</span>
            <span className="mt-1 block bg-linear-to-r from-[#F6D585] via-[#E5B24C] to-[#C98E2B] bg-clip-text text-transparent">
              Your Light.
            </span>
          </h1>

          <p className="mt-4 max-w-82.5 text-[15px] leading-relaxed text-gray-200/90">
            Discover the best collection of stylish and comfortable shoes at NOOR.
          </p>

          {/* Feature Highlights */}
          <ul className="mt-7 space-y-3.5">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8A13B]/80 bg-black/50 text-[#F0C164] shadow-[0_0_16px_rgba(212,155,53,0.18)] backdrop-blur-sm">
                  <Icon className="h-4.25 w-4.25" />
                </span>
                <span className="text-[14.5px] font-medium text-gray-100">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Script Signature */}
        <div className="relative z-10 pt-4 lg:pb-1">
          <div className="inline-block -rotate-6">
            <p className="font-noor-script text-3xl font-bold tracking-wide text-[#E6B95E] sm:text-4xl">
              NOOR Shoes
            </p>
            <span className="mt-0.5 block h-[1.5px] w-full rounded-full bg-linear-to-r from-[#D8A13B] via-[#F2CA74] to-transparent" />
          </div>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main
        className={`relative flex w-full items-center justify-center bg-[#FCFCFC] px-6 sm:px-10 lg:min-h-screen lg:w-[37%] ${
          compact ? "py-6 lg:py-5" : "py-8 lg:py-6"
        }`}
      >
        {/* Subtle Warm Background Curve Watermarks (clipped so they never cause scroll) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F5E6C8]/35 blur-2xl" />
          <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-[#F5E6C8]/30 blur-2xl" />
        </div>

        <div className="relative z-10 w-full max-w-96.25">
          {/* Centered Stacked Brand Logo */}
          {showBrandLogo && (
            <div
              className={`flex flex-col items-center text-center ${
                compact ? "mb-2.5 xl:mb-4" : "mb-4 xl:mb-5"
              }`}
            >
              <NoorMark
                dark
                className={compact ? "h-8 w-auto xl:h-10" : "h-11 w-auto xl:h-12"}
              />
              <span
                className={`mt-0.5 font-extrabold leading-none tracking-[0.06em] text-[#0D1321] ${
                  compact ? "text-[22px] xl:text-[26px]" : "text-[28px] xl:text-[30px]"
                }`}
              >
                NOOR
              </span>
              <NoorEthiopicTag
                className={compact ? "mt-0.5 scale-90 xl:mt-1 xl:scale-100" : "mt-1"}
              />
            </div>
          )}

          {/* Form Content Slot */}
          {children}
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
