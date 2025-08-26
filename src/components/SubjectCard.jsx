import React from 'react';
import styles from './SubjectCard.module.css'; // Assuming you'll use CSS Modules

const SubjectCard = ({ subject, isAvailable }) => {
  console.log(subject)
  return (
    <div className={`${styles.subjectCard} ${isAvailable ? styles.available : ''}`}>
      <p>{subject.subject}</p>
      {/* You can add more subject details here if needed */}
    </div>
  );
};

export default SubjectCard;