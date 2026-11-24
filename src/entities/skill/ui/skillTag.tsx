import type { Skill } from '../model/types';
import styles from './skillTag.module.css';

export interface SkillTagProps {
  skill: Skill;
  color: string;
}

export function SkillTag({ skill, color }: SkillTagProps) {
  return (
    <div
      className={styles.tag}
      style={{ backgroundColor: color }}
      title={skill.title}
    >
      <span className={styles.text}>{skill.title}</span>
    </div>
  );
}
