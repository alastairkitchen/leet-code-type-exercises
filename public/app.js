const exerciseSelect = document.querySelector("#exercise");
const runButton = document.querySelector("#run");
const status = document.querySelector("#status");

async function loadExercises() {
  const response = await fetch("/api/exercises");
  if (!response.ok) {
    throw new Error(`Could not load exercises (${response.status})`);
  }

  const exercises = await response.json();
  exerciseSelect.replaceChildren(
    ...exercises.map((exercise) => {
      const option = document.createElement("option");
      option.value = exercise.id;
      option.textContent = exercise.title;
      return option;
    }),
  );

  if (exercises.length === 0) {
    status.textContent = "No exercises found. Add a TypeScript file to exercises/.";
    runButton.disabled = true;
  } else {
    status.textContent = `${exercises.length} exercise(s) ready.`;
  }
}

async function runExercise() {
  const id = exerciseSelect.value;
  if (!id) return;

  runButton.disabled = true;
  status.textContent = `Running ${id}…`;

  try {
    const response = await fetch(`/api/exercises/${encodeURIComponent(id)}.js`);
    if (!response.ok) {
      const result = await response.json().catch(() => null);
      throw new Error(result?.error ?? `Could not load exercise (${response.status})`);
    }

    const moduleUrl = URL.createObjectURL(
      new Blob([await response.text()], { type: "text/javascript" }),
    );
    try {
      await import(moduleUrl);
    } finally {
      URL.revokeObjectURL(moduleUrl);
    }

    status.textContent = `Finished ${id}. See Chrome DevTools Console for output.`;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    status.textContent = `Error: ${message}`;
    console.error(error);
  } finally {
    runButton.disabled = false;
  }
}

runButton.addEventListener("click", runExercise);
loadExercises().catch((error) => {
  status.textContent = `Error: ${error.message}`;
  console.error(error);
});
