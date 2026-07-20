// Services build authenticated request options before invoking the mocked HTTP
// client. Provide non-empty placeholder credentials so those code paths can run.
// These values are never sent to the external APIs.
process.env.GAMES_CLIENT_ID = "test-games-client-id";
process.env.GAMES_CLIENT_SECRET = "test-games-client-secret";
process.env.GOOGLE_API_ID = "test-google-api-id";
process.env.GOOGLE_API_KEY = "test-google-api-key";
process.env.MOVIES_API_KEY = "test-movies-api-key";
process.env.TRIPADVISOR_API_KEY = "test-tripadvisor-api-key";
process.env.ZOHO_USER = "contact@example.com";
process.env.ZOHO_PASS = "test-zoho-password";
