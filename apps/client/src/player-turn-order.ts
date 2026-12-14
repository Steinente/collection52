import type { AnyGameView, DurakGameView } from "./models";

export function durakThrower(game: DurakGameView) {
  const defenderIndex = game.players.findIndex((p) => p.id === game.defenderId);
  const original = game.players.find((p) => p.id === game.roundAttackerId);
  const afterDefender = [
    ...game.players.slice(defenderIndex + 1),
    ...game.players.slice(0, defenderIndex),
  ];
  return [original, ...afterDefender.filter((p) => p.id !== original?.id)].find(
    (p) =>
      p &&
      !p.eliminated &&
      p.id !== game.defenderId &&
      (p.handCount ?? p.hand.length) > 0 &&
      !game.passedPlayerIds.includes(p.id),
  );
}

export function playerTurnOrder(game: AnyGameView) {
  let orderedIds = game.players
    .filter((player) => !("eliminated" in player && player.eliminated))
    .map((player) => player.id);

  if ("activePlayerIds" in game) {
    orderedIds = game.activePlayerIds;
  }
  const direction = "direction" in game ? game.direction : 1;

  let currentId: string | undefined;
  if ("attackerId" in game) {
    if (game.phase === "attack") currentId = game.attackerId;
    if (game.phase === "defense") currentId = game.defenderId;
    if (game.phase === "throw-in") currentId = durakThrower(game)?.id;
  } else if (game.phase !== "finished" && game.phase !== "round-ended") {
    currentId = game.currentPlayerId;
  }

  return { orderedIds, currentId, direction };
}
