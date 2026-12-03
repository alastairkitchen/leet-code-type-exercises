import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { build } from "esbuild";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, "..");
const exercisesDirectory = path.join(projectDirectory, "exercises");
const publicDirectory = path.join(projectDirectory, "public");
const port = Number(process.env.PORT ?? 3000);
const app = express();

async function listExercises() {
  const files = await readdir(exercisesDirectory, { withFileTypes: true });

  return files
    .filter((file) => file.isFile() && file.name.endsWith(".ts"))
    .map((file) => {
      const id = file.name.slice(0, -3);
      return { id, title: id.replaceAll("-", " ") };
    })
    .sort((first, second) => first.id.localeCompare(second.id));
}

app.use(express.static(publicDirectory));

app.get("/api/exercises", async (_request, response, next) => {
  try {
    response.json(await listExercises());
  } catch (error) {
    next(error);
  }
});

app.get("/api/exercises/:id.js", async (request, response, next) => {
  try {
    const { id } = request.params;
    const exercises = await listExercises();

    if (!exercises.some((exercise) => exercise.id === id)) {
      response.status(404).json({ error: `Exercise not found: ${id}` });
      return;
    }

    const result = await build({
      entryPoints: [path.join(exercisesDirectory, `${id}.ts`)],
      bundle: true,
      write: false,
      format: "esm",
      platform: "browser",
      target: "es2020",
      sourcemap: "inline",
    });

    response.type("text/javascript").send(result.outputFiles[0].text);
  } catch (error) {
    if (error instanceof Error && "errors" in error) {
      response.status(400).json({ error: error.message });
      return;
    }

    next(error);
  }
});

app.use(
  (
    error: Error,
    _request: express.Request,
    response: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(error);
    response.status(500).json({ error: "Internal server error" });
  },
);

app.listen(port, "127.0.0.1", () => {
  console.log(`Exercise runner listening at http://localhost:${port}`);
});
