import { useState, useEffect } from 'react';
import pensumData from '/src/data/pensum.json';
import CareerGraph from '/src/components/CareerGraph';

import './App.css'

// Function to parse the prerequisites string
const parsePrerequisites = (prerequisitesString) => {
  if (!prerequisitesString) return [];
  // This split and replace logic is based on observed patterns like "P(CODE1) CODE2"
  return prerequisitesString.split(' ').map(req => req.replace('P(', '').replace(')', '').trim()).filter(req => req !== '');
};

const organizeSubjectsBySemester = (pensum) => {

  const semesters = pensum.sistemas.slice(0,-1)

  const semestersData = semesters.map((semestre, index) => {
    if (semestre.ASIGNATURAS) {
      const subjectsInSemester = [];
      semestre.ASIGNATURAS.forEach(asignatura => {
        subjectsInSemester.push({
          code: asignatura.CODIGO,
          subject: asignatura.ASIGNATURA,
          prerequisites: parsePrerequisites(asignatura.REQUISITOS),
        });
      });
      return subjectsInSemester
    }
  });

  console.log('Organized Subjects by Semester:', semestersData); // Add log to see organized data

  return semestersData;
}

function App() {
  const [allSubjects, setAllSubjects] = useState([]);
  const [completedSubjects, setCompletedSubjects] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);
  const [semesters, setSemesters] = useState([]);

  useEffect(() => {
    const organizedData = organizeSubjectsBySemester(pensumData);
    setSemesters(organizedData);

    const allSubjectsFlattened = organizedData.flatMap(semester => semester);
    setAllSubjects(allSubjectsFlattened);
    
  }, []);

  useEffect(() => {
    const determinedAvailableSubjects = allSubjects
      .filter(subject =>
        subject.prerequisites.every(prereqCode => completedSubjects.includes(prereqCode)) &&
        !completedSubjects.includes(subject.code)
      )
      .map(subject => subject.code);

    setAvailableSubjects(determinedAvailableSubjects);
  }, [completedSubjects, allSubjects]);

  const handleSubjectClick = (subjectCode) => {
    if (completedSubjects.includes(subjectCode)) {
      // If already completed, remove it (toggle off)
      setCompletedSubjects(prevCompleted => prevCompleted.filter(code => code !== subjectCode));
    } else if (availableSubjects.includes(subjectCode)) {
      // If available and not completed, add it (toggle on)
      setCompletedSubjects(prevCompleted => [...prevCompleted, subjectCode]);
    } else {
      // Not available, do nothing or provide feedback
      console.log(`Cannot select ${subjectCode}. Prerequisites not met.`);
    }
  };

  const handleCompleteSemester = (subjectCodes) => {
    setCompletedSubjects(prevCompleted => {
      const newCompleted = [...prevCompleted];
      subjectCodes.forEach(code => {
        if (!newCompleted.includes(code)) {
          newCompleted.push(code);
        }
      });
      return newCompleted;
    });
  };

  return (
    <>
      <div className="App">
        <h1>Career Progress</h1>
        {semesters.length > 0 && (
            <CareerGraph
                semesters={semesters}
                availableSubjects={availableSubjects}
                completedSubjects={completedSubjects}
                onSubjectClick={handleSubjectClick}
                onCompleteSemester={handleCompleteSemester} // Pass the new handler
            />
        )}
      </div>
    </>
  )
}

export default App;
