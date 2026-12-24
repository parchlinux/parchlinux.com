import type { DownloadItem } from "@/types";

const downloads: DownloadItem[] = [
  {
    logo: "/images/download/kde.png",
    title: "kde",
    description: "kde",
    image: "/images/download/kde-desktop.png",
    hashs: [
      {
        version: "x64",
        hash: "8476893e34729afa705cd98954712187",
      },
    ],
    links: [
      {
        version: "x64",
        title: "x64",
        size: "3.4 GiB",
        date: "2026-07-08",
        color: "parch-blue",
        href: "https://mirror.parchlinux.ir/plasma/Parchlinux-plasma-latest.iso",
      },
    ],
  },
  {
    logo: "/images/download/gnome.png",
    title: "gnome",
    description: "gnome",
    image: "/images/download/gnome-desktop.png",
    hashs: [
      {
        version: "x64",
        hash: "e26d97936ce3a874f0ae194e9fcf8b9b",
      },
    ],
    links: [
      {
        version: "x64",
        title: "x64",
        size: "2.8 GiB",
        date: "2026-07-08",
        color: "parch-blue",
        href: "https://mirror.parchlinux.ir/gnome/Parchlinux-gnome-latest.iso",
      },
    ],
  },
  {
    logo: "/images/download/xfce.png",
    title: "xfce",
    description: "xfce",
    image: "/images/download/xfce-desktop.png",
    hashs: [
      {
        version: "x64",
        hash: "1e02b66eb4e31c169153a0adde66ff7e",
      },
    ],
    links: [
      {
        version: "x64",
        title: "x64",
        size: "2.8 GiB",
        date: "2026-07-09",
        color: "parch-blue",
        href: "https://mirror.parchlinux.ir/XFCE/Parchlinux-XFCE-latest.iso",
      },
    ],
  },
  {
    logo: "/images/download/hyprland.png",
    title: "hyprland",
    description: "hyprland",
    image: "/images/download/hyprland-desktop.png",
    isRC: true,
    hashs: [
      {
        version: "x64",
        hash: "2b5dc8c573818452d4ed6dcecd8eb631",
      },
    ],
    links: [
      {
        version: "x64",
        title: "x64",
        size: "3.3 GiB",
        date: "2026-10-01",
        color: "parch-blue",
        href: "https://mirror.parchlinux.ir/hyprland/Parchlinux-hyprland-latest.iso",
      },
    ],
  },
  {
    logo: "/images/download/labwc.svg",
    title: "lite",
    description: "lite",
    image: "/images/download/lite-desktop.png",
    hashs: [
      {
        version: "x64",
        hash: "d2ace0665e07853b544ec097f444d6c5d5210847c1e6e42591d2aeeb55f9f7921a4a2b9d285e8e52b7168f4789ef7838a5d4312ec9938808dce2ad4755a4a839",
      },
    ],
    links: [
      {
        version: "x64",
        title: "x64",
        size: "2.8 GiB",
        date: "2026-12-23",
        color: "parch-blue",
        href: "https://s3.parchlinux.com/release/lite/Parchlinux-lite-2026.12.23.iso",
      },
    ],
  },
];

export default downloads;
