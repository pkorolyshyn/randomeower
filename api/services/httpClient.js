const axios = require("axios");
const { getApiConfiguration } = require("../config/env");

const { upstreamTimeoutMs } = getApiConfiguration();

module.exports = axios.create({
  timeout: upstreamTimeoutMs,
});
