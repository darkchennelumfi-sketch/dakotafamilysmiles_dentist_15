import { HydrationMarker } from "@/components/hydration-marker";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HydrationMarker />
      <div className="page-enter">{children}</div>
    </>
  );
}
