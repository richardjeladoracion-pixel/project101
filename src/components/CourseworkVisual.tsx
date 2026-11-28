import { useState } from 'react';

interface CourseworkVisualProps {
  id: string;
}

export function CourseworkVisual({ id }: CourseworkVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (id === 'faithpoint-capstone') {
    if (!imgFailed) {
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#EFF4F2] dark:border-[#233540] dark:bg-[#0E1920]">
          <img
            src="/assets/faithpoint_dashboard.jpg"
            alt="FaithPoint parish management system interface showing Intentions and Donations monthly trend analytics"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        </div>
      );
    }

    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#EFF4F2] p-4 dark:border-[#233540] dark:bg-[#0E1920]">
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of FaithPoint parish data analytics, sacramental registry, and mausoleum records modules"
        >
          {/* Left Panel: Collection Data Analytics */}
          <rect
            x="16"
            y="18"
            width="162"
            height="184"
            rx="10"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect x="30" y="34" width="82" height="8" rx="4" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="30" y="48" width="54" height="6" rx="3" className="fill-[#CBD6D1] dark:fill-[#394F5B]" />

          {/* Analytics Bars */}
          <rect x="32" y="138" width="18" height="44" rx="3" className="fill-[#CBD6D1] dark:fill-[#2B404D]" />
          <rect x="58" y="114" width="18" height="68" rx="3" className="fill-[#0B6E6E]/65 dark:fill-[#4FD1C5]/65" />
          <rect x="84" y="96" width="18" height="86" rx="3" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="110" y="122" width="18" height="60" rx="3" className="fill-[#0B6E6E]/75 dark:fill-[#4FD1C5]/75" />
          <rect x="136" y="84" width="18" height="98" rx="3" className="fill-[#D99B16]" />
          <line
            x1="28"
            y1="184"
            x2="164"
            y2="184"
            className="stroke-[#DCE3DF] dark:stroke-[#233540]"
            strokeWidth="1.5"
          />

          {/* Top-Right Panel: Sacramental Records */}
          <rect
            x="192"
            y="18"
            width="152"
            height="86"
            rx="10"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect x="206" y="34" width="68" height="7" rx="3.5" className="fill-[#112028] dark:fill-[#EDF2F4]" />
          <rect x="206" y="52" width="122" height="7" rx="3.5" className="fill-[#DCE3DF] dark:fill-[#2B404D]" />
          <rect x="206" y="67" width="104" height="7" rx="3.5" className="fill-[#DCE3DF] dark:fill-[#2B404D]" />
          <rect x="206" y="82" width="88" height="7" rx="3.5" className="fill-[#0B6E6E]/45 dark:fill-[#4FD1C5]/45" />

          {/* Bottom-Right Panel: Mausoleum Records Grid */}
          <rect
            x="192"
            y="116"
            width="152"
            height="86"
            rx="10"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect x="206" y="130" width="64" height="7" rx="3.5" className="fill-[#112028] dark:fill-[#EDF2F4]" />
          <rect x="206" y="146" width="36" height="18" rx="4" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="248" y="146" width="36" height="18" rx="4" className="fill-[#E4ECE8] stroke-[#CBD6D1] dark:fill-[#1C303B] dark:stroke-[#2A3F4C]" strokeWidth="1" />
          <rect x="290" y="146" width="36" height="18" rx="4" className="fill-[#D99B16]" />
          <rect x="206" y="170" width="36" height="18" rx="4" className="fill-[#E4ECE8] stroke-[#CBD6D1] dark:fill-[#1C303B] dark:stroke-[#2A3F4C]" strokeWidth="1" />
          <rect x="248" y="170" width="36" height="18" rx="4" className="fill-[#0B6E6E]/65 dark:fill-[#4FD1C5]/65" />
          <rect x="290" y="170" width="36" height="18" rx="4" className="fill-[#E4ECE8] stroke-[#CBD6D1] dark:fill-[#1C303B] dark:stroke-[#2A3F4C]" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (id === 'cit240-portfolio') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#EFF4F2] p-4 dark:border-[#233540] dark:bg-[#0E1920]">
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full"
          role="img"
          aria-label="Wireframe schematic of semantic web layout and Git workflow"
        >
          <rect
            x="16"
            y="14"
            width="328"
            height="192"
            rx="10"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <line
            x1="16"
            y1="44"
            x2="344"
            y2="44"
            className="stroke-[#DCE3DF] dark:stroke-[#233540]"
            strokeWidth="1.5"
          />
          <rect x="30" y="25" width="76" height="8" rx="4" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="226" y="25" width="32" height="8" rx="4" className="fill-[#CBD6D1] dark:fill-[#2B404D]" />
          <rect x="266" y="25" width="32" height="8" rx="4" className="fill-[#CBD6D1] dark:fill-[#2B404D]" />
          <rect x="306" y="25" width="24" height="8" rx="4" className="fill-[#D99B16]" />

          <rect x="32" y="64" width="144" height="14" rx="4" className="fill-[#112028] dark:fill-[#EDF2F4]" />
          <rect x="32" y="86" width="170" height="8" rx="4" className="fill-[#9BB0AA] dark:fill-[#5E7682]" />
          <rect x="32" y="102" width="146" height="8" rx="4" className="fill-[#CBD6D1] dark:fill-[#394F5B]" />

          <rect
            x="230"
            y="62"
            width="96"
            height="64"
            rx="6"
            className="fill-[#E4ECE8] stroke-[#CBD6D1] dark:fill-[#1C303B] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <circle cx="278" cy="86" r="14" className="fill-[#0B6E6E]/25 dark:fill-[#4FD1C5]/25" />
          <path
            d="M254 116 C262 104, 294 104, 302 116"
            className="fill-none stroke-[#0B6E6E] dark:stroke-[#4FD1C5]"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <rect
            x="32"
            y="142"
            width="92"
            height="46"
            rx="6"
            className="fill-[#F6F8F7] stroke-[#DCE3DF] dark:fill-[#101C23] dark:stroke-[#233540]"
            strokeWidth="1.25"
          />
          <rect
            x="134"
            y="142"
            width="92"
            height="46"
            rx="6"
            className="fill-[#F6F8F7] stroke-[#DCE3DF] dark:fill-[#101C23] dark:stroke-[#233540]"
            strokeWidth="1.25"
          />
          <rect
            x="236"
            y="142"
            width="90"
            height="46"
            rx="6"
            className="fill-[#F6F8F7] stroke-[#DCE3DF] dark:fill-[#101C23] dark:stroke-[#233540]"
            strokeWidth="1.25"
          />
        </svg>
      </div>
    );
  }

  if (id === 'networking-cabling') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#EFF4F2] p-4 dark:border-[#233540] dark:bg-[#0E1920]">
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of structured cabling and local area network topology"
        >
          <path
            d="M84 110 H158 M202 110 H276 M180 86 V54 M180 134 V166"
            className="fill-none stroke-[#0B6E6E] dark:stroke-[#4FD1C5]"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <rect
            x="146"
            y="86"
            width="68"
            height="48"
            rx="8"
            className="fill-white stroke-[#0B6E6E] dark:fill-[#15242D] dark:stroke-[#4FD1C5]"
            strokeWidth="2"
          />
          <rect x="158" y="102" width="10" height="10" rx="2" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="175" y="102" width="10" height="10" rx="2" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
          <rect x="192" y="102" width="10" height="10" rx="2" className="fill-[#D99B16]" />

          <rect
            x="26"
            y="88"
            width="58"
            height="44"
            rx="7"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect
            x="276"
            y="88"
            width="58"
            height="44"
            rx="7"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect
            x="142"
            y="20"
            width="76"
            height="34"
            rx="7"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />
          <rect
            x="142"
            y="166"
            width="76"
            height="34"
            rx="7"
            className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
            strokeWidth="1.5"
          />

          <line x1="38" y1="106" x2="72" y2="106" className="stroke-[#9BB0AA] dark:stroke-[#5E7682]" strokeWidth="2" />
          <line x1="38" y1="116" x2="62" y2="116" className="stroke-[#CBD6D1] dark:stroke-[#394F5B]" strokeWidth="2" />
          <line x1="288" y1="106" x2="322" y2="106" className="stroke-[#9BB0AA] dark:stroke-[#5E7682]" strokeWidth="2" />
          <line x1="288" y1="116" x2="312" y2="116" className="stroke-[#CBD6D1] dark:stroke-[#394F5B]" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#EFF4F2] p-4 dark:border-[#233540] dark:bg-[#0E1920]">
      <svg
        viewBox="0 0 360 220"
        className="h-full w-full"
        role="img"
        aria-label="Schematic of workstation hardware diagnostics and systems administration"
      >
        <rect
          x="36"
          y="26"
          width="176"
          height="168"
          rx="10"
          className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
          strokeWidth="1.5"
        />
        <rect
          x="56"
          y="48"
          width="68"
          height="68"
          rx="6"
          className="fill-[#E4ECE8] stroke-[#0B6E6E] dark:fill-[#1C303B] dark:stroke-[#4FD1C5]"
          strokeWidth="1.5"
        />
        <rect x="74" y="66" width="32" height="32" rx="4" className="fill-[#0B6E6E] dark:fill-[#4FD1C5]" />
        <rect x="140" y="50" width="52" height="14" rx="3" className="fill-[#CBD6D1] dark:fill-[#2A3F4C]" />
        <rect x="140" y="72" width="52" height="14" rx="3" className="fill-[#CBD6D1] dark:fill-[#2A3F4C]" />
        <rect x="140" y="94" width="52" height="14" rx="3" className="fill-[#D99B16]" />

        <rect x="56" y="134" width="136" height="40" rx="6" className="fill-[#F6F8F7] stroke-[#DCE3DF] dark:fill-[#101C23] dark:stroke-[#233540]" strokeWidth="1.25" />
        <line x1="70" y1="150" x2="152" y2="150" className="stroke-[#112028] dark:stroke-[#EDF2F4]" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="70" y1="160" x2="124" y2="160" className="stroke-[#9BB0AA] dark:stroke-[#5E7682]" strokeWidth="2" strokeLinecap="round" />

        <rect
          x="232"
          y="46"
          width="92"
          height="128"
          rx="8"
          className="fill-white stroke-[#CBD6D1] dark:fill-[#15242D] dark:stroke-[#2A3F4C]"
          strokeWidth="1.5"
        />
        <line x1="250" y1="74" x2="306" y2="74" className="stroke-[#0B6E6E] dark:stroke-[#4FD1C5]" strokeWidth="3" strokeLinecap="round" />
        <line x1="250" y1="96" x2="306" y2="96" className="stroke-[#CBD6D1] dark:stroke-[#394F5B]" strokeWidth="3" strokeLinecap="round" />
        <line x1="250" y1="118" x2="294" y2="118" className="stroke-[#CBD6D1] dark:stroke-[#394F5B]" strokeWidth="3" strokeLinecap="round" />
        <circle cx="278" cy="148" r="10" className="fill-[#0B6E6E]/20 stroke-[#0B6E6E] dark:fill-[#4FD1C5]/20 dark:stroke-[#4FD1C5]" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
