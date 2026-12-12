import { config } from "dotenv";
import startApi from "./api/startApi";
import Cache from "./types/cache";
import startDatabase from "./database/startDatabase";
import EventEmitter from "events";
import scheduleJobs from "./scheduledJobs/scheduleJobs";
config();

const MASTER_INSTANCE = process.env.MASTER_INSTANCE == "true";

(async () => {
  const cache: Cache = {
    events: new EventEmitter(),
  };

  await startDatabase(cache);
  startApi(cache);

  if (MASTER_INSTANCE) scheduleJobs(cache);
})();
