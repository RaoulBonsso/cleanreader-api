import { SSTConfig } from "sst";
import { Api } from "sst/constructs";

export default {
  config(_input) {
    return {
      name: "cleanreader-api",
      region: "eu-west-1", // Paris region for low latency
    };
  },
  stacks(app) {
    app.stack(function Stack({ stack }) {
      // Main API
      const api = new Api(stack, "api", {
        routes: {
          "POST /api/clean": "packages/functions/src/clean.handler",
          "POST /api/auth/signup": "packages/functions/src/auth.signup",
          "POST /api/auth/login": "packages/functions/src/auth.login",
          "GET /api/usage": "packages/functions/src/usage.handler",
        },
        cors: {
          allowOrigins: ["*"],
          allowMethods: ["GET", "POST"],
          allowHeaders: ["Authorization", "Content-Type"],
        },
      });

      stack.addOutputs({
        ApiEndpoint: api.url,
      });

      return {
        api,
      };
    });
  },
} satisfies SSTConfig;
