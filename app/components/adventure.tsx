function Adventure({
  adventureId,
  adventureTitle,
  adventureSrc,
  adventureCaption,
}: {
  adventureId: string;
  adventureTitle: string;
  adventureSrc: string;
  adventureCaption: string;
}) {
  console.log("Adventure");
  return (
    <div>
      <h3>Adventure {adventureId}</h3>
      <h4>{adventureTitle}</h4>
      <img src={adventureSrc} alt={adventureCaption} />
    </div>
  );
}

export default Adventure;
