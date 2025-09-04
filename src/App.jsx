import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import ManageStudents from './pages/ManageStudents';
import ViewReports from './pages/ViewReports';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Modal from './components/Modal';

const STORAGE_KEYS = {
  USER: 'attendancehub_user',
  STUDENTS: 'attendancehub_students',
  ATTENDANCE: 'attendancehub_attendance',
};

const App = () => {
  const [user, setUser ] = useState(() => localStorage.getItem(STORAGE_KEYS.USER) || null);
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return saved ? JSON.parse(saved) : ['Alice', 'Bob', 'Charlie'];
  });
  const [attendanceData, setAttendanceData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
    return saved ? JSON.parse(saved) : {};
  });
  const [activePage, setActivePage] = useState('dashboard');
  const [modal, setModal] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEYS.USER, user);
    else localStorage.removeItem(STORAGE_KEYS.USER);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendanceData));
  }, [attendanceData]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (username) => {
    setUser (username);
    setActivePage('dashboard');
    showNotification('Login successful!');
  };

  const handleLogout = () => {
    setUser (null);
    setActivePage('dashboard');
  };

  const saveAttendance = (date, data) => {
    setAttendanceData((prev) => ({ ...prev, [date]: data }));
  };

  const deleteAttendance = (date) => {
    if (!attendanceData[date]) {
      showNotification('No data to delete', 'error');
      return;
    }
    setModal({
      message: `Are you sure you want to delete attendance for ${date}?`,
      onConfirm: () => {
        setAttendanceData((prev) => {
          const copy = { ...prev };
          delete copy[date];
          return copy;
        });
        setModal(null);
        showNotification('Attendance deleted.');
      },
      onCancel: () => setModal(null),
    });
  };

  const deleteStudent = (name) => {
    setModal({
      message: `Are you sure you want to delete student "${name}"?`,
      onConfirm: () => {
        setStudents((prev) => prev.filter((s) => s !== name));
        setModal(null);
        showNotification('Student deleted.');
      },
      onCancel: () => setModal(null),
    });
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div style={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
      <Navbar username={user} onLogout={handleLogout} onLogoClick={() => setActivePage('dashboard')} />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar active={activePage} onSelect={setActivePage} />
        <main style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f1f3f5', padding: '1rem' }}>
          {activePage === 'dashboard' && (
            <Dashboard
              students={students}
              attendanceData={attendanceData}
              saveAttendance={(date, data) => {
                saveAttendance(date, data);
                showNotification('Attendance saved successfully!');
              }}
              deleteStudent={deleteStudent}
            />
          )}
          {activePage === 'manage' && (
            <ManageStudents
              students={students}
              setStudents={setStudents}
              deleteStudent={deleteStudent}
              showNotification={showNotification}
            />
          )}
          {activePage === 'reports' && (
            <ViewReports
              attendanceData={attendanceData}
              deleteAttendance={deleteAttendance}
              saveAttendance={saveAttendance}
              students={students}
              showNotification={showNotification}
            />
          )}
        </main>
      </div>
      {modal && <Modal message={modal.message} onConfirm={modal.onConfirm} onCancel={modal.onCancel} />}
      {notification && (
        <div
          style={{
            position: 'fixed',
            bottom: '1rem',
            right: '1rem',
            backgroundColor: notification.type === 'success' ? '#28a745' : '#dc3545',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            zIndex: 1100,
            minWidth: '200px',
            textAlign: 'center',
          }}
        >
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default App;