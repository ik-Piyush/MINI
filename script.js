const saveStudentData = (key, data) => {
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push(data);
    localStorage.setItem(key, JSON.stringify(existing));
};

const getStoredStudents = () => {
    return JSON.parse(localStorage.getItem('students') || '[]');
};

const getCurrentStudent = () => {
    return JSON.parse(localStorage.getItem('currentStudent') || 'null');
};

const showMessage = (message, type = 'success') => {
    const msgBox = document.getElementById('message');
    if (msgBox) {
        msgBox.textContent = message;
        msgBox.style.color = type === 'error' ? '#d32f2f' : '#2e7d32';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const loginForm = document.getElementById('loginForm');

    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(registrationForm);
            const student = Object.fromEntries(formData.entries());

            const existingStudents = getStoredStudents();
            const alreadyExists = existingStudents.some(
                (item) => item.studentId === student.studentId
            );

            if (alreadyExists) {
                showMessage('Student ID already exists.', 'error');
                return;
            }

            const classNames = [
                'Mathematics',
                'Physics',
                'Chemistry',
                'English',
                'Computer Science',
                'Biology',
                'History',
                'Geography',
                'Economics',
                'Hindi',
                'Physical Education',
                'Drawing'
            ];

            student.attendance = classNames.map((name) => ({
                className: name,
                status: Math.random() > 0.35 ? 'Present' : 'Absent'
            }));

            saveStudentData('students', student);
            showMessage('Registration successful!');
            registrationForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(loginForm);
            const enteredStudentId = formData.get('studentId');
            const enteredPassword = formData.get('password');

            const students = getStoredStudents();
            const match = students.find(
                (student) => student.studentId === enteredStudentId && student.password === enteredPassword
            );

            if (match) {
                localStorage.setItem('currentStudent', JSON.stringify(match));
                window.location.href = 'attendance.html';
            } else {
                showMessage('Invalid student ID or password.', 'error');
                renderAttendance([]);
            }
        });
    }

    if (window.location.pathname.endsWith('attendance.html')) {
        renderAttendancePage();
    }
});

const renderAttendance = (attendance) => {
    const attendancePanel = document.getElementById('attendancePanel');
    const attendanceBody = document.getElementById('attendanceBody');

    if (!attendancePanel || !attendanceBody) return;

    if (!attendance || attendance.length === 0) {
        attendancePanel.hidden = true;
        attendanceBody.innerHTML = '';
        return;
    }

    attendancePanel.hidden = false;
    attendanceBody.innerHTML = attendance
        .map(
            (item) => `
                <tr>
                    <td>${item.className}</td>
                    <td>${item.status}</td>
                </tr>
            `
        )
        .join('');
};

const renderAttendancePage = () => {
    const student = getCurrentStudent();
    const intro = document.getElementById('attendanceIntro');

    if (!student) {
        window.location.href = 'student-login.html';
        return;
    }

    if (intro) {
        intro.textContent = `Attendance record for ${student.fullName || student.studentId}`;
    }

    renderAttendance(student.attendance || []);
};
