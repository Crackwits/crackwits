/** Full wordmark for the admin login screen and nav. Charcoal on light, white on dark (swapped in custom.scss). */
export default function Logo() {
  return (
    <span className="cw-logo">
      <img className="cw-logo__light" src="/footer-attached-logo.png" alt="Crackwits" width={240} height={27} />
      <img className="cw-logo__dark" src="/crackwits-logo.png" alt="Crackwits" width={240} height={46} />
    </span>
  );
}
