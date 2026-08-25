const formulas = {

    real: {
        title: "🔢 Real Numbers",
        text: `
            <h3>Euclid's Division Lemma</h3>
            <p>a = bq + r</p>
            <p>Where 0 ≤ r &lt; b</p>

            <h3>HCF and LCM</h3>
            <p>HCF × LCM = Product of two positive integers</p>

            <h3>Terminating Decimal</h3>
            <p>
                For p/q in lowest form, the decimal expansion
                terminates if q = 2ⁿ × 5ᵐ
            </p>
        `
    },

    polynomials: {
        title: "📊 Polynomials",
        text: `
            <h3>Quadratic Polynomial</h3>
            <p>ax² + bx + c, where a ≠ 0</p>

            <h3>Sum of Zeroes</h3>
            <p>α + β = −b/a</p>

            <h3>Product of Zeroes</h3>
            <p>αβ = c/a</p>

            <h3>Polynomial from Zeroes</h3>
            <p>x² − (α + β)x + αβ</p>
        `
    },

    linear: {
        title: "📈 Pair of Linear Equations in Two Variables",
        text: `
            <h3>General Form</h3>
            <p>a₁x + b₁y + c₁ = 0</p>
            <p>a₂x + b₂y + c₂ = 0</p>

            <h3>Unique Solution</h3>
            <p>a₁/a₂ ≠ b₁/b₂</p>

            <h3>No Solution</h3>
            <p>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</p>

            <h3>Infinitely Many Solutions</h3>
            <p>a₁/a₂ = b₁/b₂ = c₁/c₂</p>

            <h3>Graphical Interpretation</h3>
            <p>Intersecting lines → Unique solution</p>
            <p>Parallel lines → No solution</p>
            <p>Coincident lines → Infinitely many solutions</p>
        `
    },

    quadratic: {
        title: "🧮 Quadratic Equations",
        text: `
            <h3>Standard Form</h3>
            <p>ax² + bx + c = 0, where a ≠ 0</p>

            <h3>Quadratic Formula</h3>
            <p>x = (−b ± √(b² − 4ac)) / 2a</p>

            <h3>Discriminant</h3>
            <p>D = b² − 4ac</p>

            <h3>Nature of Roots</h3>
            <p>D &gt; 0 → Two distinct real roots</p>
            <p>D = 0 → Two equal real roots</p>
            <p>D &lt; 0 → No real roots</p>

            <h3>Sum and Product of Roots</h3>
            <p>Sum of roots = −b/a</p>
            <p>Product of roots = c/a</p>
        `
    },

    coordinate: {
        title: "📍 Coordinate Geometry",
        text: `
            <h3>Distance Formula</h3>
            <p>d = √[(x₂ − x₁)² + (y₂ − y₁)²]</p>

            <h3>Section Formula</h3>
            <p>
                P = ((mx₂ + nx₁)/(m+n),
                (my₂ + ny₁)/(m+n))
            </p>

            <h3>Midpoint Formula</h3>
            <p>M = ((x₁+x₂)/2, (y₁+y₂)/2)</p>

            <h3>Area of Triangle</h3>
            <p>
                Area = ½ |x₁(y₂−y₃)
                + x₂(y₃−y₁)
                + x₃(y₁−y₂)|
            </p>

            <p>
                If the area is 0, the three points are collinear.
            </p>
        `
    },

    arithmetic: {
        title: "📈 Arithmetic Progressions (AP)",
        text: `
            <h3>General Form</h3>
            <p>a, a + d, a + 2d, a + 3d, ...</p>

            <h3>Common Difference</h3>
            <p>d = a₂ − a₁</p>

            <h3>nth Term</h3>
            <p>aₙ = a + (n − 1)d</p>

            <h3>Sum of First n Terms</h3>
            <p>Sₙ = n/2 [2a + (n − 1)d]</p>

            <h3>Sum Using Last Term</h3>
            <p>Sₙ = n/2 (a + l)</p>

            <p>
                a = first term,
                d = common difference,
                n = number of terms,
                l = last term
            </p>
        `
    },

    triangles: {
        title: "🔺 Triangles",
        text: `
            <h3>Basic Proportionality Theorem</h3>
            <p>
                If a line is parallel to one side of a triangle,
                it divides the other two sides proportionally.
            </p>

            <p>DE ∥ BC ⇒ AD/DB = AE/EC</p>

            <h3>Converse of BPT</h3>
            <p>
                If AD/DB = AE/EC, then DE ∥ BC.
            </p>

            <h3>Similar Triangles</h3>
            <p>AB/DE = BC/EF = AC/DF</p>

            <h3>Area of Similar Triangles</h3>
            <p>
                Area(△ABC) / Area(△DEF) = (AB/DE)²
            </p>

            <h3>Pythagoras Theorem</h3>
            <p>
                Hypotenuse² = Base² + Perpendicular²
            </p>

            <h3>Converse of Pythagoras Theorem</h3>
            <p>
                If the square of the longest side equals
                the sum of squares of the other two sides,
                the triangle is right-angled.
            </p>
        `
    },

    circles: {
        title: "⭕ Circles",
        text: `
            <h3>Tangent to a Circle</h3>
            <p>
                The tangent at any point of a circle
                is perpendicular to the radius through
                the point of contact.
            </p>

            <p>Radius ⟂ Tangent</p>

            <h3>Number of Tangents</h3>
            <p>Inside a circle → No tangent</p>
            <p>On the circle → One tangent</p>
            <p>Outside the circle → Two tangents</p>

            <h3>Tangents from an External Point</h3>
            <p>
                The lengths of two tangents drawn
                from an external point to a circle are equal.
            </p>

            <p>PA = PB</p>
        `
    },

    areasCircles: {
        title: "📐 Areas Related to Circles",
        text: `
            <h3>Circumference of a Circle</h3>
            <p>C = 2πr</p>

            <h3>Area of a Circle</h3>
            <p>A = πr²</p>

            <h3>Length of an Arc</h3>
            <p>
                Length of arc = (θ/360°) × 2πr
            </p>

            <h3>Area of a Sector</h3>
            <p>
                Area of sector = (θ/360°) × πr²
            </p>

            <h3>Area of a Segment</h3>
            <p>
                Area of segment =
                Area of sector − Area of triangle
            </p>

            <h3>Important</h3>
            <p>
                Use π = 22/7 or 3.14 as specified in the question.
            </p>
        `
    },

    areas: {
        title: "🧊 Surface Areas & Volumes",
        text: `
            <h3>Cuboid</h3>
            <p>Total Surface Area = 2(lb + bh + hl)</p>
            <p>Volume = l × b × h</p>

            <h3>Cube</h3>
            <p>Total Surface Area = 6a²</p>
            <p>Volume = a³</p>

            <h3>Cylinder</h3>
            <p>Curved Surface Area = 2πrh</p>
            <p>Total Surface Area = 2πr(h + r)</p>
            <p>Volume = πr²h</p>

            <h3>Cone</h3>
            <p>Slant Height: l = √(r² + h²)</p>
            <p>Curved Surface Area = πrl</p>
            <p>Total Surface Area = πr(l + r)</p>
            <p>Volume = ⅓πr²h</p>

            <h3>Sphere</h3>
            <p>Surface Area = 4πr²</p>
            <p>Volume = ⁴⁄₃πr³</p>

            <h3>Hemisphere</h3>
            <p>Curved Surface Area = 2πr²</p>
            <p>Total Surface Area = 3πr²</p>
            <p>Volume = ⅔πr³</p>
        `
    },

    statistics: {
        title: "📊 Statistics",
        text: `
            <h3>Mean</h3>
            <p>Mean = Σx / n</p>

            <h3>Mean of Grouped Data</h3>
            <p>Mean = Σfᵢxᵢ / Σfᵢ</p>

            <h3>Assumed Mean Method</h3>
            <p>
                Mean = a + (Σfᵢdᵢ / Σfᵢ)
            </p>

            <h3>Step-Deviation Method</h3>
            <p>
                Mean = a + h(Σfᵢuᵢ / Σfᵢ)
            </p>

            <h3>Median</h3>
            <p>
                Median = l + [(n/2 − cf) / f] × h
            </p>

            <h3>Mode</h3>
            <p>
                Mode = l + [(f₁ − f₀) /
                (2f₁ − f₀ − f₂)] × h
            </p>

            <h3>Empirical Relation</h3>
            <p>
                Mode = 3 × Median − 2 × Mean
            </p>
        `
    },

    probability: {
        title: "🎲 Probability",
        text: `
            <h3>Probability of an Event</h3>

            <p>
                P(E) = Number of favourable outcomes
                / Total number of equally likely outcomes
            </p>

            <h3>Range of Probability</h3>
            <p>0 ≤ P(E) ≤ 1</p>

            <h3>Impossible Event</h3>
            <p>P(E) = 0</p>

            <h3>Sure Event</h3>
            <p>P(E) = 1</p>

            <h3>Complementary Event</h3>
            <p>P(not E) = 1 − P(E)</p>

            <h3>Important</h3>
            <p>Probability is always between 0 and 1.</p>
        `
    }
};


/* Chapter Formula */

function showFormula(chapter) {

    const box = document.getElementById("formula-box");

    if (!formulas[chapter]) {
        box.innerHTML = `
            <h2>⚠️ Formula Not Found</h2>
            <p>This chapter has not been added yet.</p>
        `;
        return;
    }

    box.innerHTML = `
        <h2>${formulas[chapter].title}</h2>
        ${formulas[chapter].text}
    `;
}


/* Search */

const search = document.getElementById("search");

if (search) {

    search.addEventListener("input", function () {

        const query = search.value.toLowerCase();

        const buttons = document.querySelectorAll(".chapters button");

        buttons.forEach(function (button) {

            const text = button.textContent.toLowerCase();

            button.style.display =
                text.includes(query) ? "block" : "none";

        });

    });
}


/* Calculator */

const calcDisplay = document.getElementById("calcDisplay");

function addCalc(value) {

    if (calcDisplay) {
        calcDisplay.value += value;
    }
}

function clearCalc() {

    if (calcDisplay) {
        calcDisplay.value = "";
    }
}

function calculate() {

    if (!calcDisplay) return;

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