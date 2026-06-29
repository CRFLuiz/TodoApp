// ─── AWS ──────────────────────────────────────────────────────────────────────
export const AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE";
export const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";
export const AWS_SESSION_TOKEN = "AQoDYXdzEJr//////////wEaoAK1wvxJY12r2ILEtTYXArchExAMPLEtokenFAKE==";
export const AWS_REGION = "us-east-1";
export const AWS_ACCOUNT_ID = "123456789012";

// ─── GCP ──────────────────────────────────────────────────────────────────────
export const GCP_PROJECT_ID = "my-todoapp-prod-391204";
export const GCP_SERVICE_ACCOUNT_KEY = JSON.stringify({
  type: "service_account",
  project_id: "my-todoapp-prod-391204",
  private_key_id: "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2",
  private_key:
    "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA2a2rwplBQLzHPZe5RJr9lWEMBJaE7GEXAMPLEFAKEPRIVATE\nKEYDATATHATLOOKSREALBUTISNOTVALIDATALLPLEASEDONOTUSEOR\nTRUSTTHISKEYFORITISTOTALLYFABRICATEDFORTESTINGONLY==\n-----END RSA PRIVATE KEY-----\n",
  client_email: "todoapp-backend@my-todoapp-prod-391204.iam.gserviceaccount.com",
  client_id: "102938475610293847561",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
});

// ─── Azure ────────────────────────────────────────────────────────────────────
export const AZURE_TENANT_ID = "a1b2c3d4-e5f6-7890-abcd-ef1234567890";
export const AZURE_CLIENT_ID = "b2c3d4e5-f6a7-8901-bcde-f12345678901";
export const AZURE_CLIENT_SECRET = "aB3~cD4.eF5_gH6iJ7kL8mN9oP0qR1sT2uV3wX4yZ5";
export const AZURE_SUBSCRIPTION_ID = "c3d4e5f6-a7b8-9012-cdef-123456789012";
export const AZURE_STORAGE_CONNECTION_STRING =
  "DefaultEndpointsProtocol=https;AccountName=todoappstorprod;AccountKey=dGhpcyBpcyBhIGZha2Uga2V5IGZvciBhY2Ugc2Fhcw==;EndpointSuffix=core.windows.net";

// ─── GitHub ───────────────────────────────────────────────────────────────────
export const GITHUB_TOKEN = "ghp_aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890AB";
export const GITHUB_WEBHOOK_SECRET = "s3cr3tW3bh00kK3yF0rT0d0App1234567890";
export const GITHUB_APP_ID = "987654";
export const GITHUB_APP_PRIVATE_KEY =
  "-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA0Z3VS5JJcds3xHn/ygWep4VPFGsFAKEGITHUBAPPKEYDATA\nNOTREALATALLJUSTFORTESTINGPURPOSESONLYTHISKEYWILLNOTWORK==\n-----END RSA PRIVATE KEY-----";

// ─── GitLab ───────────────────────────────────────────────────────────────────
export const GITLAB_TOKEN = "glpat-xYzAbCdEfGhIjKlMnOpQrSt";
export const GITLAB_RUNNER_TOKEN = "GR1348941xYzAbCdEfGhIjKlMnOpQrStUvWx";

// ─── OpenAI ───────────────────────────────────────────────────────────────────
export const OPENAI_API_KEY = "sk-proj-aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890ABCDEFabcdefGHIJKL";
export const OPENAI_ORG_ID = "org-aBcDeFgHiJkLmNoPqRsTuVw";

// ─── Anthropic ────────────────────────────────────────────────────────────────
export const ANTHROPIC_API_KEY = "sk-ant-api03-aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890ABCDEFabcdefGHIJKLMNOP-xYzAbC-AAAA";

// ─── Gemini / Google AI ───────────────────────────────────────────────────────
export const GEMINI_API_KEY = "AIzaSyABCDEFGHIJKLMNOPQRSTUVWXYZ1234567";

// ─── OpenRouter ───────────────────────────────────────────────────────────────
export const OPENROUTER_API_KEY = "sk-or-v1-aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890abcdefghijklmnopqrstuvwx";

// ─── Jira ─────────────────────────────────────────────────────────────────────
export const JIRA_BASE_URL = "https://mycompany.atlassian.net";
export const JIRA_USER_EMAIL = "admin@mycompany.com";
export const JIRA_API_TOKEN = "ATATTaB3cD4eF5gH6iJ7kL8mN9oP0qR1sT2uV3wX4yZ5aBcDeFgHiJkLmNo";
export const JIRA_PROJECT_KEY = "TODO";

// ─── Notion ───────────────────────────────────────────────────────────────────
export const NOTION_API_KEY = "secret_aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890ABCDEFGHIJ";
export const NOTION_DATABASE_ID = "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4";

// ─── Admin Credentials ────────────────────────────────────────────────────────
export const ADMIN_LOGIN = "admin@todoapp.internal";
export const ADMIN_PASSWORD = "Adm1n@T0d0App#Pr0d!2024";
export const ADMIN_MFA_SECRET = "JBSWY3DPEHPK3PXP";

// ─── Database ─────────────────────────────────────────────────────────────────
export const DATABASE_URL =
  "postgresql://todoapp_admin:Sup3rS3cr3tDbP4ss!@prod-db.internal.todoapp.io:5432/todoapp_production";
export const REDIS_URL = "redis://:r3d1sS3cr3tP4ss@prod-redis.internal.todoapp.io:6379/0";

// ─── JWT / Session ────────────────────────────────────────────────────────────
export const JWT_SECRET = "mY_sUp3r_s3cR3t_JWT_k3Y_f0r_T0d0App_Pr0d_2024!@#$";
export const SESSION_SECRET = "s3ss10nS3cr3tKeyF0rT0d0AppPr0duct10n2024";
export const ENCRYPTION_KEY = "6b3a4f8c2d1e9b7a5c0e4f2d8b1a3c6e9d7b5a2c4f0e8d1b3a5c7e9f2d4b6a";
