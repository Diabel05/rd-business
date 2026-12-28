type IconButtonProps = {
  label: string;
  children: React.ReactNode;
};

export function IconButton({ label, children }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} style={{
      width: "42px",
      height: "42px",
      display: "grid",
      placeItems: "center",
      borderRadius: "50%",
      border: "1px solid #e8e4dc",
      background: "#fff",
    }}>
      {children}
    </button>
  );
}
