import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
  linkToHome?: boolean;
  priority?: boolean;
};

const sizes = {
  header: { width: 480, height: 144, className: "h-28 w-auto sm:h-36" },
  footer: { width: 400, height: 120, className: "h-28 w-auto sm:h-32" },
} as const;

export function Logo({
  variant = "header",
  className,
  linkToHome = true,
  priority = false,
}: LogoProps) {
  const { width, height, className: sizeClass } = sizes[variant];

  const wrapperClass = cn(
    "relative z-10 inline-flex shrink-0 items-center justify-center",
    variant === "footer" && "mb-4",
    className,
  );

  const imageSrc = variant === "footer" ? "/logo-light.png" : "/logo.png";

  const image = (
    <Image
      src={imageSrc}
      alt={siteConfig.name}
      width={width}
      height={height}
      className={sizeClass}
      priority={priority}
    />
  );

  if (linkToHome) {
    return (
      <Link href="#inicio" className={wrapperClass}>
        {image}
      </Link>
    );
  }

  return <div className={wrapperClass}>{image}</div>;
}
