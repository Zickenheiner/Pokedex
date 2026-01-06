import { cn } from '@/core/utils/cn';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'cursor-pointer bg-orange text-white px-4 py-1 rounded-lg transition duration-300 font-bangers text-lg',
  {
    variants: {
      animation: {
        true: 'hover:scale-105 active:scale-95',
      },
    },
    defaultVariants: {
      animation: false,
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {}

export default function Button({
  className,
  animation,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ animation }), className)}
      {...props}
    ></button>
  );
}
