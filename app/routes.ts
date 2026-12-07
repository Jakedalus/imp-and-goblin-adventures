import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

export default flatRoutes() satisfies RouteConfig;

// export default [
//   index("routes/headquarters.tsx"),
//   // route("campaign/into-the-dungeon", "routes/campaign.tsx"),
//   route("campaign/:campaignId", "routes/campaign.tsx"),
//   route("campaign?/:campaignId?/quest/:questId", "routes/quest.tsx"),
//   route(
//     "campaign?/:campaignId?/quest?/:questId?/adventure/:adventureId",
//     "routes/adventure.tsx",
//   ),
// ] satisfies RouteConfig;
