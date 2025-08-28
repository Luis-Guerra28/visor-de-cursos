import React from 'react';
import SubjectCard from './SubjectCard';
import styles from './Semester.module.css';

function Semester({ semesterNumber, semesterData }) {
  return (
    <div className={styles.semester}>
      <h2>Semestre {semesterNumber}</h2>
      {semesterData 
        ? semesterData.map((subject, index) => (
          <SubjectCard key={index} subject={subject} />
        ))
        : <p>No subjects found for this semester.</p>
      }
    </div>
  );
}

export default Semester;
