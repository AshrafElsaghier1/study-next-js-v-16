import Link from "next/link";

const links = [
  {
    href: "https://github.com/AshrafElsaghier1",
    label: "GitHub",
    external: true,
  },
  {
    href: "https://linkedin.com/in/ashrafelsaghier17",
    label: "LinkedIn",
    external: true,
  },
  {
    href: "mailto:ashrafelsaghier17@gmail.com",
    label: "Email",
    external: false,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-gray-600 dark:text-gray-400 sm:flex-row">
        <p>&copy; {year} Ashraf Elsaghier. All rights reserved.</p>

        <ul className="flex items-center gap-4">
          <li>
            <Link
              href="/about"
              className="hover:text-gray-900 dark:hover:text-gray-100"
            >
              About
            </Link>
          </li>
          {links.map((link) => (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-900 dark:hover:text-gray-100"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  href={link.href}
                  className="hover:text-gray-900 dark:hover:text-gray-100"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
