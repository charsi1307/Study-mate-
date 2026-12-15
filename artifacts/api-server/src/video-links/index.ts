import { englishVideoLinks } from "./english";
import { hindiVideoLinks } from "./hindi";
import { mathematicsVideoLinks } from "./mathematics";
import { scienceVideoLinks } from "./science";
import { socialScienceVideoLinks } from "./social-science";
import type { ChapterVideoLink } from "./types";

export const videoLinksBySubject: Record<string, ChapterVideoLink[]> = {
  maths: mathematicsVideoLinks,
  science: scienceVideoLinks,
  "social-science": socialScienceVideoLinks,
  english: englishVideoLinks,
  hindi: hindiVideoLinks,
};