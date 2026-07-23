const students = [
  {
    id: 1,
    name: "Arfin hossain",
    age: 22,
    marks: {
      bangla: 95,
      english: 90,
      ict: 92,
      physics: 89,
      chemistry: 87,
      higherMath: 93,
      biology: 98,
    },
  },
  {
    id: 2,
    name: "Shaila",
    age: 20,
    marks: {
      bangla: 97,
      english: 76,
      ict: 92,
      physics: 80,
      chemistry: 87,
      higherMath: 93,
      biology: 82,
    },
  },
  {
    id: 3,
    name: "Rahim",
    age: 23,
    marks: {
      bangla: 85,
      english: 60,
      ict: 56,
      physics: 81,
      chemistry: 33,
      higherMath: 70,
      biology: 67,
    },
  },
  {
    id: 5,
    name: "Siyam",
    age: 20,
    marks: {
      bangla: 75,
      english: 50,
      ict: 43,
      physics: 39,
      chemistry: 29,
      higherMath: 33,
      biology: 45,
    },
  },
  {
    id: 6,
    name: "farves",
    age: 21,
    marks: {
      bangla: 95,
      english: 90,
      ict: 92,
      physics: 89,
      chemistry: 87,
      higherMath: 93,
      biology: 98,
    },
  },
  {
    id: 7,
    name: "Maisha",
    age: 22,
    marks: {
      bangla: 90,
      english: 90,
      ict: 92,
      physics: 89,
      chemistry: 84,
      higherMath: 93,
      biology: 44,
    },
  },
  {
    id: 8,
    name: "Riya",
    age: 22,
    marks: {
      bangla: 93,
      english: 95,
      ict: 92,
      physics: 80,
      chemistry: 89,
      higherMath: 87,
      biology: 77,
    },
  },
  {
    id: 9,
    name: "Fahima",
    age: 22,
    marks: {
      bangla: 99,
      english: 88,
      ict: 77,
      physics: 66,
      chemistry: 55,
      higherMath: 44,
      biology: 33,
    },
  },
  {
    id: 10,
    name: "Rayhan",
    age: 21,
    marks: {
      bangla: 85,
      english: 70,
      ict: 62,
      physics: 59,
      chemistry: 47,
      higherMath: 33,
      biology: 28,
    },
  },
  {
    id: 11,
    name: "Karim",
    age: 20,
    marks: {
      bangla: 85,
      english: 80,
      ict: 72,
      physics: 69,
      chemistry: 57,
      higherMath: 43,
      biology: 38,
    },
  },
  {
    id: 12,
    name: "Arif",
    age: 22,
    marks: {
      bangla: 75,
      english: 80,
      ict: 94,
      physics: 59,
      chemistry: 77,
      higherMath: 90,
      biology: 92,
    },
  },
];

//total marks

function calculateTotalMarks(marks) {
  let totalMarks = 0;
  for (let subjects in marks) {
    totalMarks += marks[subjects];
  }
  return totalMarks;
}

function printStudentsTotalMarks(Students) {
  for (let student of students) {
    const totalMarks = calculateTotalMarks(student.marks);

    console.log(`${student.name}'s Total Marks: ${totalMarks}`);
  }
}

printStudentsTotalMarks(students);

//AVERAGE MARK

function calculateAverageMarks(marks) {
  let averageMarks = calculateTotalMarks(marks) / Object.keys(marks).length;

  return averageMarks;
}

function printAverageMarks(Students) {
  for (let student of students) {
    const getAverageMarks = calculateAverageMarks(student.marks);

    console.log(
      `${student.name}'s Average Marks : ${getAverageMarks.toFixed(2)}`,
    );
  }
}

printAverageMarks(students);

//HIGHEST MARK

function findHighestMark(marks) {
  let highestMark = 0;
  let highestSubjects = [];

  for (const subject in marks) {
    if (marks[subject] > highestMark) {
      highestMark = marks[subject];
      highestSubjects = [subject];
    } else if (marks[subject] === highestMark) {
      highestSubjects.push(subject);
    }
  }
  return {
    mark: highestMark,
    subjects: highestSubjects,
  };
}

function printStudentsHighestMarks(students) {
  for (const student of students) {
    const highest = findHighestMark(student.marks);

    console.log(
      `${student.name}'s Highest Mark: ${highest.mark} (${highest.subjects.join(", ")})`,
    );
  }
}

printStudentsHighestMarks(students);

//lowest mark

