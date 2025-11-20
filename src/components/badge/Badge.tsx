type BadgeProps = {
  children: string;
  variant?: "square" | "pill";
  color?:
    | "gray"
    | "red"
    | "yellow"
    | "green"
    | "blue"
    | "indigo"
    | "purple"
    | "pink";
};

export default function Badge({
  children,
  variant = "square",
  color = "gray",
}: BadgeProps) {
  const shape = variant === "pill" ? "rounded-full" : "rounded-sm";
  const colorMap = {
    gray: "text-gray-800 bg-gray-100",
    red: "text-red-800 bg-red-100",
    yellow: "text-yellow-800 bg-yellow-100",
    green: "text-green-800 bg-green-100",
    blue: "text-blue-800 bg-blue-100",
    indigo: "text-indigo-800 bg-indigo-100",
    purple: "text-purple-800 bg-purple-100",
    pink: "text-pink-800 bg-pink-100",
  };
  const colorClasses =
    colorMap[color as keyof typeof colorMap] || colorMap.gray;

  return (
    <>
      <span
        className={`${colorClasses} px-3 py-1 font-medium font-['Inter'] hover:opacity-90 hover:cursor-pointer transition-all ${shape}`}
      >
        {children}
      </span>
    </>
  );
}
