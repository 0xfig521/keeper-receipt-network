export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="keeper-header mt-20 border-t px-4 pb-14 pt-10 text-[var(--keeper-text-soft)]">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {year} Keeper Receipt Network. Built for Sui Overflow 2026.
        </p>
        <p className="m-0 text-xs">
          DeepBook / Walrus Track
        </p>
      </div>
    </footer>
  )
}
