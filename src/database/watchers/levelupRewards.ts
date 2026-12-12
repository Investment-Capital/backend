import DatabaseWatcher from "../../types/databaseWatcher";
import investors from "../schemas/investors";

export default {
  model: investors,
  masterInstance: true,
  execute: (_, change) => {
    if (change.operationType != "update") return;
    if (!change.updateDescription.updatedFields?.xp) return;

    console.log(change);
    // add logic or smth
  },
} satisfies DatabaseWatcher;
