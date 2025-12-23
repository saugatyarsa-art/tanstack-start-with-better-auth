import { createServerOnlyFn } from "@tanstack/react-start";
import { drizzle } from "drizzle-orm/neon-http";

// export const db = drizzle(process.env.DATABASE_URL);

const getDatabase = createServerOnlyFn(() => {
	const connectionString = process.env.DATABASE_URL;
	return drizzle(connectionString!);
});

export const db = getDatabase();
