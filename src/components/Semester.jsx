import React from 'react';
import SubjectCard from './SubjectCard';

function Semester({ semesterData }) {
  return (
    <div>
      {/* <h2>Semestre {semesterData.SEMESTRE}</h2> */}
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