const { app } = require("@azure/functions");
const mysql = require("mysql2/promise");

app.http("insuranceApi", {
  methods: ["GET", "POST"],
  authLevel: "anonymous",

  handler: async (request, context) => {
    context.log(`Http function processed request for url "${request.url}"`);

    try {
      // Connect to Azure MySQL
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: 3306,
        ssl: {
          rejectUnauthorized: false,
        },
      });

      // Get all cars from the database
      const [cars] = await connection.execute("SELECT * FROM cars");

      // Close database connection
      await connection.end();

      return {
        status: 200,
        jsonBody: cars,
      };
    } catch (error) {
      context.log("Database error:", error);

      return {
        status: 500,
        jsonBody: {
          error: "Could not load cars from database",
          details: error.message,
        },
      };
    }
  },
});
