export const db_conf = {
    // host: '10.34.220.157',
    // host: '10.247.200.33',
    host: '10.34.220.228',
    port: 5432,
    user: 'postgres',
    password: 'firewalledanyway',
    database: 'api'
}

export const server_conf = {
    port: 8000,
    jwt_secret: process.env.JWT_SECRET
}
