const fields = {
  power: {
    input: document.getElementById("power"),
    shell: document.getElementById("power-shell"),
    error: document.getElementById("power-error"),
    label: "La potencia",
    maximum: 100000,
    maximumLabel: "100 000 W",
  },
  hours: {
    input: document.getElementById("hours"),
    shell: document.getElementById("hours-shell"),
    error: document.getElementById("hours-error"),
    label: "Las horas",
    maximum: 24,
    maximumLabel: "24 horas",
  },
  days: {
    input: document.getElementById("days"),
    shell: document.getElementById("days-shell"),
    error: document.getElementById("days-error"),
    label: "Los días",
    maximum: 31,
    maximumLabel: "31 días",
  },
};

const form = document.getElementById("energy-form");
const resultEmpty = document.getElementById("result-empty");
const resultSummary = document.getElementById("result-summary");
const monthlyValue = document.getElementById("monthly-value");
const levelBadge = document.getElementById("level-badge");
const resultNote = document.getElementById("result-note");
const clearButton = document.getElementById("clear-button");

function parseNumber(value) {
  return Number(value.trim().replace(",", "."));
}

function showError(field, message) {
  field.error.textContent = message;
  field.error.hidden = false;
  field.shell.classList.add("invalid");
  field.input.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  field.error.textContent = "";
  field.error.hidden = true;
  field.shell.classList.remove("invalid");
  field.input.setAttribute("aria-invalid", "false");
}

function showEmptyResult() {
  resultEmpty.hidden = false;
  resultSummary.hidden = true;
}

function validateField(field, key) {
  const raw = field.input.value.trim();

  if (!raw) {
    showError(field, `${field.label} es obligatoria; introduce un número.`);
    return null;
  }

  const value = parseNumber(raw);

  if (!Number.isFinite(value)) {
    showError(field, "Escribe un número válido.");
    return null;
  }

  if (value <= 0) {
    showError(field, "El valor debe ser mayor que cero.");
    return null;
  }

  if (value > field.maximum) {
    showError(field, `El máximo permitido es ${field.maximumLabel}.`);
    return null;
  }

  if (key === "days" && !Number.isInteger(value)) {
    showError(field, "Los días deben ser un número entero.");
    return null;
  }

  clearError(field);
  return value;
}

function showResult(consumption) {
  const level =
    consumption < 100 ? "BAJO" : consumption < 300 ? "MEDIO" : "ALTO";
  const notes = {
    BAJO: "Un consumo moderado. Pequeños hábitos también suman.",
    MEDIO: "Un consumo intermedio. Revisa cuánto tiempo permanece encendido.",
    ALTO: "Un consumo alto. Reducir las horas de uso puede marcar una diferencia.",
  };

  monthlyValue.textContent = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 2,
  }).format(consumption);
  levelBadge.textContent = level;
  levelBadge.className = `level ${level.toLowerCase()}`;
  resultNote.textContent = notes[level];
  resultEmpty.hidden = true;
  resultSummary.hidden = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showEmptyResult();

  const values = {};
  for (const [key, field] of Object.entries(fields)) {
    values[key] = validateField(field, key);
  }

  const firstInvalidField = Object.values(fields).find(
    (field) => field.input.getAttribute("aria-invalid") === "true",
  );

  if (firstInvalidField) {
    firstInvalidField.input.focus();
    return;
  }

  const consumption = (values.power / 1000) * values.hours * values.days;
  showResult(consumption);
});

for (const field of Object.values(fields)) {
  field.input.addEventListener("input", () => {
    clearError(field);
    showEmptyResult();
  });
}

clearButton.addEventListener("click", () => {
  form.reset();
  for (const field of Object.values(fields)) {
    clearError(field);
  }
  showEmptyResult();
  fields.power.input.focus();
});
