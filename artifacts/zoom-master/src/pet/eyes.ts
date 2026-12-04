import type { FamilyId } from "./kin";
import type { LifeForm } from "./life";
import { stageOf, type StageId } from "./stageArt";

type Eye = { x: number; y: number; w: number; h: number; lid: string };
type Gaze = { face: number; left: Eye; right: Eye };

/**
 * Each eye is a percentage of that stage picture.
 * The lid color is the green just above that eye, so a closed eye matches the face.
 */
const EYES: Record<FamilyId, Record<Exclude<StageId, "egg">, Gaze>> = {
  water: {
    baby: { face: 102.04, left: { x: 24.5, y: 44.0, w: 14.3, h: 17.0, lid: "#8bac0f" }, right: { x: 59.2, y: 44.0, w: 14.3, h: 17.0, lid: "#8bac0f" } },
    child: { face: 125.93, left: { x: 25.9, y: 36.8, w: 14.8, h: 14.0, lid: "#306230" }, right: { x: 59.3, y: 36.8, w: 14.8, h: 14.0, lid: "#8bac0f" } },
    teen: { face: 93.51, left: { x: 29.9, y: 44.4, w: 11.7, h: 16.0, lid: "#8bac0f" }, right: { x: 59.7, y: 44.4, w: 11.7, h: 16.0, lid: "#8bac0f" } },
    adult: { face: 80.85, left: { x: 33.0, y: 43.4, w: 9.6, h: 15.1, lid: "#306230" }, right: { x: 59.6, y: 43.4, w: 9.6, h: 15.1, lid: "#8bac0f" } },
  },
  fire: {
    baby: { face: 131.58, left: { x: 21.1, y: 54.0, w: 18.4, h: 17.0, lid: "#306230" }, right: { x: 63.2, y: 54.0, w: 18.4, h: 17.0, lid: "#8bac0f" } },
    child: { face: 144.68, left: { x: 23.4, y: 36.8, w: 17.0, h: 14.0, lid: "#306230" }, right: { x: 59.6, y: 36.8, w: 17.0, h: 14.0, lid: "#8bac0f" } },
    teen: { face: 96.0, left: { x: 28.0, y: 44.4, w: 12.0, h: 16.0, lid: "#8bac0f" }, right: { x: 56.0, y: 44.4, w: 13.3, h: 16.0, lid: "#8bac0f" } },
    adult: { face: 104.11, left: { x: 30.1, y: 42.1, w: 13.7, h: 15.1, lid: "#306230" }, right: { x: 60.3, y: 42.1, w: 12.3, h: 15.1, lid: "#8bac0f" } },
  },
  grass: {
    baby: { face: 111.11, left: { x: 24.4, y: 44.0, w: 15.6, h: 17.0, lid: "#306230" }, right: { x: 60.0, y: 44.0, w: 15.6, h: 17.0, lid: "#8bac0f" } },
    child: { face: 138.78, left: { x: 24.5, y: 38.2, w: 14.3, h: 14.0, lid: "#306230" }, right: { x: 59.2, y: 38.2, w: 16.3, h: 14.0, lid: "#8bac0f" } },
    teen: { face: 104.35, left: { x: 29.0, y: 45.8, w: 13.0, h: 14.6, lid: "#306230" }, right: { x: 59.4, y: 45.8, w: 13.0, h: 14.6, lid: "#306230" } },
    adult: { face: 89.41, left: { x: 31.8, y: 46.1, w: 10.6, h: 13.8, lid: "#306230" }, right: { x: 58.8, y: 46.1, w: 10.6, h: 13.8, lid: "#306230" } },
  },
  electric: {
    baby: { face: 96.15, left: { x: 23.1, y: 36.0, w: 15.4, h: 19.0, lid: "#8bac0f" }, right: { x: 61.5, y: 36.0, w: 15.4, h: 19.0, lid: "#306230" } },
    child: { face: 138.78, left: { x: 24.5, y: 44.1, w: 14.3, h: 14.0, lid: "#8bac0f" }, right: { x: 61.2, y: 44.1, w: 14.3, h: 14.0, lid: "#8bac0f" } },
    teen: { face: 153.19, left: { x: 23.4, y: 44.4, w: 17.0, h: 13.2, lid: "#306230" }, right: { x: 61.7, y: 44.4, w: 17.0, h: 13.2, lid: "#8bac0f" } },
    adult: { face: 143.4, left: { x: 22.6, y: 46.1, w: 18.9, h: 13.8, lid: "#306230" }, right: { x: 62.3, y: 46.1, w: 17.0, h: 13.8, lid: "#306230" } },
  },
};

export function stageGaze(family: FamilyId, form: LifeForm): Gaze {
  const stage = stageOf(form);
  return stage === "egg" ? EYES[family].baby : EYES[family][stage];
}
