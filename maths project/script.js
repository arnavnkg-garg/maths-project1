// ===== Divine Formula Solver — script.js =====

const formulas = [
  { name: "Simple Interest",
     formula: "SI = (P × R × T) / 100",
      inputs: ["P", "R", "T"],
       solve: ({ P, R, T }) => (P * R * T) / 100 },
  { name: "Addition",
     formula: "a + b",
      inputs: ["a", "b"],
       solve: ({a,b}) => a + b },
  { name: "Subtraction",
     formula: "a - b",
      inputs: ["a", "b"],
       solve: ({a,b}) => a - b },
  { name: "Multiply",
     formula: "a × b",
      inputs: ["a", "b"],
       solve: ({a,b}) => a * b },
  { name: "Identity: (a + b)²",
     formula: "(a + b)² = a² + 2ab + b²",
      inputs: ["a", "b"],
       solve: ({ a, b }) => a*a + 2*a*b + b*b },
  { name: "Identity: (a - b)²",
     formula: "(a - b)² = a² - 2ab + b²",
      inputs: ["a", "b"],
       solve: ({ a, b }) => a*a - 2*a*b + b*b },
  { name: "Identity: (a + b)(a - b)",
     formula: "(a + b)(a - b) = a² - b²",
      inputs: ["a", "b"],
       solve: ({ a, b }) => a*a - b*b },
  { name: "Identity: (a + b)³",
     formula: "(a + b)³ = a³ + 3a²b + 3ab² + b³",
      inputs: ["a", "b"],
       solve: ({ a, b }) => a**3 + 3*a*a*b + 3*a*b*b + b**3 },
  { name: "Identity: (a - b)³",
     formula: "(a - b)³ = a³ - 3a²b + 3ab² - b³",
      inputs: ["a", "b"],
       solve: ({ a, b }) => a**3 - 3*a*a*b + 3*a*b*b - b**3 },
  { name: "Area of Square",
     formula: "A = side²",
      inputs: ["side"],
       solve: ({ side }) => side*side },
  { name: "Area of Rectangle",
     formula: "A = length × width",
      inputs: ["length", "width"],
       solve: ({ length, width }) => length*width },
  { name: "Area of Parallelogram",
     formula: "A = base × height",
      inputs: ["base", "height"],
       solve: ({ base, height }) => base*height },
  { name: "Area of Rhombus",
     formula: "A = ½ × d₁ × d₂",
      inputs: ["d1", "d2"],
       solve: ({ d1, d2 }) => 0.5*d1*d2 },
  { name: "Area of Trapezium",
     formula: "A = ½(a + b) × h",
      inputs: ["a", "b", "h"],
       solve: ({ a, b, h }) => 0.5*(a+b)*h },
  { name: "Surface Area of Cube",
     formula: "S.A.= 6a²",
      inputs: ["a"],
       solve: ({ a }) => 6*a*a },
  { name: "Surface Area of Cuboid",
     formula: "S.A.= 2(lb + bh + hl)",
      inputs: ["l", "b", "h"],
       solve: ({ l, b, h }) => 2*(l*b + b*h + h*l) },
  { name: "Volume of Cube",
     formula: "V = a³",
      inputs: ["a"],
       solve: ({ a }) => a*a*a },
  { name: "Volume of Cuboid",
     formula: "V = l × b × h",
      inputs: ["l", "b", "h"],
       solve: ({ l, b, h }) => l*b*h },
  { name: "Speed",
     formula: "Speed = Distance / Time",
      inputs: ["Distance", "Time"],
       solve: ({ Distance, Time }) => Distance/Time },
  { name: "Pressure",
     formula: "P = F / A",
      inputs: ["F", "A"],
       solve: ({ F, A }) => F/A },
  { name: "Density",
     formula: "ρ = Mass / Volume",
      inputs: ["Mass", "Volume"],
       solve: ({ Mass, Volume }) => Mass/Volume },
];

// Populate dropdown
function populateDropdown() {
  const select = document.getElementById("formulaSelect");
  select.innerHTML = '<option value="">-- Select a Formula --</option>';
  formulas.forEach((f, i) => {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = `${f.name} — ${f.formula}`;
    select.appendChild(option);
  });
}

