function analyze() {

    let marks = [
        Number(document.getElementById("1").value),
        Number(document.getElementById("2").value),
        Number(document.getElementById("3").value),
        Number(document.getElementById("4").value)

    ];


    if (marks.some(m => m <= 0 || m > 100)) {
        alert("Enter valid marks between 1 and 100");
        return;
    }

    let total = marks.reduce((sum, m) => sum + m, 0);
    let avg = total / marks.length;

    let grade = "";

    if (avg >= 90) grade = "A";
    else if (avg >= 75) grade = "B";
    else if (avg >= 60) grade = "C";
    else if (avg >= 40) grade = "D";
    else grade = "Fail";

    document.getElementById("total").innerText = "Total: " + total;
    document.getElementById("avg").innerText = "Average: " + avg.toFixed(2);
    document.getElementById("grade").innerText = "Grade: " + grade;
}