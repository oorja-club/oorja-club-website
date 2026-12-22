import rawClubData from "../../public/data/club-data.json" with { type: "json" };
import type { ClubDataBundle } from "../types/domain.ts";

export const DEFAULT_CLUB_DATA = rawClubData as ClubDataBundle;
