import { useState, useEffect } from 'react';
import pensumData from '/src/data/pensum.json';
import CareerGraph from '/src/components/CareerGraph';

import './App.css'

// Function to parse the prerequisites string into codes, text, and credits required
const parsePrerequisites = (prerequisitesString) => {
  if (!prerequisitesString) return { codes: [], text: null, creditsRequired: 0 };

  let remainingString = prerequisitesString;

  // 1. Extract credit requirements (e.g., "140UCA")
  const creditRegex = /(\d+)UCA/g;
  const creditMatch = creditRegex.exec(remainingString);
  const creditsRequired = creditMatch ? parseInt(creditMatch[1], 10) : 0;
  if (creditMatch) {
    remainingString = remainingString.replace(creditRegex, '').trim();
  }

  // 2. Extract all course codes (e.g., "12345", "P(12345)")
  const codeRegex = /(P\()?\d{4,7}(\))?/g;
  const codes = (remainingString.match(codeRegex) || []).map(code =>
    code.replace('P(', '').replace(')', '')
  );
  if (codes.length > 0) {
    remainingString = remainingString.replace(codeRegex, '').trim();
  }

  // 3. The rest is considered a text requirement
  const textRequirement = remainingString || null;

  return {
    codes: codes,
    text: textRequirement,
    creditsRequired: creditsRequired,
  };
};

const organizeSubjectsBySemester = (pensum) => {
  const semesters = pensum.sistemas.slice(0, -1);
  return semesters.map((semestre) => {
    if (semestre.ASIGNATURAS) {
      return semestre.ASIGNATURAS.map(asignatura => ({
        code: asignatura.CODIGO,
        subject: asignatura.ASIGNATURA,
        uc: asignatura.UC, // Store credit units
        prerequisites: parsePrerequisites(asignatura.REQUISITOS),
      }));
    }
    return [];
  }).filter(semester => semester.length > 0);
}

function App() {
  const [allSubjects, setAllSubjects] = useState([]);
  const [completedSubjects, setCompletedSubjects] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [completedCredits, setCompletedCredits] = useState(0);

  useEffect(() => {
    const organizedData = organizeSubjectsBySemester(pensumData);
    setSemesters(organizedData);

    const allSubjectsFlattened = organizedData.flatMap(semester => semester);
    setAllSubjects(allSubjectsFlattened);

    const total = allSubjectsFlattened.reduce((sum, subject) => sum + subject.uc, 0);
    setTotalCredits(total);
    
  }, []);

  useEffect(() => {
    // Calculate completed credits
    const completedCreds = allSubjects
      .filter(subject => completedSubjects.includes(subject.code))
      .reduce((sum, subject) => sum + subject.uc, 0);
    setCompletedCredits(completedCreds);

    const checkTextPrerequisite = (subject, text, allSubjects, completedSubjects, completedCreds, totalCredits, semesters) => {
      if (!text) return true; // No text prerequisite

      const subjectSemesterIndex = semesters.findIndex(sem => sem.some(sub => sub.code === subject.code));

      switch (text) {
        case 'HABER APROBADO TODAS LAS ASIGNATURAS ANTERIORES':
          if (subjectSemesterIndex === -1) return false;
          const requiredCodes = semesters
            .slice(0, subjectSemesterIndex)
            .flat()
            .map(s => s.code);
          return requiredCodes.every(code => completedSubjects.includes(code));

        default:
          console.warn(`Unknown text prerequisite: "${text}" for subject ${subject.code}`);
          return false; // Assume not met if unknown
      }
    };

    const determinedAvailableSubjects = allSubjects
      .filter(subject => {
        if (completedSubjects.includes(subject.code)) {
          return false; // Not available if already completed
        }

        const codesMet = subject.prerequisites.codes.every(prereqCode =>
          completedSubjects.includes(prereqCode)
        );

        const creditsMet = !subject.prerequisites.creditsRequired || completedCreds >= subject.prerequisites.creditsRequired;
        
        const textMet = checkTextPrerequisite(subject, subject.prerequisites.text, allSubjects, completedSubjects, completedCreds, totalCredits, semesters);

        return codesMet && creditsMet && textMet;
      })
      .map(subject => subject.code);

    setAvailableSubjects(determinedAvailableSubjects);

  }, [completedSubjects, allSubjects, semesters, totalCredits]);

  const handleSubjectClick = (subjectCode) => {
    if (completedSubjects.includes(subjectCode)) {
      setCompletedSubjects(prevCompleted => prevCompleted.filter(code => code !== subjectCode));
    } else if (availableSubjects.includes(subjectCode)) {
      setCompletedSubjects(prevCompleted => [...prevCompleted, subjectCode]);
    } else {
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
        <div className="stats-container">
          <p>Créditos completados: {completedCredits} / {totalCredits}</p>
          <p>Materias completadas: {completedSubjects.length} / {allSubjects.length}</p>
        </div>
        {semesters.length > 0 && (
            <CareerGraph
                semesters={semesters}
                availableSubjects={availableSubjects}
                completedSubjects={completedSubjects}
                onSubjectClick={handleSubjectClick}
                onCompleteSemester={handleCompleteSemester}
            />
        )}
      </div>
    </>
  )
}

export default App;
