const { getApiConfiguration, validateEnvironment } = require("./config/env");

validateEnvironment();

const app = require("./app");
const { port } = getApiConfiguration();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
