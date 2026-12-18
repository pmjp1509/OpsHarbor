const { test } = require("node:test");
const assert = require("node:assert/strict");

const {
  escapeRegex,
  normalizeTaskPagination,
} = require("../dist/utils/task-query.js");
const {
  createTaskSchema,
} = require("../dist/validation/task.validation.js");

test("escapes regex metacharacters in work-item keywords", () => {
  assert.equal(escapeRegex("prod.(a+)$"), "prod\\.\\(a\\+\\)\\$");
});

test("normalizes page number and caps page size", () => {
  assert.deepEqual(normalizeTaskPagination("3", "500"), {
    pageNumber: 3,
    pageSize: 100,
  });
});

test("uses safe defaults for invalid pagination values", () => {
  assert.deepEqual(normalizeTaskPagination("0", "-5"), {
    pageNumber: 1,
    pageSize: 10,
  });
});

test("applies defaults to optional work-item fields", () => {
  const parsed = createTaskSchema.parse({
    title: "Production API incident",
    priority: "HIGH",
    status: "TODO",
  });

  assert.equal(parsed.environment, "DEVELOPMENT");
  assert.equal(parsed.workType, "INCIDENT");
  assert.equal(parsed.assignedTo, undefined);
});

test("rejects blank titles and invalid environment values", () => {
  assert.throws(() =>
    createTaskSchema.parse({
      title: "   ",
      priority: "HIGH",
      status: "TODO",
    })
  );

  assert.throws(() =>
    createTaskSchema.parse({
      title: "Invalid environment",
      priority: "HIGH",
      status: "TODO",
      environment: "LOCAL",
    })
  );
});
