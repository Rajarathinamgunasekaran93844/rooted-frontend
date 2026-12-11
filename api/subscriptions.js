import { createSubscriptionProxy } from "../server/subscriptionProxy.js";

export const config = {
  api: { bodyParser: { sizeLimit: "16kb" } },
};

export default createSubscriptionProxy("/api/subscriptions", "Subscribe");
