"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import { useEffect, useState } from "react";

const stats = [
  { value: 20, suffix: "+", label: "Years of Excellence" },
  { value: 200, suffix: "+", label: "Team Members" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 1000, suffix: "+", label: "Happy Clients" },
];

const services = [
  {
    title: "Storage Solutions",
    desc: "Shuttle racking, conventional pallet racking, drive-in racking, pallet live storage, long span shelving, mezzanine systems and more.",
    gradient: "from-blue-600 to-cyan-700",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "STILL Forklifts",
    desc: "Authorized dealer for STILL — electric, diesel, LPG forklifts, reach trucks, order pickers, pallet trucks and more.",
    gradient: "from-[#d4890a] to-[#a06800]",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    title: "Door Solutions",
    desc: "Industrial sectional doors, PVC high speed doors, rolling shutters, cold chain solutions, garage doors and air curtains.",
    gradient: "from-purple-600 to-violet-700",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial-1.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
  {
    title: "HAULOTTE Platforms",
    desc: "Access platforms, scissor lifts, telescopic booms, articulating booms, telehandlers and vertical masts.",
    gradient: "from-emerald-600 to-teal-700",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/turkish_technic_1_1500x1000.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: "Lithium Ion Batteries",
    desc: "EIKTO lithium ion batteries for industrial vehicles, forklifts, heavy duty trucks and solar system storage.",
    gradient: "from-rose-600 to-pink-700",
    image: "https://sps-intl.com/wp-content/uploads/2024/06/1212.png",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Pallets & Packaging",
    desc: "Plastic pallets (CS3, EURO H1, D1, CR3, H3, TC3), stretch wrapping machines, carton strappers and MS boxes.",
    gradient: "from-amber-600 to-orange-700",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/Untitled-2-1.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "After Sales Services",
    desc: "Maintenance, quick response teams, spare parts warehouse, battery inspection and regeneration services.",
    gradient: "from-sky-600 to-blue-700",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial2-1.jpg",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const clients = [
  "Royal Jordanian Airlines",
  "Jordan Free Zones",
  "Aqaba Development Corporation",
  "Arab Potash Company",
  "Jordan Phosphate Mines",
  "Saudi Private Aviation",
];

const brands = [
  {
    name: "STILL",
    logo: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9IndoaXRlIi8+CiAgPHBvbHlnb24gcG9pbnRzPSI3NSwxNSAxMjUsMTUgMTE1LDM1IDY1LDM1IiBmaWxsPSIjRkY2NjAwIi8+CiAgPHRleHQgeD0iMTAwIiB5PSI2MCIgZm9udC1mYW1pbHk9IkFyaWFsIEJsYWNrLCBBcmlhbCIgZm9udC1zaXplPSIzMiIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0iIzFhMWExYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjIiPlNUSUxMPC90ZXh0Pgo8L3N2Zz4K",
    desc: "World leader in intralogistics. Electric, diesel and LPG forklift trucks, warehouse equipment, racking systems and fully automated solutions. 100+ years of innovation.",
    color: "#FF6600",
    gradient: "from-[#FF6600] to-[#FF8833]",
    tagline: "Simply Efficient",
  },
  {
    name: "HÖRMANN",
    logo: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzAwMzM2NiIvPgogIDxyZWN0IHg9IjUwIiB5PSIxMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRkZCODAwIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cmVjdCB4PSI2NSIgeT0iMjUiIHdpZHRoPSI3MCIgaGVpZ2h0PSIzMCIgZmlsbD0iI0ZGQjgwMCIvPgogIDx0ZXh0IHg9IjEwMCIgeT0iODgiIGZvbnQtZmFtaWx5PSJBcmlhbCBCbGFjayIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0iI0ZGQjgwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOWUk1BTk48L3RleHQ+Cjwvc3ZnPgo=",
    desc: "Europe's largest manufacturer of doors. Industrial sectional doors, high-speed PVC doors, garage doors, loading technology and entrance doors.",
    color: "#FFB800",
    gradient: "from-[#003366] to-[#004488]",
    tagline: "Innovation für Tor und Tür",
  },
  {
    name: "HAULOTTE",
    logo: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9IndoaXRlIi8+CiAgPHRleHQgeD0iMjAiIHk9IjUyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjgiIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiM2NjYiIGxldHRlci1zcGFjaW5nPSI0Ij5IYXVsb3R0ZTwvdGV4dD4KICA8cG9seWdvbiBwb2ludHM9IjE1NSwyNSAxODUsNDAgMTU1LDU1IiBmaWxsPSIjRTMwNjEzIi8+CiAgPHBvbHlnb24gcG9pbnRzPSIxNzAsMjUgMjAwLDQwIDE3MCw1NSIgZmlsbD0iI0UzMDYxMyIvPgo8L3N2Zz4K",
    desc: "World leading manufacturer of aerial work platforms. Scissor lifts, telescopic booms, telehandlers and vertical masts.",
    color: "#E30613",
    gradient: "from-[#E30613] to-[#ff3344]",
    tagline: "Reach New Heights",
  },
  {
    name: "INKEMA",
    logo: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9IndoaXRlIi8+CiAgPHRleHQgeD0iMTAwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIEJsYWNrLCBJbXBhY3QiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9IiNENEEwMTciIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSItMSI+SW5rZW1hPC90ZXh0Pgo8L3N2Zz4K",
    desc: "Spanish specialists in loading bays and industrial doors. Dock levellers, shelters, high-speed doors and complete loading dock solutions.",
    color: "#D4A017",
    gradient: "from-[#D4A017] to-[#e6b800]",
    tagline: "Loading Bay Solutions",
  },
  {
    name: "BMP",
    logo: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9IndoaXRlIi8+CiAgPHRleHQgeD0iMTAwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIEJsYWNrIiBmb250LXNpemU9IjQyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSIjMzMzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMzUgMTAwIDQ1KSI+Qk1QPC90ZXh0Pgo8L3N2Zz4K",
    desc: "PT Berca Mandiri Perkasa. Forklift sales, rental, service and spare parts for heavy duty industrial operations.",
    color: "#333333",
    gradient: "from-[#333333] to-[#555555]",
    tagline: "Heavy Duty Solutions",
  },
  {
    name: "DITEC",
    logo: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgdmVyc2lvbj0iMS4xIgogICBpZD0ic3ZnMiIKICAgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIKICAgd2lkdGg9IjMwNi42NjQiCiAgIGhlaWdodD0iMTI1LjU5ODkzIgogICB2aWV3Qm94PSIwIDAgMzA2LjY2NCAxMjUuNTk4OTMiCiAgIHNvZGlwb2RpOmRvY25hbWU9ImRpdGVjIGxvZ28gMjAxOV9DTVlLLmFpIj48bWV0YWRhdGEKICAgICBpZD0ibWV0YWRhdGE4Ij48cmRmOlJERj48Y2M6V29yawogICAgICAgICByZGY6YWJvdXQ9IiI+PGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+PGRjOnR5cGUKICAgICAgICAgICByZGY6cmVzb3VyY2U9Imh0dHA6Ly9wdXJsLm9yZy9kYy9kY21pdHlwZS9TdGlsbEltYWdlIiAvPjwvY2M6V29yaz48L3JkZjpSREY+PC9tZXRhZGF0YT48ZGVmcwogICAgIGlkPSJkZWZzNiI+PGNsaXBQYXRoCiAgICAgICBjbGlwUGF0aFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIKICAgICAgIGlkPSJjbGlwUGF0aDE4Ij48cGF0aAogICAgICAgICBkPSJNIDAsOTQuMTk5IEggMjI5Ljk5OCBWIDAgSCAwIFoiCiAgICAgICAgIGlkPSJwYXRoMTYiIC8+PC9jbGlwUGF0aD48L2RlZnM+PHNvZGlwb2RpOm5hbWVkdmlldwogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgICBib3JkZXJvcGFjaXR5PSIxIgogICAgIG9iamVjdHRvbGVyYW5jZT0iMTAiCiAgICAgZ3JpZHRvbGVyYW5jZT0iMTAiCiAgICAgZ3VpZGV0b2xlcmFuY2U9IjEwIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwIgogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSI2NDAiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iNDgwIgogICAgIGlkPSJuYW1lZHZpZXc0IiAvPjxnCiAgICAgaWQ9ImcxMCIKICAgICBpbmtzY2FwZTpncm91cG1vZGU9ImxheWVyIgogICAgIGlua3NjYXBlOmxhYmVsPSJkaXRlYyBsb2dvIDIwMTlfQ01ZSyIKICAgICB0cmFuc2Zvcm09Im1hdHJpeCgxLjMzMzMzMzMsMCwwLC0xLjMzMzMzMzMsMCwxMjUuNTk4OTMpIj48ZwogICAgICAgaWQ9ImcxMiI+PGcKICAgICAgICAgaWQ9ImcxNCIKICAgICAgICAgY2xpcC1wYXRoPSJ1cmwoI2NsaXBQYXRoMTgpIj48ZwogICAgICAgICAgIGlkPSJnMjAiCiAgICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQuODI4MSwxNS4xMTA5KSI+PHBhdGgKICAgICAgICAgICAgIGQ9Im0gMCwwIGggOS4wMDQgYyA1LjE3NCwwLjEwMyAxMS41OTEsMC4yMDYgMTYuMzUyLDQuMjQzIDMuMzEyLDMuMDAyIDYuMzE0LDkuMDA0IDYuMzE0LDE4LjgzNiAwLDMuMzExIC0wLjIwNywxMS4wNzMgLTQuOTY3LDE2Ljk3MiAtNS4xNzcsNi40MTcgLTExLjQ4OCw2LjcyOCAtMTcuMzg5LDcuMDM4IEggMCBaIG0gMTAuODY3LDU5LjUwOSBjIDguMjc5LC0wLjIwNyAxOC4xMTIsLTAuNTE4IDI2LjgwNiwtOS4yMTEgOS4yMSwtOS4zMTUgOS41MjEsLTIxLjgzNyA5LjUyMSwtMjcuMTE1IDAsLTUuMzgyIC0wLjYyMSwtMTAuNzY0IC0yLjM4MSwtMTYuMDQyIC02LjkzMywtMjAuOTA2IC0yNC4yMTgsLTIwLjcgLTM1LjcwNSwtMjAuNyBIIC0xNC44IGMgLTAuMDQxLDY0LjE4MyAtMC4wMjUsNjQuNzQyIC0wLjAyNSw2Ni41NDggMCw0LjE0NyAyLjUzLDYuNTA5IDYuNTgyLDYuNTA5IDUuNTMsLTAuMDExIDE5LjExLDAuMDExIDE5LjExLDAuMDExIgogICAgICAgICAgICAgc3R5bGU9ImZpbGw6IzFhMTcxYjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIKICAgICAgICAgICAgIGlkPSJwYXRoMjIiIC8+PC9nPjxwYXRoCiAgICAgICAgICAgZD0iTSA4My40NDgsMS41NTMgSCA2OS45OTQgdiA1MS43NDggaCAxMy40NTQgeiIKICAgICAgICAgICBzdHlsZT0iZmlsbDojMWExNzFiO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoMjQiIC8+PGcKICAgICAgICAgICBpZD0iZzI2IgogICAgICAgICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwOC44MDI3LDI1LjY2NzUpIj48cGF0aAogICAgICAgICAgICAgZD0ibSAwLDAgYyAwLjEwNCwtNi4yMSAwLjEwNCwtNi44MzIgMC40MTUsLTguMzg0IDAuNjIsLTIuNTg3IDEuNzU5LC00Ljg2NCA3LjI0NCwtNC44NjQgMS4wMzUsMCAyLjA3LDAuMTA0IDMuNDE1LDAuMjA2IHYgLTExLjc5NyBjIC0yLjQ4NSwtMC4yMDYgLTUuMjc4LC0wLjUxOCAtOS4wMDQsLTAuNTE4IC01LjU4OSwwIC04LjA3MiwwLjYyIC05LjkzNiwxLjU1MyAtNC45NjcsMi42OTEgLTUuMDcxLDcuNTU1IC01LjE3NSwxMC44NjUgdiAzMS40NjQgaCAtNy4xNDEgdiA5LjEwNyBoIDcuMTQxIFYgNDAuNjUxIEggMCBWIDI3LjYzMiBIIDExLjA3NCBWIDE4LjUyNSBIIDAgWiIKICAgICAgICAgICAgIHN0eWxlPSJmaWxsOiMxYTE3MWI7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgICBpZD0icGF0aDI4IiAvPjwvZz48ZwogICAgICAgICAgIGlkPSJnMzAiCiAgICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU5LjcyMjYsMzQuNDY0NCkiPjxwYXRoCiAgICAgICAgICAgICBkPSJtIDAsMCBjIC0wLjIwOCwyLjY5MSAtMS4wMzUsNC44NjMgLTIuODk2LDYuNzI1IC0xLjY1NywxLjY1OCAtNC4zNDksMi45IC03LjU1NywyLjkgLTIuNTg3LDAgLTUuMDcxLC0wLjcyNSAtNy4xNDEsLTIuMzc5IEMgLTIwLjgwMyw0LjY1NyAtMjEuNDIzLDEuNzU5IC0yMS44MzcsMCBaIG0gMTQuOTA0LC0yMi40NTkgYyAtMS4zNDcsLTEuNzU5IC0yLjg5OCwtNC4wMzUgLTYuMTA1LC02LjQxOCAtNS4yNzksLTMuOTMyIC0xMS44LC01LjQ4NCAtMTcuNDkzLC01LjQ4NCAtMTUuODM1LDAgLTI3LjMyMywxMS41OSAtMjcuMzIzLDI3Ljg0IDAsMTYuMjQ5IDEwLjk3MiwyNi45MDggMjUuODczLDI2LjkwOCA1LjQ4NiwwIDEyLjgzNSwtMS4yNDEgMTkuMDQzLC04LjY5NCBDIDE0LjgsNC40NDkgMTUuNDIsLTMuODMxIDE1LjYyOCwtOS41MjIgaCAtMzcuNDY1IGMgMC4xMDQsLTEuNDQ5IDAuMzExLC0zLjYyMiAxLjQ0OSwtNS42OTMgMS44NjMsLTMuNzI1IDYuMjA5LC02LjkzNCAxMi40MiwtNi45MzQgNi44MywwIDEwLjAzOCwzLjkzNCAxMS43OTYsNi4xMDcgeiIKICAgICAgICAgICAgIHN0eWxlPSJmaWxsOiMxYTE3MWI7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgICBpZD0icGF0aDMyIiAvPjwvZz48ZwogICAgICAgICAgIGlkPSJnMzQiCiAgICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjI5Ljk5OCwxNS41MjQ0KSI+PHBhdGgKICAgICAgICAgICAgIGQ9Im0gMCwwIGMgLTEuNjU2LC0zLjMxMyAtNy43NjMsLTE1LjUyNCAtMjMuOTA3LC0xNS41MjQgLTE0LjQ4OSwwIC0yNi4zOTMsMTAuMzUgLTI2LjM5MywyNy4zMjMgMCwxNy40OSAxMi45MzgsMjcuNTI4IDI2LjkwOSwyNy41MjggNi44MywwIDE4LjIxNSwtMi42ODkgMjMuMzkxLC0xNS45MzggbCAtMTIuMzE4LC02LjEwNSBjIC0wLjkzLDIuNjkxIC0zLjUxOCw5LjUyIC0xMS4yOCw5LjUyIC03LjI0NCwwIC0xMi44MzIsLTYuNTE5IC0xMi44MzIsLTE0LjkwMiAwLC04LjY5NCA1LjU4OCwtMTQuNDkgMTMuMTQzLC0xNC40OSA2LjI1OSwwIDguNTk0LDMuNzY3IDkuMzQ2LDQuOTk5IDEuMjczLDIuNDMxIDQuMjYzLDMuMTM1IDYuNDIsMi4wMSBDIC02LjY5NiwzLjkzNCAwLDAgMCwwIgogICAgICAgICAgICAgc3R5bGU9ImZpbGw6IzFhMTcxYjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIKICAgICAgICAgICAgIGlkPSJwYXRoMzYiIC8+PC9nPjxnCiAgICAgICAgICAgaWQ9ImczOCIKICAgICAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5Ni43ODYxLDc2LjkxNikiPjxwYXRoCiAgICAgICAgICAgICBkPSJtIDAsMCAtMjYuNjc5LC0xOS4zMjEgdiA4LjU0MyBsIDIzLjExNSwyOC4wNjEgeiIKICAgICAgICAgICAgIHN0eWxlPSJmaWxsOiNlNTM1MzQ7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgICBpZD0icGF0aDQwIiAvPjwvZz48L2c+PC9nPjwvZz48L3N2Zz4K",
    desc: "Automatic doors and gate systems. Industrial, commercial and residential door solutions with advanced automation.",
    color: "#1a171b",
    gradient: "from-[#1a171b] to-[#333]",
    tagline: "Smart Automation",
  },
];

function Particles() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle bg-[#d4890a]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-[#0a0f1c] overflow-hidden">
        {/* Animated grid */}
        <div className="absolute inset-0 hero-grid-animated opacity-40" />

        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-blue-500/3 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-purple-500/3 rounded-full blur-[100px]" />

        {/* Particles */}
        <Particles />

        {/* Morphing shape */}
        <div className="absolute top-20 right-20 w-64 h-64 border border-[#d4890a]/10 animate-morph hidden lg:block" />
        <div className="absolute bottom-32 left-10 w-48 h-48 border border-blue-400/10 animate-morph delay-1000 hidden lg:block" />

        {/* Floating orbs */}
        <div className="absolute top-32 left-16 w-3 h-3 bg-[#f0a500]/40 rounded-full animate-float hidden sm:block" />
        <div className="absolute top-52 right-32 w-2 h-2 bg-blue-400/40 rounded-full animate-float delay-300 hidden sm:block" />
        <div className="absolute bottom-40 left-1/3 w-2.5 h-2.5 bg-purple-400/30 rounded-full animate-float delay-500 hidden sm:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 ${mounted ? "animate-fade-up" : "opacity-0"}`}>
              <div className="w-2 h-2 bg-[#d4890a] rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-white/60 uppercase tracking-widest">Warehouse Total Solution Provider</span>
            </div>

            {/* Main heading */}
            <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 ${mounted ? "animate-hero-text delay-200" : "opacity-0"}`}>
              SPACE{" "}
              <span className="text-gradient">SAVER</span>
              <br />
              <span className="text-white/20">INTERNATIONAL</span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg sm:text-xl text-white/40 max-w-2xl mb-6 leading-relaxed ${mounted ? "animate-fade-up delay-500" : "opacity-0"}`}>
              We exclusively specialize in providing space. From racking systems to forklift trucks, industrial doors to access platforms — we are your complete warehousing partner.
            </p>

            {/* Accent line */}
            <div className={`mb-10 ${mounted ? "animate-fade-up delay-600" : "opacity-0"}`}>
              <div className="accent-line-animated" style={{ animationDelay: "0.8s" }} />
            </div>

            {/* CTA */}
            <div className={`flex flex-wrap gap-4 ${mounted ? "animate-fade-up delay-700" : "opacity-0"}`}>
              <Link
                href="/services"
                className="group relative px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Explore Products
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#a06800] to-[#d4890a] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 border-2 border-white/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500 hover:bg-white/5"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500 hover:bg-white/5"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 hidden sm:flex">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Scroll</span>
            <div className="w-5 h-9 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-[#d4890a] rounded-full scroll-indicator" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-16 px-4 sm:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="glass-dark rounded-2xl p-6 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 shadow-2xl shadow-black/30">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
                  <CountUp target={stat.value} />
                  <span className="text-gradient">{stat.suffix}</span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/30 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-28 sm:py-36 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">About Us</span>
                <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c] leading-tight mb-6">
                  We Exclusively Specialize in{" "}
                  <span className="text-gradient">Providing Space</span>
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  SPACE SAVER INTL was established in 2004 with modern ideas and up to date standards, having vision for the future of industrial and commercial projects. We became one of the main solutions providers for racking and advanced storage solutions, material handling equipment, forklift trucks, industrial doors and loading technology equipment.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  Operating from Marka, Amman, we serve clients across Jordan and neighboring countries with unchallenged dedication to quality, competitive pricing, and comprehensive after-sales service.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#0a0f1c] hover:bg-[#1a3a6b] text-white rounded-xl font-semibold transition-all duration-500 group"
                >
                  Our Full Story
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#d4890a]/10 to-blue-500/10 rounded-3xl blur-3xl" />
                <div className="relative bg-gradient-to-br from-[#0a0f1c] to-[#111827] rounded-2xl p-8 text-white shadow-2xl">
                  <div className="space-y-6">
                    {[
                      { title: "Quality Guaranteed", desc: "Premium products from world-class manufacturers" },
                      { title: "Full Service", desc: "Design, supply, installation, and maintenance" },
                      { title: "Regional Coverage", desc: "Serving Jordan and the entire Middle East" },
                      { title: "After-Sales Support", desc: "Comprehensive maintenance and spare parts" },
                    ].map((item, i) => (
                      <div key={item.title} className="flex items-start gap-4 group">
                        <div className="bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-xl p-2.5 shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-[#d4890a]/20">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-bold text-sm mb-0.5">{item.title}</h3>
                          <p className="text-xs text-white/40">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d4890a]/3 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16 sm:mb-20">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">What We Do</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0a0f1c]">Our Products</h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.08}>
                <Link href="/services" className="group block">
                  <div className="service-card glass-card rounded-2xl overflow-hidden h-full">
                    {/* Image */}
                    <div className="image-overlay h-48">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    {/* Content */}
                    <div className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        {service.icon}
                      </div>
                      <h3 className="font-bold text-lg text-[#0a0f1c] mb-2 group-hover:text-[#d4890a] transition-colors">{service.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">{service.desc}</p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#0a0f1c] hover:bg-[#1a3a6b] text-white rounded-xl font-bold transition-all duration-500 group"
              >
                View All Products
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Clients Marquee */}
      <section className="py-16 sm:py-20 bg-[#0a0f1c] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4890a]/5 rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <ScrollReveal>
            <div className="text-center">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Trusted By</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">Our Clients</h2>
            </div>
          </ScrollReveal>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0a0f1c] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0a0f1c] to-transparent z-10" />
          <div className="flex marquee-fast sm:marquee">
            {[...clients, ...clients, ...clients].map((client, i) => (
              <div key={i} className="flex-shrink-0 px-3 sm:px-6 py-3">
                <div className="glass rounded-lg sm:rounded-xl px-5 sm:px-8 py-3 sm:py-5 whitespace-nowrap">
                  <span className="text-white/40 font-semibold text-xs sm:text-sm tracking-wide">{client}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Dealers */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4890a]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Authorized Dealer</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a0f1c]">Our Agencies</h2>
              <p className="text-gray-400 mt-4 max-w-xl mx-auto">Exclusive partnerships with world-class manufacturers for complete warehousing solutions</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {brands.map((brand, i) => (
              <ScrollReveal key={brand.name} delay={i * 0.08}>
                <div className="group relative">
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 h-full flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[170px] relative overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${brand.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${brand.color}08 0%, transparent 70%)` }} />
                    <div className="h-16 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-500 relative z-10">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-14 max-w-[120px] object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          target.nextElementSibling?.classList.remove("hidden");
                        }}
                      />
                      <span className="hidden font-black text-xl" style={{ color: brand.color }}>{brand.name}</span>
                    </div>
                    <h3 className="font-bold text-sm text-[#0a0f1c] relative z-10">{brand.name}</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5 relative z-10 uppercase tracking-widest">{brand.tagline}</p>
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 z-50 group-hover:translate-y-0 translate-y-2">
                    <div className="rounded-2xl p-5 shadow-2xl relative" style={{ background: `linear-gradient(135deg, ${brand.color}f0, ${brand.color}cc)` }}>
                      <div className="flex items-center gap-3 mb-2">
                        <img src={brand.logo} alt={brand.name} className="h-6 object-contain brightness-0 invert" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        <span className="font-bold text-white text-sm">{brand.name}</span>
                      </div>
                      <p className="text-white/80 text-xs leading-relaxed">{brand.desc}</p>
                    </div>
                    <div className="w-3 h-3 rotate-45 mx-auto -mt-1.5" style={{ background: `${brand.color}cc` }} />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-[#0a0f1c]">The SPS Advantage</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Warehouse Total Solution", desc: "We don't sell products alone. We study your construction and plans to provide complete solutions for storage, forklifts, doors and more.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" },
              { title: "20+ Years Experience", desc: "Established in 2004, we have over 20 years of expertise in providing warehousing solutions across Jordan and the Middle East.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              { title: "6 Maintenance Teams", desc: "Quick response with 6 dedicated maintenance teams ready to serve you. Well trained and equipped with latest tools.", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
              { title: "Spare Parts Warehouse", desc: "Our own spare parts warehouse ensures no delays. If not in stock, obtained in a short time.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
              { title: "Battery Services", desc: "Latest equipment for battery inspection, diagnosis, repairs and regeneration for lead acid batteries.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { title: "Regional Coverage", desc: "Serving clients across Jordan and neighboring countries with unchallenged dedication to quality.", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4890a] to-[#a06800] flex items-center justify-center text-white mb-5 shadow-lg shadow-[#d4890a]/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg text-[#0a0f1c] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Get Started</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0a0f1c] mb-6">
              Ready to Optimize{" "}
              <span className="text-gradient">Your Warehouse?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Contact us today for a free consultation. Our team will help you find the perfect solution for your warehousing needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]"
              >
                <span className="flex items-center gap-3">
                  Contact Us
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <a
                href="tel:+96264899800"
                className="px-8 py-4 border-2 border-[#0a0f1c]/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-[#0a0f1c]/60 hover:text-[#0a0f1c] transition-all duration-500"
              >
                Call: +962 6 4899 800
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
