export type PublicationStatus = "published" | "preprint" | "under-review";

export const publicationTopics = ["Robotics", "Other Topics"] as const;
export type PublicationTopic = (typeof publicationTopics)[number];

export interface Publication {
  title: string;
  authors: string[];
  venue?: string;
  year: number;
  status: PublicationStatus;
  topic: PublicationTopic;
  oral?: boolean;
  thumbnail?: string;
  links?: {
    paper?: string;
    code?: string;
    project?: string;
  };
  abstract?: string;
}

import traThumbnail from "@/assets/icons/portfolio_tra.png";
import tssThumbnail from "@/assets/icons/tss.png";
import taeThumbnail from "@/assets/icons/portfolio_tae.png"
import hiddenFailureThumbnail from "@/assets/icons/hidden_failure.png";
import nearMissThumbnail from "@/assets/icons/nearmiss.png";

export const publications: Publication[] = [
  {
    title: "Vision-Language Reward Models Confuse Near-Misses with Successes in Robot Manipulation",
    authors: ["Kevin Yang", "Kanpat Vesessook", "Aaron Zhang"],
    venue: "ICLR",
    year: 2027,
    status: "published",
    topic: "Robotics",
    thumbnail: nearMissThumbnail,
    links: {
      paper: "https://arxiv.org/abs/2612.30279",
      code: "https://github.com/Keviny2007/nearmiss",
      project: "https://nearmiss-eval.github.io/",
    },
  },
  {
    title: "Hidden Failure Modes in Latent World-Model Planning from Offline Data",
    authors: ["Kanpat Vesessook*", "Kevin Yang*"],
    venue: "ICML Demo Workshop",
    year: 2026,
    status: "published",
    topic: "Robotics",
    oral: true,
    thumbnail: hiddenFailureThumbnail,
    links: { paper: "https://openreview.net/pdf?id=kS01rTyQ9s" },
  },
  {
    title: "Temporal Reversal Asymmetry: A Physics-Inspired Metric For Evaluation World Models",
    authors: ["Kanpat Vesessook*", "Kevin Yang*"],
    venue: "ICLR Workshop World Models",
    year: 2026,
    status: "published",
    topic: "Robotics",
    thumbnail: traThumbnail,
    links: { paper: "https://openreview.net/attachment?id=WVaRlnc23g&name=pdf" },
  },
  {
    title: "Less is More: On Data Redundancy in VLA Training",
    authors: ["Kevin Yang*", "Tony Yang*"],
    venue: "DATA-FM @ ICLR",
    year: 2026,
    status: "published",
    topic: "Robotics",
    thumbnail: tssThumbnail,
    links: { paper: "https://openreview.net/pdf?id=bG8gPlSYvg" },
  },
  {
    title: "Towards Learning Representations of Policies in Two-Player Zero-Sum Imperfect-Information Games",
    authors: ["Kevin Wang*", "Kevin Yang*", "Arjun Prakash*"],
    venue: "ICML NeXT-Game Workshop",
    year: 2026,
    status: "published",
    topic: "Other Topics",
    oral: true,
    thumbnail: taeThumbnail,
    links: { paper: "https://arxiv.org/abs/2607.01498" },
  },
];
