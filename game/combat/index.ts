import type { BattleLogEntry, BattleState, Combatant, Enemy, Skill } from "@/lib/types";
import { SeededRNG } from "@/game/rng";

export function makeLogEntry(
  turn: number,
  text: string,
  type: BattleLogEntry["type"],
): BattleLogEntry {
  return { id: `${turn}_${Math.random().toString(36).slice(2, 7)}`, turn, text, type };
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getPrimarySkill(skills: Skill[], fallbackType: Combatant["types"][number]): Skill {
  return skills[0] ?? {
    id: "basic_hit",
    name: "Golpe",
    description: "Ataque basico.",
    energyCost: 0,
    category: "attack",
    target: "enemy",
    baseDamage: 8,
    cooldown: 0,
    currentCooldown: 0,
    pokemonType: fallbackType,
  };
}

export function calculateDamage(
  attacker: Combatant,
  defender: Combatant,
  skill: Skill,
  rng: SeededRNG,
) {
  const basePower = skill.baseDamage ?? 8;
  const variance = rng.float(0.9, 1.1);
  const raw = basePower + attacker.stats.attack * 1.35 - defender.stats.defense * 0.55;
  return Math.max(1, Math.floor(raw * variance));
}

export function createBattleState(
  player: Combatant,
  enemies: Enemy[],
  skills: Skill[],
): BattleState {
  return {
    phase: "player_turn",
    turn: 1,
    player: { ...player, statusEffects: [], shield: 0 },
    enemies: enemies.map((enemy) => ({ ...enemy, statusEffects: [], shield: 0 })),
    playerEnergy: 0,
    maxEnergy: 0,
    playerSkills: skills.map((skill) => ({ ...skill, currentCooldown: 0 })),
    log: [makeLogEntry(1, "El combate comienza.", "info")],
    selectedSkillId: null,
  };
}

export function resolveAutoBattle(
  battle: BattleState,
  rng: SeededRNG,
): BattleState {
  const playerSkill = getPrimarySkill(battle.playerSkills, battle.player.types[0] ?? "normal");
  const enemy = { ...battle.enemies[0] };
  const enemySkill = getPrimarySkill(enemy.skillPool, enemy.types[0] ?? "normal");

  let player = { ...battle.player };
  let currentEnemy = enemy;
  const log = [...battle.log];
  let turn = 1;

  while (player.stats.hp > 0 && currentEnemy.stats.hp > 0 && turn <= 24) {
    const playerStarts = player.stats.speed >= currentEnemy.stats.speed;
    const order: Array<"player" | "enemy"> = playerStarts ? ["player", "enemy"] : ["enemy", "player"];

    for (const actor of order) {
      if (player.stats.hp <= 0 || currentEnemy.stats.hp <= 0) break;

      if (actor === "player") {
        const damage = calculateDamage(player, currentEnemy, playerSkill, rng);
        currentEnemy = {
          ...currentEnemy,
          stats: {
            ...currentEnemy.stats,
            hp: clamp(currentEnemy.stats.hp - damage, 0, currentEnemy.stats.maxHp),
          },
        };
        log.push(makeLogEntry(turn, `${player.name} usa ${playerSkill.name} y hace ${damage} de dano.`, "damage"));
      } else {
        const damage = calculateDamage(currentEnemy, player, enemySkill, rng);
        player = {
          ...player,
          stats: {
            ...player.stats,
            hp: clamp(player.stats.hp - damage, 0, player.stats.maxHp),
          },
        };
        log.push(makeLogEntry(turn, `${currentEnemy.name} usa ${enemySkill.name} y hace ${damage} de dano.`, "damage"));
      }
    }

    turn += 1;
  }

  const victory = player.stats.hp > 0 && currentEnemy.stats.hp <= 0;
  log.push(
    makeLogEntry(
      turn,
      victory ? `${player.name} gana el combate.` : `${player.name} fue derrotado.`,
      victory ? "info" : "damage",
    ),
  );

  return {
    ...battle,
    phase: victory ? "victory" : "defeat",
    turn,
    player,
    enemies: [{ ...currentEnemy }],
    log: log.slice(-14),
  };
}