// Render inputs
function renderInputs() {
  const index = document.getElementById("formulaSelect").value;
  const inputBox = document.getElementById("inputFields");
  inputBox.innerHTML = "";

  if (index === "") return;

  const formula = formulas[index];

  // If Custom Problem, render a single wide input
  if (formula.name === "Custom Problem") {
    const field = document.createElement("input");
    field.type = "text";
    field.placeholder = "Type an expression or equation (e.g., 2x + 3 = 11)";
    field.id = "expression";
    field.addEventListener("keydown", (e) => { if (e.key === "Enter") solve(); });
    inputBox.appendChild(field);
    field.focus();
    return;
  }

  // Otherwise render fields for each variable
  formula.inputs.forEach((input, i) => {
    const field = document.createElement("input");
    field.type = "text"; // supports numbers or fractions like 3/4
    field.placeholder = input;
    field.id = input;

    if (i === formula.inputs.length - 1) {
      field.addEventListener("keydown", (e) => { if (e.key === "Enter") solve(); });
    }

    inputBox.appendChild(field);
  });

  if (formula.inputs.length > 0) {
    document.getElementById(formula.inputs[0]).focus();
  }
}

// Solve function
function solve() {
  const index = document.getElementById("formulaSelect").value;
  const resultBox = document.getElementById("resultBox");
  if (index === "") {
    resultBox.textContent = "Please select a formula.";
    return;
  }

  const formula = formulas[index];
  const values = {};
  let valid = true;

  formula.inputs.forEach((input) => {
    const raw = document.getElementById(input).value.trim();
    let val;

    if (formula.name === "Custom Problem") {
      values[input] = raw; // keep raw expression/equation
    } else {
      if (raw.includes("/")) {
        const parts = raw.split("/");
        if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
          val = parseFloat(parts[0]) / parseFloat(parts[1]);
        } else {
          valid = false;
        }
      } else {
        val = parseFloat(raw);
        if (isNaN(val)) valid = false;
      }
      values[input] = val;
    }
  });

  if (!valid && formula.name !== "Custom Problem") {
    resultBox.textContent = "⚡ The numbers resist your call. Align them properly.";
    return;
  }

  const result = formula.solve(values);

  if (formula.name === "Custom Problem") {
    resultBox.innerHTML = `<pre>${result}</pre>`;
  } else {
    let substitution = formula.formula;
    for (const key in values) {
      substitution = substitution.replace(new RegExp(key, "g"), values[key]);
    }
    resultBox.innerHTML = `
      <p><strong>Formula:</strong> ${formula.formula}</p>
      <p><strong>Substitution:</strong> ${substitution}</p>
      <p><strong>Result:</strong> ${typeof result === "number" ? result.toFixed(2) : result}</p>
    `;
  }
}

// Solve custom expressions with variables
function solveExpression(expr) {
  const steps = [];
  try {
    // Equation case
    if (expr.includes("=")) {
      steps.push(`Step 1: Original equation → ${expr}`);

      const [lhs, rhs] = expr.split("=");
      const simplifiedLHS = math.simplify(lhs).toString();
      const simplifiedRHS = math.simplify(rhs).toString();
      steps.push(`Step 2: Simplify → ${simplifiedLHS} = ${simplifiedRHS}`);

      // Detect variables automatically
      const variables = Object.keys(math.parse(lhs).filter(node => node.isSymbolNode)
        .reduce((acc, node) => { acc[node.name] = true; return acc; }, {}));

      // Solve for all variables
      let solution;
      if (variables.length > 0) {
        solution = math.solve(`${simplifiedLHS} = ${simplifiedRHS}`, variables);
        steps.push(`Step 3: Solve → ${JSON.stringify(solution)}`);
      } else {
        steps.push("Step 3: No variables detected to solve for.");
      }

      return steps.join("\n");
    } 
    // Expression case
    else {
      steps.push(`Step 1: Original expression → ${expr}`);
      const simplified = math.simplify(expr).toString();
      steps.push(`Step 2: Simplify → ${simplified}`);

      let result;
      try {
        result = math.evaluate(expr);
        steps.push(`Final Result → ${result}`);
      } catch {
        steps.push(`Final Result → ${simplified}`);
      }

      return steps.join("\n");
    }
  } catch (e) {
    return "⚡ The formula resists—check your syntax.";
  }
}


// Boot
document.addEventListener("DOMContentLoaded", () => {
  populateDropdown();
  // Optionally render inputs for the first formula automatically:
  // document.getElementById("formulaSelect").value = "0";
  // renderInputs();
});