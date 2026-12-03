export interface KnowledgeMeterProps {
  /** 1 to 4, ScoutingModel.LevelOf's order plus one: Barely seen, Watched a few times, Seen enough to judge, Known inside out. 0 reads as 1. */
  level?: number;
  /** A sentence in place of the level's words. `false` hides the words, only where the same words stand beside it. */
  note?: string | false;
  style?: React.CSSProperties;
}
/** How well this player is known at all: four ordered segments and the game's words for the level. It explains the stars and the ranges beside it. */
export declare function KnowledgeMeter(props: KnowledgeMeterProps): JSX.Element;
