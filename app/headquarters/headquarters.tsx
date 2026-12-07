import { NavLink } from "react-router";
import { Outlet } from "react-router";

const Nav = () => (
  <nav>
    <NavLink to="/" end>
      Home
    </NavLink>
    {/* <NavLink to="/campaign/1">Campaign 1</NavLink>
    <NavLink to="/campaign/1/quest/1">Campaign 1 Quest 1</NavLink>
    <NavLink to="/quest/2">Quest 2</NavLink>
    <NavLink to="/adventure/1">Adventure 1</NavLink>
    <NavLink to="/quest/2/adventure/2">Adventure 2</NavLink>
    <NavLink to="/campaign/1/quest/1/adventure/3">Adventure 3</NavLink> */}
    <NavLink to="/campaigns/into-the-dungeon/">
      Campaign: Into the Dungeon
    </NavLink>
    <NavLink to="/campaigns/into-the-dungeon/quests/the-dungeon/">
      Quest: The Dungeon
    </NavLink>
  </nav>
);

export function Headquarters() {
  console.log("process.env", process.env);
  return (
    <div>
      <h1>Headquarters</h1>
      <p>{process.env.EXAMPLE_PW}</p>
      <Nav />
      <Outlet />
    </div>
  );
}
