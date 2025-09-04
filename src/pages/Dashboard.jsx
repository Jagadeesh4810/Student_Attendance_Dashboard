import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';

const Dashboard = ({ students, attendanceData, saveAttendance }) => {
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    if (!students.length) {
      setAttendance([]);
      return;
    }

    // Get saved records for this date
    const savedRecords = attendanceData[selectedDate] || [];

    // Always rebuild from current students list
    const records = students.map((name) => {
      const existing = savedRecords.find((rec) => rec.name === name);
      return existing ? existing : { name, status: null };
    });

    setAttendance(records);
  }, [selectedDate, attendanceData, students]);

  const setStatus = (name, status) => {
    setAttendance((prev) =>
      prev.map((rec) => (rec.name === name ? { ...rec, status } : rec))
    );
  };

  const handleSave = () => {
    const allMarked = attendance.every(
      (rec) => rec.status === 'Present' || rec.status === 'Absent'
    );
    if (!allMarked) {
      alert('Please mark attendance (Present or Absent) for all students before saving.');
      return;
    }
    saveAttendance(selectedDate, attendance);
  };

  // Summary counts
  const totalStudents = students.length;
  const markedCount = attendance.filter((a) => a.status === 'Present' || a.status === 'Absent').length;
  const presentCount = attendance.filter((a) => a.status === 'Present').length;
  const absentCount = attendance.filter((a) => a.status === 'Absent').length;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Dashboard - Mark Attendance</h2>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="date-select">Select Date: </label>
        <input
          id="date-select"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ marginLeft: '0.5rem' }}
        />
      </div>

      <Card style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          <div style={{ minWidth: 120, margin: '0.5rem' }}>
            <h4>Total Students</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalStudents}</p>
          </div>
          <div style={{ minWidth: 120, margin: '0.5rem' }}>
            <h4>Marked Today</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{markedCount}</p>
          </div>
          <div style={{ minWidth: 120, margin: '0.5rem' }}>
            <h4>Present</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745' }}>{presentCount}</p>
          </div>
          <div style={{ minWidth: 120, margin: '0.5rem' }}>
            <h4>Absent</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc3545' }}>{absentCount}</p>
          </div>
        </div>
      </Card>

      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ddd', padding: '0.5rem' }}>Student Name</th>
              <th style={{ borderBottom: '1px solid #ddd', padding: '0.5rem' }}>Present</th>
              <th style={{ borderBottom: '1px solid #ddd', padding: '0.5rem' }}>Absent</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map(({ name, status }) => (
              <tr key={name}>
                <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{name}</td>
                <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
                  <button
                    onClick={() => setStatus(name, 'Present')}
                    style={{
                      borderRadius: '50%',
                      backgroundColor: status === 'Present' ? '#28a745' : '#e0e0e0',
                      color: status === 'Present' ? 'white' : 'black',
                      border: 'none',
                      padding: '0.4rem 0.7rem',
                      cursor: 'pointer',
                      width: '36px',
                      height: '36px',
                      fontWeight: 'bold',
                    }}
                    title="Mark Present"
                  >
                    P
                  </button>
                </td>
                <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>
                  <button
                    onClick={() => setStatus(name, 'Absent')}
                    style={{
                      borderRadius: '50%',
                      backgroundColor: status === 'Absent' ? '#dc3545' : '#e0e0e0',
                      color: status === 'Absent' ? 'white' : 'black',
                      border: 'none',
                      padding: '0.4rem 0.7rem',
                      cursor: 'pointer',
                      width: '36px',
                      height: '36px',
                      fontWeight: 'bold',
                    }}
                    title="Mark Absent"
                  >
                    A
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: '1rem', textAlign: 'right' }}>
          <Button onClick={handleSave} disabled={attendance.length === 0}>
            Save Attendance
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
