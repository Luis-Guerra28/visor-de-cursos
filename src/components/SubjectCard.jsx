import React from 'react';
import styles from './SubjectCard.module.css';

const SubjectCard = ({ subject, availableSubjects, completedSubjects, onSubjectClick }) => {
  const isCompleted = completedSubjects.includes(subject.code);
  const isAvailable = availableSubjects.includes(subject.code);

  let statusClass = styles.locked; // Default to locked
  if (isCompleted) {
    statusClass = styles.completed;
  } else if (isAvailable) {
    statusClass = styles.available;
  }

  const handleClick = () => {
    if (isAvailable || isCompleted) {
      onSubjectClick(subject.code);
    }
  };

  const PrerequisiteInfo = () => {
    const { codes, text, creditsRequired } = subject.prerequisites;
    const parts = [];

    if (codes.length > 0) {
      parts.push(`Materias: ${codes.join(', ')}`);
    }
    if (creditsRequired > 0) {
      parts.push(`Créditos: ${creditsRequired} UCA`);
    }
    if (text) {
      parts.push(text);
    }

    return parts.length > 0 ? parts.join(' | ') : 'Sin prerrequisitos';
  };

  return (
    <div
      className={`${styles.subjectCard} ${statusClass}`}
      onClick={handleClick}
      title={PrerequisiteInfo()}
    >
      <div className={styles.cardHeader}>
        <span className={styles.credits}>{subject.uc} UC</span>
        <span className={styles.code}>{subject.code}</span>
      </div>
      <p className={styles.subjectName}>{subject.subject}</p>
    </div>
  );
};

export default SubjectCard;
