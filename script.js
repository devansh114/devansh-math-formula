const formulas = {

    real: {
        title: "🔢 Real Numbers",

        text: `
            <p>Euclid's Division Lemma: a = bq + r</p>

            <p>HCF × LCM = Product of two numbers</p>
        `
    },

    polynomials: {
        title: "📊 Polynomials",

        text: `
            <p>For ax² + bx + c:</p>

            <p>Sum of zeroes = −b/a</p>

            <p>Product of zeroes = c/a</p>
        `
    },

    linear: {
        title: "📈 Pair of Linear Equations",

        text: `
            <p>a₁x + b₁y + c₁ = 0</p>

            <p>a₂x + b₂y + c₂ = 0</p>

            <p>Unique solution:
            a₁/a₂ ≠ b₁/b₂</p>
        `
    },

    quadratic: {
        title: "🧮 Quadratic Equations",

        text: `
            <p>ax² + bx + c = 0</p>

            <p>x = (−b ± √(b² − 4ac)) / 2a</p>

            <p>Discriminant:
            D = b² − 4ac</p>
        `
    },

    coordinate: {
        title: "📍 Coordinate Geometry",

        text: `
            <p>
            Distance:
            d = √[(x₂ − x₁)² + (y₂ − y₁)²]
            </p>

            <p>
            Midpoint:
            M = ((x₁+x₂)/2, (y₁+y₂)/2)
            </p>

            <p>
            Section:
            P = ((mx₂+nx₁)/(m+n),
            (my₂+ny₁)/(m+n))
            </p>
        `
    },

    triangles: {
        title: "🔺 Triangles",

        text: `
            <p>
            Pythagoras Theorem:
            Hypotenuse² =
            Base² + Perpendicular²
            </p>

            <p>
            Area =
            ½ × Base × Height
            </p>
        `
    },

    circles: {
        title: "⭕ Circles",

        text: `
            <p>
            Circumference = 2πr
            </p>

            <p>
            Area = πr²
            </p>
        `
    },

    areas: {
        title: "📐 Areas & Volumes",

        text: `
            <p>
            Cuboid Volume = l × b × h
            </p>

            <p>
            Cube Volume = a³
            </p>

            <p>
            Cylinder Volume = πr²h
            </p>

            <p>
            Cone Volume = ⅓πr²h
            </p>

            <p>
            Sphere Volume = ⁴⁄₃πr³
            </p>
        `
    },

    statistics: {
        title: "📊 Statistics",

        text: `
            <p>
            Mean =
            Sum of observations /
            Number of observations
            </p>

            <p>Median = Middle value</p>

            <p>
            Mode =
            Most frequently occurring value
            </p>
        `
    },

    probability: {
        title: "🎲 Probability",

        text: `
            <p>
            P(E) =
            Favourable outcomes /
            Total outcomes
            </p>

            <p>
            0 ≤ P(E) ≤ 1
            </p>
        `
    }

};


/* Show Formula */

function showFormula(chapter) {

    const box =
        document.getElementById("formula-box");

    box.innerHTML = `

        <h2>
            ${formulas[chapter].title}
        </h2>

        ${formulas[chapter].text}

    `;
}


/* Search */

const search =
    document.getElementById("search");

search.addEventListener(
    "input",
    function () {

        const query =
            search.value.toLowerCase();

        const buttons =
            document.querySelectorAll(
                ".chapters button"
            );

        buttons.forEach(
            function (button) {

                const text =
                    button.textContent
                    .toLowerCase();

                if (text.includes(query)) {

                    button.style.display =
                        "block";

                } else {

                    button.style.display =
                        "none";

                }

            }
        );

    }
);let calcDisplay = document.getElementById("calcDisplay");

function addCalc(value) {
    calcDisplay.value += value;
}

function clearCalc() {
    calcDisplay.value = "";
}

function calculate() {
    try {
        const expression = calcDisplay.value;

        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            calcDisplay.value = "Invalid";
            return;
        }

        calcDisplay.value = Function(
            `"use strict"; return (${expression})`
        )();
    } catch {
        calcDisplay.value = "Error";
    }
}