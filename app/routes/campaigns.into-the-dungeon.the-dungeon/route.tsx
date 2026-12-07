import Quest from "~/components/quest";
import "~/routes/campaigns.into-the-dungeon/styles.css";

import entrance from "./images/entrance.jpg";
import hallway from "./images/hallway.gif";
import light from "./images/light.gif";
import pov from "./images/pov.png";

function Quest_TheDungeon() {
  return (
    <Quest questId="the-dungeon">
      <img
        className="shadowdragon adventure"
        src={entrance}
        width="300"
        alt="The entrance"
      />
      <img
        className="shadowdragon adventure"
        src={hallway}
        width="300"
        alt="Hallway after entering"
      />
      <img
        className="shadowdragon adventure large"
        src={pov}
        width="300"
        alt="Our pov"
      />
      <img
        className="shadowdragon adventure"
        src={light}
        width="300"
        alt="Weird light"
      />
    </Quest>
  );
}

export default Quest_TheDungeon;
