export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-6 py-4 text-sm text-gray-500">
      <div className="mx-auto max-w-5xl">© {new Date().getFullYear()} Blog</div>
    </footer>
  );
}
