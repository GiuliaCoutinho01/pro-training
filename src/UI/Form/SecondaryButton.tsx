import { twMerge } from "tailwind-merge";

type primaryButtonProps = React.ComponentProps<"button"> & {
  text?: string;
  icon?: React.ElementType;
  iconSize?: number;
};

export default function SecondaryButton({
  icon: Icon,
  text,
  className,
  iconSize = 20,
  ...props
}: primaryButtonProps) {
  return (
    <button
      className={twMerge(
        ` py-2 px-3 rounded-lg  max-lg:text-sm flex items-center  justify-center gap-2  font-medium 
              active:scale-95 transition-all duration-150 cursor-pointer `,
        className
      )}
      {...props}
    >
      {Icon && <Icon size={iconSize} />}
      {text}
    </button>
  );
}
