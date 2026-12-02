import Image from "next/image";
import { withBasePath } from "@/lib/deployment";

export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-logo-frame">
      <Image
        className="brand-logo"
        src={withBasePath("/assets/blackhole-logo.png")}
        alt="BLACKHOLE STUDIO"
        width={320}
        height={320}
        priority={priority}
      />
    </span>
  );
}
