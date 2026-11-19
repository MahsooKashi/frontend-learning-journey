const grades = [17, 16.5, 19, 14, 8, 9.75, 20];

function average(scores) {
    if (scores.length === 0) {
        return null;
    }

    let sum = 0;

    for (const score of scores) {
        sum = sum + score;
    }

    return sum / scores.length;
}

function countPassed(scores) {
    let pass = 0;

    for (const score of scores) {
        if (score >= 10) {
            pass = pass + 1;
        }
    }

    return pass;
}

function highest(scores) {
    if (scores.length === 0) {
        return null;
    }

    let score = scores[0];

    for (const s of scores) {
        if (s > score) {
            score = s;
        }
    }

    return score;
}

function lowest(scores) {
    if (scores.length === 0) {
        return null;
    }

    let score = scores[0];

    for (const s of scores) {
        if (s < score) {
            score = s;
        }
    }

    return score;
}

console.log("Average:", average(grades));
console.log("Passed:", countPassed(grades));
console.log("Highest:", highest(grades));
console.log("Lowest:", lowest(grades));
