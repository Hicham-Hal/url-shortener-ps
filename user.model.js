import { pool } from './lib/connectDb.js'

// Convert a DB row into the JSON shape returned by the API.
function toJSON(row, { includeAccessCount = false } = {}) {
    if (!row) return null
    const result = {
        id: String(row.id),
        url: row.url,
        shortCode: row.short_code,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    }
    if (includeAccessCount) result.accessCount = row.access_count
    return result
}

const URL = {
    toJSON,

    async create({ url, shortCode }) {
        const { rows } = await pool.query(
            'INSERT INTO urls (url, short_code) VALUES ($1, $2) RETURNING *',
            [url, shortCode]
        )
        return rows[0]
    },

    async findByShortCode(shortCode) {
        const { rows } = await pool.query(
            'SELECT * FROM urls WHERE short_code = $1',
            [shortCode]
        )
        return rows[0] || null
    },

    async exists(shortCode) {
        const { rowCount } = await pool.query(
            'SELECT 1 FROM urls WHERE short_code = $1',
            [shortCode]
        )
        return rowCount > 0
    },

    async updateUrl(shortCode, url) {
        const { rows } = await pool.query(
            'UPDATE urls SET url = $1, updated_at = NOW() WHERE short_code = $2 RETURNING *',
            [url, shortCode]
        )
        return rows[0] || null
    },

    // Atomic increment, safe under concurrent requests.
    async incrementAccessCount(shortCode) {
        const { rows } = await pool.query(
            'UPDATE urls SET access_count = access_count + 1 WHERE short_code = $1 RETURNING *',
            [shortCode]
        )
        return rows[0] || null
    },

    async deleteByShortCode(shortCode) {
        const { rowCount } = await pool.query(
            'DELETE FROM urls WHERE short_code = $1',
            [shortCode]
        )
        return rowCount > 0
    }
}

export default URL
