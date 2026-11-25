import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-cta" href="/contact">
        Neem
        <br />
        contact op
      </Link>
    </footer>
  );
}
