import mysql, { type ExecuteValues, type QueryResult } from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

export async function executeQuery<T extends QueryResult = QueryResult>(
    sql: string,
    params: ExecuteValues[] = []
): Promise<T> {
    const dbConnection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 3306
    })

    try {
        const [result] = await dbConnection.execute<T>(sql, params)
        return result
    } finally {
        await dbConnection.end()
    }
}

