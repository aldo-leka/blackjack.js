import { createPolarCore } from "@polar-sh/sdk/2026-10";
import config from "./config/config";

export const polarClient = createPolarCore({
    accessToken: config.polarAccessToken,
    environment: "production", // sandbox
});