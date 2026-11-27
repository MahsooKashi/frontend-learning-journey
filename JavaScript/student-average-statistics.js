"use strict";
const classStudents = [
    { name: "Sara", grades: [17, 19, 14] },
    { name: "Ali", grades: [8, 12, 9] },
    { name: "Neda", grades: [] }
];

function average(scores) {
    if (scores.length === 0) {
        return null;
    }
    let sum = 0;
    for (const s of scores) {
        sum = sum + s;
    }
    return sum / scores.length;
}

for (const student of classStudents) {
    const studentAverage = average(student.grades);
    if (studentAverage === null) {
        console.log(student.name + ": No Score");
    } else {
        console.log(student.name + ": " + studentAverage);
    }

}
//Sara: 16.666666666666668, Ali: 9.666666666666666, Neda: No Score


function topStudent(students) {
    let bestName = null;
    let bestAvg = null;
    for (const student of students) {
        const avg = average(student.grades);
        if (avg !== null && (bestAvg === null || avg > bestAvg)) {
            bestAvg = avg;
            bestName = student.name;
        }
    }
    if (bestName === null) {
        return "No Score";
    }
    return bestName;
}



console.log(topStudent(classStudents));                          // "Sara"
console.log(topStudent([]));                                // "No Score"
console.log(topStudent([{ name: "Neda", grades: [] }]));    // "No Score"


function worstStudent(students) {
    let worstName = null;
    let worstAvg = null;
    for (const student of students) {
        const avg = average(student.grades);
        if (avg !== null && (worstAvg === null || avg < worstAvg)) {
            worstAvg = avg;
            worstName = student.name;
        }

    }
    if (worstName === null) {
        return "No Score";
    }
    return worstName;
}
console.log(worstStudent(classStudents));                          // "Ali"
console.log(worstStudent([]));                                     // "No Score"
console.log(worstStudent([{ name: "Neda", grades: [] }]));         // "No Score"
