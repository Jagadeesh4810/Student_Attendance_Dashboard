import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';

const ManageStudents = ({ students, setStudents, deleteStudent, showNotification }) => {
  const [newStudent, setNewStudent] = useState('');

  const handleAdd = () => {
    const trimmed = newStudent.trim();
    if (!trimmed) return;
    if (students.includes(trimmed)) {
      showNotification('Student already exists', 'error');
      return;
    }
    setStudents([...students, trimmed]);
    setNewStudent('');
    showNotification('Student added');
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Manage Students</h2>
      <div style={{ marginBottom: '1rem', maxWidth: 300 }}>
        <Input
          label="New Student Name"
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button onClick={handleAdd} style={{ marginTop: '0.5rem' }}>
          Add Student
        </Button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map((name) => (
          <li
            key={name}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.5rem',
              backgroundColor: '#fff',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}
          >
            <span>{name}</span>
            <Button
              onClick={() => deleteStudent(name)}
              style={{ backgroundColor: '#dc3545', color: 'white' }}
            >
              Delete
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageStudents;
