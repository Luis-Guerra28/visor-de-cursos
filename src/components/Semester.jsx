import React from 'react';
import SubjectCard from './SubjectCard';
import styles from './Semester.module.css';

function Semester({ semesterNumber, semesterData, availableSubjects, completedSubjects, onSubjectClick, onCompleteSemester }) {
  
  const handleSemesterComplete = () => {
    const availableSubjectsInSemester = semesterData
      .filter(subject => availableSubjects.includes(subject.code))
      .map(subject => subject.code);

    if (availableSubjectsInSemester.length > 0) {
      onCompleteSemester(availableSubjectsInSemester);
    }
  };

  return (
    <div className={styles.semester}>
      <h2 className={styles.semesterTitle} onClick={handleSemesterComplete}>
        Semestre {semesterNumber}
      </h2>
      {semesterData 
        ? semesterData.map((subject, index) => (
          <SubjectCard
            key={index}
            subject={subject}
            availableSubjects={availableSubjects}
            completedSubjects={completedSubjects}
            onSubjectClick={onSubjectClick}
          />
        ))
        : <p>No subjects found for this semester.</p>
      }
    </div>
  );
}

export default Semester;
