type DividerProps = {
  color?: string;
};

export default function Divider({ color = "bg-stone-pale" }: DividerProps) {
  return (
    <div
      className={`h-20 ${color}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 60%, 0 100%)" }}
    />
  );
}
