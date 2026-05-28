import { Pool } from "pg";
export declare const pgPool: Pool;
export declare function initializeDatabase(): Promise<void>;
