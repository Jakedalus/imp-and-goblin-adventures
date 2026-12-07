import type { ReactNode } from "react";
import { Outlet } from "react-router";

function Quest({
  children,
  questId,
}: {
  children: ReactNode;
  questId: string;
}) {
  console.log("Quest");
  return (
    <div>
      <h2>Quest {questId}</h2>
      {children}
      <Outlet />
    </div>
  );
}

export default Quest;
