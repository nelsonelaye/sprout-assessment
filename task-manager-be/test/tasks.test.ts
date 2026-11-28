import request from "supertest";
import { expect } from "chai";
import { describe, it } from "mocha";
import app from "../src/app.js";

describe("Tasks API", () => {
  it("retrieves tasks", async () => {
    const res = await request(app).get("/api/tasks");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
  });

  it("creates a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Test task", description: "Created by Mocha" });

    expect(res.status).to.equal(201);
    expect(res.body.title).to.equal("Test task");
    expect(res.body.status).to.equal("Pending");
  });

  it("rejects a task with missing title", async () => {
    const res = await request(app).post("/api/tasks").send({});

    expect(res.status).to.equal(400);
    expect(res.body.error).to.equal("title is required");
  });

  it("updates a task status", async () => {
    const created = await request(app)
      .post("/api/tasks")
      .send({ title: "Status update task" });

    const res = await request(app)
      .patch(`/api/tasks/${created.body.id}/status`)
      .send({ status: "Completed" });

    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("Completed");
  });

  it("rejects an invalid status", async () => {
    const created = await request(app)
      .post("/api/tasks")
      .send({ title: "Invalid status task" });

    const res = await request(app)
      .patch(`/api/tasks/${created.body.id}/status`)
      .send({ status: "Done" });

    expect(res.status).to.equal(400);
    expect(res.body.error).to.equal(
      "status must be Pending, In Progress, or Completed",
    );
  });

  it("returns 404 when the task does not exist", async () => {
    const res = await request(app)
      .patch("/api/tasks/999999/status")
      .send({ status: "Pending" });

    expect(res.status).to.equal(404);
  });
});
