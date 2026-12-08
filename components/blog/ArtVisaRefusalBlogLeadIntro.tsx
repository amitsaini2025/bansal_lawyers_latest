const prose = {
  fontSize: "1.05rem",
  lineHeight: 1.75,
  color: "#334155",
  marginBottom: "1rem",
} as const;

export function ArtVisaRefusalBlogLeadIntro() {
  return (
    <div style={{ marginBottom: "2.5rem" }}>
      <p style={{ ...prose, marginTop: 0 }}>
        If you want to appeal a visa refusal in Australia, you apply to the Administrative Review Tribunal (ART). You
        need to lodge within the time limit in your Department of Home Affairs letter, and the fee has to be paid by
        that same date. If the ART decides the Department got it wrong, it can change the decision or send it back for
        another look. Not every refusal can be reviewed, and some deadlines are tight, so the letter is where you start.
      </p>
      <p style={{ ...prose, fontWeight: 600, color: "#0f172a", marginBottom: "0.5rem" }}>
        Here&apos;s the quick version:
      </p>
      <ol
        style={{
          ...prose,
          marginBottom: 0,
          paddingLeft: "1.35rem",
        }}
      >
        <li>Read your decision letter and find your review rights and deadline.</li>
        <li>Write down every reason the Department gave for refusing.</li>
        <li>Gather evidence that answers each reason.</li>
        <li>Get advice, then lodge your ART review application and pay the fee on time.</li>
        <li>Keep sending the ART evidence as your case moves along.</li>
      </ol>
    </div>
  );
}