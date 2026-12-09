import { ArrowUpRight } from "lucide-react";
import Image from "@/components/ui/image";
import { cn } from "@/lib/utils";
import { QrCode } from "@/components/ui/qr-code";

type IosApps = {
  appStoreUrl?: string | null;
  iosComingSoonLabel?: string | null;
  candidateWebUrl?: string | null;
  candidateWebLabel?: string | null;
};

// App Store badge. With an App Store link in Site Settings it shows a QR code for that link above
// the badge, laid out like the Google Play QR image next to it (pass `qr={false}` for the badge
// alone). Without a link it shows greyed out with the "coming soon" note, plus a link to the
// candidate web app so iPhone users can sign up in the meantime.
export function IosAppBadge({ apps, className, imageClassName, qr = true }: { apps: IosApps; className?: string; imageClassName?: string; qr?: boolean }) {
  const image = "object-contain w-full h-auto";

  if (apps.appStoreUrl) {
    return (
      <a
        href={apps.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(qr && "flex flex-col items-center gap-[4%]", className)}
        aria-label="Download KeRaeva on the App Store"
      >
        {qr ? <QrCode value={apps.appStoreUrl} label="QR code to download KeRaeva on the App Store" className="w-[86%] h-auto" /> : null}
        <Image src="/images/ui/badge-app-store.png" alt="Download on the App Store" width={169} height={55} className={cn(image, imageClassName)} />
      </a>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-1 text-center", className)}>
      <Image src="/images/ui/badge-app-store.png" alt="App Store (coming soon)" width={169} height={55} className={cn(image, "opacity-40", imageClassName)} />
      {apps.iosComingSoonLabel ? <span className="text-xs text-[#717680]">{apps.iosComingSoonLabel}</span> : null}
      {apps.candidateWebUrl ? (
        <a
          href={apps.candidateWebUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-[#F3651B] hover:underline underline-offset-2"
        >
          {apps.candidateWebLabel || "Use it on the web"}
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
