import { getInitials } from "../../utils/text";

type AvatarSize = "sm" | "md" | "lg";

interface AvatarProps {
  name: string; // the person's name; initials and color come from it
  size?: AvatarSize; // OPTIONAL: defaults to "md"
}

// DAY 4 RECAP: whole Tailwind class strings in lookup tables (never built dynamically).
const sizes: Record<AvatarSize, string> = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-16 text-xl" };
const colors = ["bg-indigo-600", "bg-emerald-600", "bg-sky-600", "bg-amber-600", "bg-rose-600", "bg-violet-600"];

// The same name always gets the same color: add up its letter codes and pick from the list.
function colorFor(name: string): string {
  let sum = 0;
  for (const letter of name) sum += letter.charCodeAt(0);
  return colors[sum % colors.length];
}

function Avatar({ name, size = "md" }: AvatarProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${sizes[size]} ${colorFor(name)}`}
      aria-hidden="true" // the name is always written next to it
    >
      {getInitials(name)}
    </span>
  );
}

export default Avatar;