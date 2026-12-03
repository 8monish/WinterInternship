import { useState } from 'react'

function Counter() {
  const [student, setStudent] = useState({
    name: 'Monish',
    age: 10,
    marks: 80
  })

  function changeName() {
    setStudent((currentStudent) => ({
      ...currentStudent,
      name: currentStudent.name === 'Monish' ? 'namr' : 'Monish'
    }))
  }

  function changeMarks() {
    setStudent((currentStudent) => ({
      ...currentStudent,
      marks: currentStudent.marks + 5
    }))
  }

  function resetMarks() {
    setStudent((currentStudent) => ({
      ...currentStudent,
      marks: 0
    }))
  }

  return (
    <>
      <h>Name: {student.name}</h>
      <h> Age: {student.age}</h>
      <h> Marks: {student.marks}</h>
      <button onClick={changeName}>Change Name</button>
      <button onClick={changeMarks}>Change Marks</button>
      <button onClick={resetMarks}>Reset</button>
    </>
  )
}

export default Counter
