import type { Route } from "../app/routes/+types/campaign";
import Campaign from "~/components/campaign";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Campaign" },
    { name: "description", content: "A campaign" },
  ];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  try {
    // const res = await fetch(`./app/pics/campaigns/${params.campaignId}`);

    let res = await import(`./app/pics/campaigns/${params.campaignId}`);
    console.log("res", res);
    if (!res.ok) {
      throw new Error(`Could not fetch the file. Status: ${res.status}`);
    }
    const campagin = await res.json();
    console.log("campagin", campagin);
    return campagin;
  } catch (error) {
    console.log("error", error);
  }
}

// const loadCampaign = async (campaignId: string) => {
//   console.log("loadCampaign", campaignId);
//   try {
//     const res = await fetch(`/app/pics/campaigns/${campaignId}`);
//     console.log("res:", res);
//     if (!res.ok) {
//       throw new Error(`Could not fetch the file. Status: ${res.status}`);
//     }
//     const data = res.json;
//     console.log("data:", data);
//     return data;
//   } catch (error) {
//     console.log("error:", error);
//   }
// };

// export function HydrateFallback() {
//   return <div>Loading...</div>;
// }

export default function Component({
  params,
  loaderData,
}: Route.ComponentProps) {
  console.log("loaderData", loaderData);
  // const data = await loadCampaign(params.campaignId);
  // console.log("campagin data:", data);
  return <Campaign campaignId={params.campaignId} />;
}
