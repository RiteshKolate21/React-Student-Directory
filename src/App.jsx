
import './App.css';

function App() {

  const students = [
    {
      id: 1,
      name: "Rahul Patil",
      branch: "Computer Science",
      year: "Third Year",
      email: "rahul@gmail.com"
    },
    {
      id: 2,
      name: "Priya Sharma",
      branch: "Information Technology",
      year: "Second Year",
      email: "priya@gmail.com"
    },
    {
      id: 3,
      name: "Amit Desai",
      branch: "Computer Science",
      year: "Final Year",
      email: "amit@gmail.com"
    },
    {
      id: 4,
      name: "Sneha Joshi",
      branch: "Mechanical",
      year: "First Year",
      email: "sneha@gmail.com"
    }
  ];

  return (
    <div className="app">

      <h1>Student Directory</h1>
      <p className="subtitle">Manage and explore student information</p>

      <div className="student-container">

        {
          students.map((student) => (

            <div className='student-card' key={student.id}>
              <h2>{student.name}</h2>


              <p>Branch: {student.branch}</p>

              <p>Year: {student.year}</p>

              <p>Email: {student.email}</p>
            </div>


          ))
        }

      </div>
    </div>
  );
}

export default App
