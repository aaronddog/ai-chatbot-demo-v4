import { registerOTel } from "@vercel/otel";

// declaration for Vercel Edge Runtime global
declare const EdgeRuntime: string | undefined;

export function register() {
  if (typeof window === "undefined" && typeof EdgeRuntime === "undefined") {
    require('dd-trace').init({
      llmobs: {
        mlApp: process.env.DD_LLMOBS_ML_APP,
        agentlessEnabled: true,
      },
      site: process.env.DD_SITE,
      env: process.env.DD_LLMOBS_ENV || "dev",
    });
  }
  
  registerOTel({ serviceName: "ai-chatbot" });
}
