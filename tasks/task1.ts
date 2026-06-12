import type { Task } from "graphile-worker";

const task: Task = async (payload, helpers) => {
  console.dir(payload);
};

export default task;
