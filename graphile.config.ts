import type {} from "graphile-worker";
import { WorkerProPreset } from "@graphile-pro/worker";

const LoadTsPlugin: GraphileConfig.Plugin = {
  name: "LoadTsPlugin",
  worker: {
    hooks: {
      async loadTaskFromFiles(ctx, event) {
        if (!event.handler) {
          const tsFile = event.fileDetailsList.find(
            (d) => d.extension === ".ts" || d.extension === ".mts",
          );
          if (tsFile) {
            event.handler = (await import(tsFile.fullPath)).default;
          }
        }
      },
    },
  },
};

const preset = {
  extends: [WorkerProPreset],
  plugins: [LoadTsPlugin],
  worker: {
    connectionString: "postgres:///graphile_worker_test",
    fileExtensions: ["ts"],
  },
} satisfies GraphileConfig.Preset;

export default preset;
