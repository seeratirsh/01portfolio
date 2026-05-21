export default function Navbar() {
  const links = ['Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo">
        &gt;_ <span>seerat.irsh</span>
      </a>
      <ul className="nav-links">
        {links.map(link => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
