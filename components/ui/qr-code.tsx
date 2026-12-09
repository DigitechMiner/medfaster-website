import QRCode from "qrcode";

// Scannable QR code drawn as an SVG from a link, so it always matches the link set in the
// admin panel. Rendered synchronously, so it works in server and client components.
export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" });
  const size = modules.size;
  const margin = 2;
  let path = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (modules.get(x, y)) path += `M${x + margin} ${y + margin}h1v1h-1z`;
    }
  }
  const box = size + margin * 2;
  return (
    <svg viewBox={`0 0 ${box} ${box}`} role="img" aria-label={label} className={className} shapeRendering="crispEdges">
      <rect width={box} height={box} fill="#FFFFFF" />
      <path d={path} fill="#000000" />
    </svg>
  );
}
