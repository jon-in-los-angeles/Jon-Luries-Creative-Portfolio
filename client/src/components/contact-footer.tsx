export default function ContactFooter({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const link = dark ? "hover:text-white" : "hover:text-gray-900";
  return (
    <footer
      className={`mt-16 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6 text-sm ${
        dark ? "border-white/10 text-gray-400" : "border-gray-200 text-gray-500"
      }`}
    >
      <a href="mailto:jlurie.12@gmail.com" className={link}>
        jlurie.12@gmail.com
      </a>
      <a href="https://linkedin.com/in/jlurie" target="_blank" rel="noopener noreferrer" className={link}>
        linkedin.com/in/jlurie
      </a>
      <span>Los Angeles, CA</span>
    </footer>
  );
}
