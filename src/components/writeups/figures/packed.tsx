const words = ["CAT", "UP", "MAPS"];

export function PackedStrings() {
  return (
    <figure className="story-figure packed" aria-label="Three strings in a packed buffer">
      <div className="packed-data" aria-hidden="true">
        {words.map((word, i) => (
          <div key={word} style={{ flex: word.length }}>
            <small>{words.slice(0, i).join("").length}</small>
            {[...word].map((letter, j) => <span key={j}>{letter}</span>)}
          </div>
        ))}
        <small>{words.join("").length}</small>
      </div>
      <figcaption>
        <code>CAT</code>, <code>UP</code> and <code>MAPS</code> share one buffer. The offsets are 0, 3, 5 and 9.
        The second string starts at 3 and stops just before 5. The final offset marks the end of the buffer.
      </figcaption>
    </figure>
  );
}
