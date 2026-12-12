const fs = require("fs");
const path = require("path");

const indexPath = path.join(__dirname, "..", "www", "index.html");

if (!fs.existsSync(indexPath)) {
  console.error("Missing required web asset: www/index.html");
  process.exit(1);
}

console.log("Web assets ready: www/index.html");
