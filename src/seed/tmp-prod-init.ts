import config from "@payload-config";
import { getPayload } from "payload";

const payload = await getPayload({ config });
console.log("INIT OK", (await payload.count({ collection: "insights" })).totalDocs);
process.exit(0);
