import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt="Adnora Productions Logo"
      width={160}
      height={160}
      className={cn('object-cover ', className)}
      priority
    />
  );
}
