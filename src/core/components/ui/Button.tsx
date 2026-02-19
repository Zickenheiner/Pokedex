import { cn } from '@/core/utils/cn';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'cursor-pointer bg-orange text-white px-4 py-1 rounded-lg transition duration-300 font-semibold',
  {
    variants: {
      variant: {
        default: 'bg-blue',
        orange: 'bg-orange',
        disabled: 'bg-gray-400 cursor-not-allowed',
      },
      animation: {
        true: 'hover:scale-105 active:scale-95',
      },
    },
    defaultVariants: {
      animation: false,
      variant: 'default',
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {}

export default function Button({
  className,
  variant,
  animation,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, animation }), className)}
      {...props}
    ></button>
  );
}
