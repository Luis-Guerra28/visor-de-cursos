import React from 'react';
import Semester from '/src/components/Semester';
import styles from './CareerGraph.module.css';

const CareerGraph = ({ semesters, availableSubjects, completedSubjects, onSubjectClick, onCompleteSemester }) => {

  return (
    <div className={styles.careerGraphContainer}>
      <h2>Career Graph</h2>
      <div className={styles.careerGraph}>
        {semesters.map((semester, index) => (
          <Semester
            key={index}
            semesterNumber={index + 1}
            semesterData={semester}
            availableSubjects={availableSubjects}
            completedSubjects={completedSubjects}
            onSubjectClick={onSubjectClick}
            onCompleteSemester={onCompleteSemester} // Pass the handler down
          />
        ))}
      </div>
    </div>
  )
}

export default CareerGraph;
