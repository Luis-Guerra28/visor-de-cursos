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
  // Use useState to store extracted subjects, calculated only once
  const [allSubjects, setAllSubjects] = useState([]);
  const [completedSubjects, setCompletedSubjects] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);

  // New state to hold subjects organized by semester
  const [semesters, setSemesters] = useState([]);

  useEffect(() => {
    const organizedData = organizeSubjectsBySemester(pensumData);
    setSemesters(organizedData);

    // Also flatten for the available subjects logic
    const allSubjectsFlattened = organizedData.flatMap(semester => semester);
    setAllSubjects(allSubjectsFlattened);
    
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    const determinedAvailableSubjects = allSubjects.filter(subject => {
      // Check if the subject's prerequisites are all included in the completed subjects
      subject.prerequisites.every(prereqId => completedSubjects.includes(prereqId)) && !completedSubjects.includes(subject.id)
    });
    setAvailableSubjects(determinedAvailableSubjects);
  }, [completedSubjects, allSubjects, semesters]); // Add semesters to dependency array

  return (
    <>
      <div className="App">
        <h1>Career Progress</h1>
        {semesters.length > 0 && <CareerGraph semesters={semesters} availableSubjects={availableSubjects} completedSubjects={completedSubjects} setCompletedSubjects={setCompletedSubjects} />}

        {/* Optional: Display lists for debugging */}
        {/* <p>Completed Subjects: {completedSubjects.join(', ')}</p>
        <p>Available Subjects: {availableSubjects.map(subject => subject.id).join(', ')}</p> */}
      </div>
    </>
  )
}

export default App
