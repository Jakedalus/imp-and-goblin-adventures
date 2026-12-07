import { Outlet } from "react-router";

function Campaign({ campaignId }: { campaignId: string }) {
  console.log("Campaign");
  return (
    <div>
      <h2>Campaign {campaignId}</h2>
      <Outlet />
    </div>
  );
}

export default Campaign;
