import { PixelIcon, type PixelIconName } from "@/components/pixel-icons"

/** Section title in the pixel font with a small icon tile. The heavy 3D shadow is reserved for the hero. */
export function SectionHeading({ icon, children, id }: { icon: PixelIconName; children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-10 flex items-center gap-3 text-3xl font-bold md:text-5xl">
      <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-signal shadow-[3px_3px_0_0_var(--ink)] md:size-12">
        <PixelIcon name={icon} className="size-6 md:size-7" />
      </span>
      {children}
    </h2>
  )
}
