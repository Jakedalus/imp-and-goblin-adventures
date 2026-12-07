import type { Route } from "../app/routes/+types/adventure";
import Adventure from "~/components/adventure";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "An adventure" },
    { name: "description", content: "A one-off adventure!" },
  ];
}

export default function Component({ params }: Route.ComponentProps) {
  console.log(params.adventureId);
  return (
    <Adventure
      adventureId={params.adventureId}
      adventureTitle={""}
      adventureSrc={""}
      adventureCaption={""}
    />
  );
}
