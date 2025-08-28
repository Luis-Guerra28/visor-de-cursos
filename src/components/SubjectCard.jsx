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
    // Only allow clicking if the subject is available or already completed
    if (isAvailable || isCompleted) {
      onSubjectClick(subject.code);
    }
  };

  return (
    <div
      className={`${styles.subjectCard} ${statusClass}`}
      onClick={handleClick}
      title={subject.prerequisites.length > 0 ? `Prerequisites: ${subject.prerequisites.join(', ')}` : 'No prerequisites'}
    >
      <p>{subject.subject}</p>
      <span>{subject.code}</span>
    </div>
  );
};

export default SubjectCard;
