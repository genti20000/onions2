import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  imageClassName,
}: {
  className?: string;
  imageClassName?: string;
}) {
  return (
    <Link href="/" aria-label="No Onions home" className={cn("block transition-opacity hover:opacity-60", className)}>
      <Image
        src="/brand/no-onions-mark-solid.jpg"
        alt="No Onions"
        width={1254}
        height={1254}
        priority
        className={cn("h-10 w-auto mix-blend-multiply", imageClassName)}
      />
    </Link>
  );
}
