/** The "A" emblem used in the collapsed nav and browser chrome. */
export default function Icon() {
  return (
    <span className="cw-icon">
      <img className="cw-icon__light" src="/icon-light.png" alt="Crackwits" width={28} height={28} />
      <img className="cw-icon__dark" src="/icon-dark.png" alt="Crackwits" width={28} height={28} />
    </span>
  );
}
