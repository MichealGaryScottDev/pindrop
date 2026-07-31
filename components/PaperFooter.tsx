export function PaperFooter() {
  return (
    <footer className="pt-16 pb-10 text-center border-t border-border mt-20">
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-muted-foreground">
          PinDrop — Curate trips, one pin at a time.
        </p>
        <p className="text-xs text-muted-foreground/70">
          &copy; {new Date().getFullYear()} PinDrop. All journeys start with a pin.
        </p>
      </div>
    </footer>
  );
}