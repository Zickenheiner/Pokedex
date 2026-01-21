import { cn } from '@/core/utils/cn';

interface SwitchProps {
  isActive: boolean;
  setIsActive: (value: boolean) => void;
}

export default function Switch({ isActive, setIsActive }: SwitchProps) {
  return (
    <div
      className={cn(
        'relative bg-black rounded-full w-full max-w-12 h-6 transition duration-200 cursor-pointer',
        isActive && 'bg-blue',
      )}
      onClick={() => setIsActive(!isActive)}
    >
      <div
        className={cn(
          'absolute top-1/2 -translate-y-1/2 bg-white left-1 h-4 w-4 rounded-full transition duration-200',
          isActive && 'translate-x-6',
        )}
      />
    </div>
  );
}