function findLowestMark(marks) {
  let lowestMark = 100;
  let lowestSubjects = [];

  for (const subject in marks) {
    if (marks[subject] < lowestMark) {
      lowestMark = marks[subject];
      lowestSubjects = [subject];
    } else if (marks[subject] === lowestMark) {
      lowestSubjects.push(subject);
    }
  }

  return {
    mark: lowestMark,
    subjects: lowestSubjects,
  };
}

function printStudentsLowestMarks(students) {
  for (const student of students) {
    const lowest = findLowestMark(student.marks);

    console.log(
      `${student.name}'s Lowest Mark: ${lowest.mark} (${lowest.subjects.join(", ")})`,
    );
  }
}

printStudentsLowestMarks(students);

//pass or faill

function hasPassedAllSubjects(marks) {
  for (const subject in marks) {
    if (marks[subject] < 33) {
      return false;
    }
  }

  return true;
}

function printPassedStudents(students) {
  for (const student of students) {
    if (hasPassedAllSubjects(student.marks)) {
      console.log(student.name);
    }
  }
}

printPassedStudents(students);

function printFailedStudents(students) {
  for (const student of students) {
    if (!hasPassedAllSubjects(student.marks)) {
      console.log(student.name);
    }
  }
}

printFailedStudents(students);

//top student

function findTopStudent(students) {
  let topStudent = students[0];
  let highestTotalMarks = calculateTotalMarks(students[0].marks);

  for (const student of students) {
    const totalMarks = calculateTotalMarks(student.marks);

    if (totalMarks > highestTotalMarks) {
      highestTotalMarks = totalMarks;
      topStudent = student;
    }
  }

  return {
    student: topStudent,
    totalMarks: highestTotalMarks,
  };
}

function printTopStudent(students) {
  const topStudent = findTopStudent(students);

  console.log(
    `${topStudent.student.name}'s Total Marks: ${topStudent.totalMarks}`,
  );
}

printTopStudent(students);

//weak student

function findWeakStudent(students) {
  let weakStudent = students[0];
  let lowestTotalMarks = calculateTotalMarks(students[0].marks);

  for (const student of students) {
    const totalMarks = calculateTotalMarks(student.marks);

    if (totalMarks < lowestTotalMarks) {
      lowestTotalMarks = totalMarks;
      weakStudent = student;
    }
  }

  return {
    student: weakStudent,
    totalMarks: lowestTotalMarks,
  };
}

function printWeakStudent(students) {
  const weakStudent = findWeakStudent(students);

  console.log(
    `${weakStudent.student.name}'s Total Marks: ${weakStudent.totalMarks}`,
  );
}

printWeakStudent(students);

//search a student

function searchStudent(students, studentName) {
  for (const student of students) {
    if (student.name.toLowerCase() === studentName.toLowerCase()) {
      return student;
    }
  }

  return null;
}

//student report

function printStudentReport(student) {
  const totalMarks = calculateTotalMarks(student.marks);
  const averageMarks = calculateAverageMarks(student.marks);
  const highestMark = findHighestMark(student.marks);
  const lowestMark = findLowestMark(student.marks);

  const status = hasPassedAllSubjects(student.marks) ? "Passed" : "Failed";

  console.log("========== STUDENT REPORT ==========");
  console.log(`Name : ${student.name}`);
  console.log(`Age : ${student.age}`);
  console.log(`Total Marks : ${totalMarks}`);
  console.log(`Average Marks : ${averageMarks.toFixed(2)}`);
  console.log(
    `Highest Mark : ${highestMark.mark} (${highestMark.subjects.join(", ")})`,
  );
  console.log(
    `Lowest Mark : ${lowestMark.mark} (${lowestMark.subjects.join(", ")})`,
  );
  console.log(`Status : ${status}`);
  console.log("====================================");
}

//search student report

const student = searchStudent(students, "Rahim");

if (student) {
  printStudentReport(student);
} else {
  console.log("Student not found.");
}

//print all student

function printAllStudents(students) {
  for (const student of students) {
    printStudentReport(student);
  }
}

printAllStudents(students);

//print school report

function printSchoolReport(students) {
  let passedStudents = 0;
  let failedStudents = 0;

  for (const student of students) {
    if (hasPassedAllSubjects(student.marks)) {
      passedStudents++;
    } else {
      failedStudents++;
    }
  }

  const topper = findTopStudent(students);
  const weakStudent = findWeakStudent(students);

  console.log("========== SCHOOL REPORT ==========");
  console.log(`Total Students : ${students.length}`);
  console.log(`Passed : ${passedStudents}`);
  console.log(`Failed : ${failedStudents}`);
  console.log(`Topper : ${topper.student.name}`);
  console.log(`Weak Student : ${weakStudent.student.name}`);
  console.log("===================================");
}

printSchoolReport(students);
