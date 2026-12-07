import Quest from "~/components/quest";
import Quest_TheDungeon from "../campaigns.into-the-dungeon.the-dungeon/route";
import Quest_OutsideTheDungeon from "../campaigns.into-the-dungeon.outside-the-dungeon/route";
import { Link, Outlet } from "react-router";

function Campaign_IntoTheDungeon() {
  return (
    <div>
      <h2>Into the Dungeon</h2>
      <Link to="./outside-the-dungeon">Outside</Link>
      <Link to="./the-dungeon">Inside</Link>
      {/* <Quest_OutsideTheDungeon />
      <Quest_TheDungeon /> */}
      <Outlet />
    </div>
  );
}

export default Campaign_IntoTheDungeon;
