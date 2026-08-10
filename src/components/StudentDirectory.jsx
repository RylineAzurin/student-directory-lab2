import StudentCard from './StudentCard';
import '../App.css';

export default function StudentDirectory({ students }) {
  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Student Directory</h1>

        <div>
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))}
        </div>
      </div>
    </div>
  );
}