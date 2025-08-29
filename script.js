// ...existing code...
const questions = [
    {
        question: "Look at the graph below. What is the equation of the line shown?",
        choices: [
            "y = x + 1",
            "y = 2x - 1",
            "y = x - 2",
            "y = 2x + 1"
        ],
        answer: 1, // index of "y = 2x - 1"
        hasGraph: true,
        graphType: 'line'
    },
    {
        question: "Look at the graph below. What is the range between the two points on the parabola?",
        choices: [
            "3",
            "4",
            "5",
            "6"
        ],
        answer: 2, // index of "5"
        hasGraph: true,
        graphType: 'parabola',
        parabola: {
            a: 1, b: -4, c: 3, // y = x^2 - 4x + 3
            points: [
                {x: 1, y: 0},
                {x: 4, y: 3}
            ]
        }
    }
];

function renderQuiz() {
    const form = document.getElementById('quiz-form');
    form.innerHTML = '';
    questions.forEach((q, i) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'question';
        qDiv.innerHTML = `<p>${i+1}. ${q.question}</p>`;
        if (q.hasGraph) {
            // Add canvas for graph
            const canvas = document.createElement('canvas');
            canvas.width = 400;
            canvas.height = 300;
            canvas.style.display = 'block';
            canvas.style.marginBottom = '16px';
            canvas.id = `graph-canvas-${i}`;
            qDiv.appendChild(canvas);
        }
        const choicesDiv = document.createElement('div');
        choicesDiv.className = 'choices';
        q.choices.forEach((choice, j) => {
            const id = `q${i}_choice${j}`;
            choicesDiv.innerHTML += `
                <label>
                    <input type="radio" name="q${i}" value="${j}" id="${id}"> ${choice}
                </label>
            `;
        });
        qDiv.appendChild(choicesDiv);
        form.appendChild(qDiv);
    });
    // Draw graphs for questions with graphs
    questions.forEach((q, i) => {
        if (q.hasGraph) {
            if (q.graphType === 'line') drawGraphLine(`graph-canvas-${i}`);
            if (q.graphType === 'parabola') drawGraphParabola(`graph-canvas-${i}`, q.parabola);
        }
    });
// ...existing code...

function drawGraphLine(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Graph settings
    const marginLeft = 60;
    const marginBottom = 40;
    const graphWidth = canvas.width - marginLeft - 30;
    const graphHeight = canvas.height - marginBottom - 30;

    // x and y axis range: 0 to 10
    const xMin = 0;
    const xMax = 10;
    const yMin = 0;
    const yMax = 10;

    // Map function for coordinates
    function map(x, y) {
        const px = marginLeft + ((x - xMin) / (xMax - xMin)) * graphWidth;
        const py = canvas.height - marginBottom - ((y - yMin) / (yMax - yMin)) * graphHeight;
        return [px, py];
    }

    // Draw grid lines
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let x = xMin; x <= xMax; x++) {
        let [px, py0] = map(x, yMin);
        let [, py1] = map(x, yMax);
        ctx.beginPath();
        ctx.moveTo(px, py0);
        ctx.lineTo(px, py1);
        ctx.stroke();
        ctx.font = '15px Arial';
        ctx.fillStyle = '#888';
        ctx.fillText(x, px - 8, canvas.height - marginBottom + 18);
    }
    for (let y = yMin; y <= yMax; y += 2) {
        let [px0, py] = map(xMin, y);
        let [px1, ] = map(xMax, y);
        ctx.beginPath();
        ctx.moveTo(px0, py);
        ctx.lineTo(px1, py);
        ctx.stroke();
        ctx.font = '15px Arial';
        ctx.fillStyle = '#888';
        ctx.fillText(y, marginLeft - 38, py + 5);
    }

    // Axes
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 3;
    // x-axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, canvas.height - marginBottom);
    ctx.lineTo(marginLeft + graphWidth, canvas.height - marginBottom);
    ctx.stroke();
    // y-axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, canvas.height - marginBottom);
    ctx.lineTo(marginLeft, marginBottom);
    ctx.stroke();

    // Axis labels
    ctx.font = 'bold 20px Arial';
    ctx.fillStyle = '#222';
    ctx.fillText('x', marginLeft + graphWidth + 10, canvas.height - marginBottom + 5);
    ctx.fillText('y', marginLeft - 25, marginBottom - 10);

    // Draw line y = 2x - 1
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let [x0, y0] = map(xMin, 2 * xMin - 1);
    ctx.moveTo(x0, y0);
    for (let x = xMin; x <= xMax; x += 0.1) {
        let y = 2 * x - 1;
        if (y >= yMin && y <= yMax) {
            let [px, py] = map(x, y);
            ctx.lineTo(px, py);
        }
    }
    ctx.stroke();

    // Draw point (3, 5)
    let [px, py] = map(3, 5); // (3,5)
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, 2 * Math.PI);
    ctx.fillStyle = '#e74c3c';
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = 'bold 18px Arial';
    ctx.fillStyle = '#e74c3c';
    ctx.fillText('(3, 5)', px + 14, py - 14);
