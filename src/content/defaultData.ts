import rawClubData from "../../public/data/club-data.json" with { type: "json" };
import { normalizeClubBundle } from "../lib/clubDataNormalize.ts";
import type { ClubDataBundle } from "../types/domain.ts";

const RAW_BUNDLE = rawClubData as ClubDataBundle;

export const DEFAULT_CLUB_DATA: ClubDataBundle = normalizeClubBundle(
  RAW_BUNDLE,
  RAW_BUNDLE
);
