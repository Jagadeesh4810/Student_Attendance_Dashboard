import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = {
  Present: "#28a745", 
  Absent: "#dc3545",  
  Default: "#000000", 
};

const ViewReports = ({
  attendanceData,
  deleteAttendance,
  saveAttendance,
  students,
  showNotification,
}) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [attendance, setAttendance] = useState([]);
  const [tempAttendance, setTempAttendance] = useState([]);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Sync table when date changes
  useEffect(() => {
    if (selectedDate && attendanceData[selectedDate]) {
      //  only keep records for students that still exist
      const currentRecords = attendanceData[selectedDate].filter((rec) =>
        students.includes(rec.name)
      );
      setAttendance(currentRecords);
      setTempAttendance(currentRecords);
    } else {
      setAttendance([]);
      setTempAttendance([]);
    }
  }, [selectedDate, attendanceData, students]);

  const handleDeleteAttendance = () => {
    if (!selectedDate || showDeletePopup) return;
    setShowDeletePopup(true);
  };

  const confirmDelete = (e) => {
    e?.stopPropagation();
    deleteAttendance(selectedDate);
    setAttendance([]);
    setTempAttendance([]);
    setSelectedDate("");
    setShowDeletePopup(false); //  ensure popup closes once
    showNotification(`Attendance for ${selectedDate} deleted`);
  };

  const cancelDelete = (e) => {
    e?.stopPropagation();
    setShowDeletePopup(false);
  };

  //  filter only students that ever had attendance
  const studentsWithAttendance = students.filter((student) =>
    Object.values(attendanceData).some((records) =>
      records.some((r) => r.name === student)
    )
  );

  // Pie chart data
  const pieData = [
    {
      name: "Present",
      value: attendance.filter((a) => a.status === "Present").length,
    },
    {
      name: "Absent",
      value: attendance.filter((a) => a.status === "Absent").length,
    },
  ];

  // Dates sorted
  const dates = Object.keys(attendanceData).sort();

  // Bar chart data
  const barData = studentsWithAttendance.map((student) => {
    const dataPoint = { name: student };
    dates.forEach((date) => {
      const record = attendanceData[date]?.find((a) => a.name === student);
      dataPoint[date] =
        record?.status === "Present" ? 1 : record?.status === "Absent" ? 0 : null;
    });
    return dataPoint;
  });

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const student = payload[0].payload;
      return (
        <div
          style={{
            background: "#fff",
            border: "1px solid #ccc",
            padding: "6px",
          }}
        >
          <strong>{label}</strong>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {dates.map((date) => {
              const status =
                student[date] === 1 ? "P" : student[date] === 0 ? "A" : "";
              const color =
                status === "P"
                  ? COLORS.Present
                  : status === "A"
                  ? COLORS.Absent
                  : COLORS.Default;
              return (
                <li key={date} style={{ color, fontWeight: "bold" }}>
                  {date} : {status}
                </li>
              );
            })}
          </ul>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>View Reports</h2>

      {/* Date selector */}
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="date-select">Select Date: </label>
        <input
          id="date-select"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ marginLeft: "0.5rem" }}
        />
      </div>

      {selectedDate && attendance.length > 0 && (
        <>
          {/* Attendance Table */}
          <Card style={{ marginBottom: "1rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ borderBottom: "1px solid #ddd", padding: "0.5rem" }}>
                    Student Name
                  </th>
                  <th style={{ borderBottom: "1px solid #ddd", padding: "0.5rem" }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {tempAttendance.map(({ name, status }) => (
                  <tr key={name}>
                    <td style={{ borderBottom: "1px solid #eee", padding: "0.5rem" }}>
                      {name}
                    </td>
                    <td
                      style={{
                        borderBottom: "1px solid #eee",
                        padding: "0.5rem",
                        fontWeight: "bold",
                        color:
                          status === "Present"
                            ? COLORS.Present
                            : status === "Absent"
                            ? COLORS.Absent
                            : COLORS.Default,
                      }}
                    >
                      {status || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                justifyContent: "flex-end",
                gap: "1rem",
              }}
            >
              <Button
                type="button"
                onClick={handleDeleteAttendance}
                disabled={showDeletePopup}
                style={{
                  backgroundColor: "#dc3545",
                  color: "white",
                  opacity: showDeletePopup ? 0.6 : 1,
                }}
              >
                Delete Attendance
              </Button>
            </div>
          </Card>

          {/* Pie Chart */}
          <Card style={{ height: 300, marginBottom: "1rem" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Bar Chart */}
          <Card style={{ height: 350, position: "relative" }}>
            {/* Horizontal legend */}
            <div
              style={{
                position: "absolute",
                right: 20,
                top: 10,
                display: "flex",
                gap: "1rem",
                fontWeight: "bold",
              }}
            >
              <div style={{ color: COLORS.Present }}>P - Present</div>
              <div style={{ color: COLORS.Absent }}>A - Absent</div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 40, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis
                  ticks={[0, 1]}
                  tickFormatter={(value) => (value === 1 ? "P" : "A")}
                />
                <Tooltip content={<CustomTooltip />} />

                {dates.map((date) => (
                  <Bar
                    key={date}
                    dataKey={date}
                    name={date}
                    stackId="a"
                    fill={COLORS.Default}
                  >
                    {barData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}-${date}`}
                        fill={
                          entry[date] === 1
                            ? COLORS.Present
                            : entry[date] === 0
                            ? COLORS.Absent
                            : COLORS.Default
                        }
                      />
                    ))}
                  </Bar>
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {/* Delete Popup */}
      {showDeletePopup && (
        <div
          onClick={cancelDelete}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "1.5rem",
              borderRadius: "8px",
              textAlign: "center",
              width: "350px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            <p>Are you sure you want to delete attendance for {selectedDate}?</p>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <Button
                type="button"
                onClick={cancelDelete}
                style={{ backgroundColor: "#6c757d", color: "white" }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={confirmDelete}
                style={{ backgroundColor: "#dc3545", color: "white" }}
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewReports;
