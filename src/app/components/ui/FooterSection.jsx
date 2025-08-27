export const FooterSection = ({ title, links }) => {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-6">{title}</h4>
      <ul className="space-y-3 text-gray-400">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="hover:text-emerald-400 transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
