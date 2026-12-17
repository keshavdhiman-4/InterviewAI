const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Forces Node.js to use Google DNS

require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

async function startServer() {
    await connectToDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer().catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
});