import { configDotenv } from 'dotenv'
import pg from 'pg'

configDotenv()

// Use DATABASE_URL if provided, otherwise fall back to individual variables.
export const pool = new pg.Pool(
    process.env.DATABASE_URL
        ? { connectionString: process.env.DATABASE_URL }
        : {
            host: process.env.DB_HOST || 'localhost',
            port: Number(process.env.DB_PORT) || 5432,
            user: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        }
)

async function connectDB() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS urls (
                id           BIGSERIAL PRIMARY KEY,
                url          TEXT NOT NULL,
                short_code   VARCHAR(16) NOT NULL UNIQUE,
                access_count INTEGER NOT NULL DEFAULT 0,
                created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
        `)
        console.log('Db connected')
    } catch (err) {
        console.log(err)
    }
}

export default connectDB
