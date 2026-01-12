import "dotenv/config";
import { relations } from "./db/relations.js";
import { drizzle } from "drizzle-orm/node-postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const url = new URL(connectionString);
const searchPath = url.searchParams.get("schema") ?? "public";

const db = drizzle({
  connection: {
    connectionString,
    options: `--search_path=${searchPath}`,
  },
  relations,
});

const main = async () => {
  console.log(
    await db.query.posts.findMany({ with: { author: true, categories: true } })
  );
  db.$client.end();
};

main();