// ...existing code...

function drawGraphParabola(canvasId, parabola) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Match style and layout to line graph
    const marginLeft = 60;
    const marginBottom = 40;
    const graphWidth = canvas.width - marginLeft - 30;
    const graphHeight = canvas.height - marginBottom - 30;

    // x and y axis range: 0 to 10
    const xMin = 0;
    const xMax = 10;
    const yMin = 0;
    const yMax = 10;

    // Map function for coordinates
    function map(x, y) {
        const px = marginLeft + ((x - xMin) / (xMax - xMin)) * graphWidth;
        const py = canvas.height - marginBottom - ((y - yMin) / (yMax - yMin)) * graphHeight;
        return [px, py];
    }

    // Draw grid lines
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    for (let x = xMin; x <= xMax; x++) {
        let [px, py0] = map(x, yMin);
        let [, py1] = map(x, yMax);
        ctx.beginPath();
        ctx.moveTo(px, py0);
        ctx.lineTo(px, py1);
        ctx.stroke();
        ctx.font = '15px Arial';
        ctx.fillStyle = '#888';
        ctx.fillText(x, px - 8, canvas.height - marginBottom + 18);
    }
    for (let y = yMin; y <= yMax; y += 2) {
        let [px0, py] = map(xMin, y);
        let [px1, ] = map(xMax, y);
        ctx.beginPath();
        ctx.moveTo(px0, py);
        ctx.lineTo(px1, py);
        ctx.stroke();
        ctx.font = '15px Arial';
        ctx.fillStyle = '#888';
        ctx.fillText(y, marginLeft - 38, py + 5);
    }

    // Axes
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 3;
    // x-axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, canvas.height - marginBottom);
    ctx.lineTo(marginLeft + graphWidth, canvas.height - marginBottom);
    ctx.stroke();
    // y-axis
    ctx.beginPath();
    ctx.moveTo(marginLeft, canvas.height - marginBottom);
    ctx.lineTo(marginLeft, marginBottom);
    ctx.stroke();

    // Axis labels
    ctx.font = 'bold 20px Arial';
    ctx.fillStyle = '#222';
    ctx.fillText('x', marginLeft + graphWidth + 10, canvas.height - marginBottom + 5);
    ctx.fillText('y', marginLeft - 25, marginBottom - 10);

    // Draw parabola y = ax^2 + bx + c
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let started = false;
    for (let x = xMin; x <= xMax; x += 0.05) {
        let y = parabola.a * x * x + parabola.b * x + parabola.c;
        if (y >= yMin && y <= yMax) {
            let [px, py] = map(x, y);
            if (!started) {
                ctx.moveTo(px, py);
                started = true;
            } else {
                ctx.lineTo(px, py);
            }
        }
    }
    ctx.stroke();

    // Draw points
    parabola.points.forEach((pt, idx) => {
        let [px, py] = map(pt.x, pt.y);
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, 2 * Math.PI);
        ctx.fillStyle = idx === 0 ? '#e74c3c' : '#007bff';
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = 'bold 18px Arial';
        ctx.fillStyle = idx === 0 ? '#e74c3c' : '#007bff';
        ctx.fillText(`(${pt.x}, ${pt.y})`, px + 14, py - 14);
    });
}
}
}

function getUserAnswers() {
    return questions.map((_, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        return selected ? parseInt(selected.value) : null;
    });
}

function showResult() {
    const userAnswers = getUserAnswers();
    let correct = 0;
    let missed = [];
    userAnswers.forEach((ans, i) => {
        if (ans === questions[i].answer) {
            correct++;
        } else {
            missed.push(i);
        }
    });
    const resultDiv = document.getElementById('result');
    let resultHtml = `<strong>You got ${correct} out of ${questions.length} correct.</strong>`;
    if (missed.length > 0) {
        resultHtml += '<br><br><strong>Questions you missed:</strong><ul>';
        missed.forEach(i => {
            resultHtml += `<li>${i+1}. ${questions[i].question} (Correct answer: <em>${questions[i].choices[questions[i].answer]}</em>)</li>`;
        });
        resultHtml += '</ul>';
    }
    resultDiv.innerHTML = resultHtml;
}

document.getElementById('submit-btn').addEventListener('click', function() {
    showResult();
});

renderQuiz();
