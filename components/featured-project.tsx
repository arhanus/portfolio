import { IndieButton } from "@/components/indie-button"
import { PixelIcon, type PixelIconName } from "@/components/pixel-icons"
import { PixelWindow } from "@/components/pixel-window"

const HARDWARE = [
  "ESP32-S3 microcontroller",
  "MAX30102 heart-rate (PPG) sensor",
  "MPU6500/6050 motion sensor (IMU)",
  "DS18B20 temperature sensor",
  "Vibration motor and driver",
]
const STACK = [
  "Arduino C++",
  "Expo / React Native",
  "TypeScript",
  "Fastify",
  "Zod",
  "Supabase (Postgres)",
  "WebSockets",
  "Expo Notifications",
]

function Node({
  icon,
  title,
  sub,
  hardware = false,
}: {
  icon: PixelIconName
  title: string
  sub: string
  hardware?: boolean
}) {
  return (
    <div
      className={`flex flex-1 items-center gap-3 border-2 border-ink p-3 shadow-[3px_3px_0_0_var(--ink)] ${
        hardware ? "bg-teal text-white" : "bg-window"
      }`}
    >
      <PixelIcon name={icon} className="size-8" />
      <div className="min-w-0">
        <p className="font-pixel text-base font-semibold leading-tight">{title}</p>
        <p className={`text-sm leading-snug ${hardware ? "text-white/90" : "text-muted-foreground"}`}>{sub}</p>
      </div>
    </div>
  )
}

function Link({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground" aria-hidden="true">
      <PixelIcon name="arrow" className="size-5 rotate-90 text-ink" />
      {label}
    </div>
  )
}

/** Pixel flow diagram: hardware at the top, software below. */
function Diagram() {
  return (
    <figure className="m-0 w-full">
      <div className="border-2 border-ink bg-secondary/60 p-4">
        <p className="mb-2 font-pixel text-sm font-semibold text-teal">Hardware</p>
        <Node icon="chip" title="Wristband" sub="ESP32-S3 + sensors, no screen" hardware />
        <Link label="Wi-Fi, one snapshot per second" />
        <p className="mb-2 font-pixel text-sm font-semibold text-rust">Software</p>
        <Node icon="server" title="Fastify API" sub="Checks alarm rules" />
        <Link label="stores and pushes live" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Node icon="database" title="Supabase" sub="Postgres storage" />
          <Node icon="phone" title="Nurse app" sub="Live alerts (Expo)" />
        </div>
      </div>
      <figcaption className="sr-only">
        Data flow: the ESP32-S3 wristband sends sensor snapshots over Wi-Fi to a Fastify API. The API stores readings
        in Supabase and pushes live readings and alerts to the nurse mobile app.
      </figcaption>
    </figure>
  )
}

export function FeaturedProject() {
  return (
    <PixelWindow title="guardiancare.exe" active as="article" className="mb-8 h-auto" bodyClassName="p-0 md:p-0">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 p-6 md:p-8">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 border-2 border-ink bg-teal px-2 py-0.5 font-pixel text-sm text-white">
              <PixelIcon name="chip" className="size-4" />
              Hardware + software
            </p>
            <h3 className="text-3xl font-bold md:text-4xl">GuardianCare</h3>
            <p className="mt-1 text-lg font-medium">
              A screenless smart wristband that streams vitals to a nurse&apos;s phone and raises alerts in real time.
            </p>
          </div>

          <p className="max-w-[65ch] text-muted-foreground">
            The wristband reads heart rate, skin temperature and motion, and posts a snapshot every second. A Fastify
            backend stores it in Supabase and pushes it to an Expo nurse app over WebSocket. It raises alerts for SOS,
            sudden motion (possible falls), heart rate and temperature, and can buzz the wristband&apos;s vibration
            motor. Built at DubHacks 2026 as a prototype with synthetic data. Not a medical device.
          </p>

          <div>
            <h4 className="mb-2 font-pixel text-lg font-semibold">Hardware</h4>
            <ul className="grid gap-1 sm:grid-cols-2">
              {HARDWARE.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 size-2 shrink-0 bg-teal" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-pixel text-lg font-semibold">Stack</h4>
            <ul className="flex flex-wrap gap-2">
              {STACK.map((t) => (
                <li key={t} className="border-2 border-ink bg-secondary px-2 py-0.5 text-xs font-medium">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            My part: the mobile app and the ESP32 firmware. Teammate Aman built the backend.
          </p>

          <div className="flex flex-wrap gap-3">
            <IndieButton
              href="https://www.youtube.com/watch?v=WZXLmOz8lrQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PixelIcon name="arrow" className="size-5" />
              View demo
            </IndieButton>
            <IndieButton
              href="https://github.com/arhanus/GuardianCare-DubHacks"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <PixelIcon name="github" className="size-5" />
              View on GitHub
            </IndieButton>
          </div>
        </div>

        <div className="flex items-center border-t-2 border-ink bg-paper p-6 md:p-8 lg:border-l-2 lg:border-t-0">
          <Diagram />
        </div>
      </div>
    </PixelWindow>
  )
}
