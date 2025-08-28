import React from 'react';
import Semester from '/src/components/Semester';
import styles from './CareerGraph.module.css';

const CareerGraph = ({ semesters, availableSubjects, completedSubjects, setCompletedSubjects }) => {

  return (
    <div className={styles.careerGraphContainer}>
      <h2>Career Graph</h2>
      <div className={styles.careerGraph}>
        {semesters.map((semester, index) => (
          <Semester
            key={index}
            semesterNumber={index + 1} // Pass the semester number
            semesterData={semester} // This is the array of subjects for the semester
            availableSubjects={availableSubjects}
            completedSubjects={completedSubjects}
          />
        ))}
      </div>
    </div>
  )
}
export default CareerGraph;
