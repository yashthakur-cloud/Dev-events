import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header>
      <nav aria-label="Main navigation">
        <Link href="/" className="logo" aria-label="DevEvents home">
          <Image
            src="/icons/logo.png"
            alt=""
            width={40}
            height={40}
            priority
          />
          <span>DevEvents</span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link href="/" className="nav-link" aria-current="page">
              Home
            </Link>
          </li>
          <li>
            <Link href="/#events" className="nav-link">
              Events
            </Link>
          </li>
          <li>
            <Link href="/events/create" className="nav-cta">
              Create event
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
