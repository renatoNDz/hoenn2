import type { Character } from "@/lib/types";
import { ALL_SKILLS, cloneSkill } from "./skills";

export const CHARACTERS: Character[] = [
  {
    id: "treecko",
    name: "Treecko",
    title: "Hoenn Grass Starter",
    description: "Fast and precise. Pressures enemies with clean damage and sustain across long route chains.",
    spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/252.png`,
    types: ["grass"],
    color: "green",
    baseStats: { maxHp: 70, attack: 14, defense: 8, speed: 18 },
    starterSkills: [
      cloneSkill(ALL_SKILLS.leaf_blade),
      cloneSkill(ALL_SKILLS.absorb),
      cloneSkill(ALL_SKILLS.harden),
    ],
  },
  {
    id: "torchic",
    name: "Torchic",
    title: "Hoenn Fire Starter",
    description: "Explosive damage and aggressive pacing. Great for pushing risky trainer branches.",
    spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/255.png`,
    types: ["fire"],
    color: "orange",
    baseStats: { maxHp: 60, attack: 18, defense: 6, speed: 14 },
    starterSkills: [
      cloneSkill(ALL_SKILLS.ember),
      cloneSkill(ALL_SKILLS.blaze_kick),
      cloneSkill(ALL_SKILLS.harden),
    ],
  },
  {
    id: "mudkip",
    name: "Mudkip",
    title: "Hoenn Water Starter",
    description: "Reliable and bulky. The safest starter for deep runs and steadier boss floors.",
    spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/258.png`,
    types: ["water"],
    color: "blue",
    baseStats: { maxHp: 90, attack: 12, defense: 14, speed: 10 },
    starterSkills: [
      cloneSkill(ALL_SKILLS.water_gun),
      cloneSkill(ALL_SKILLS.muddy_water),
      cloneSkill(ALL_SKILLS.endure),
    ],
  },
];

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map(c => [c.id, c]));
