import React from 'react';
import Semester from '/src/components/Semester';

const CareerGraph = ({ semesters, availableSubjects, completedSubjects, setCompletedSubjects }) => {
  // Assuming 'semesters' prop now is an array of semester objects,
  // where each semester has an array of subject objects.
  // Example structure: [{ SEMESTRE: "1", ASIGNATURAS: [...] }, ...]

  return (
    <div className="career-graph">
      <h2>Career Graph</h2>
      {semesters.map((semester, index) => (
        <Semester
          key={index} // Using index as key, consider a more stable unique ID if available in semester data
          semesterData={semester}
          availableSubjects={availableSubjects}
          completedSubjects={completedSubjects}
        />
      ))}
    </div>    
  )
}
export default CareerGraph;