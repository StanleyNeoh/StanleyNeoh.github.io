import Image from "next/image";
import { publicPath } from "@/lib/public-path";

export function OrganizationLogo({ file }: { file: string }) {
  return (
    <Image
      className="organization-logo"
      src={publicPath(`/organizations/${file}`)}
      width={48}
      height={48}
      alt=""
      unoptimized
    />
  );
}
