"use client"

import type React from "react"
import { useState } from "react"
import { IndieButton } from "@/components/indie-button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PixelIcon, type PixelIconName } from "@/components/pixel-icons"
import { PixelWindow } from "@/components/pixel-window"
import { SectionHeading } from "@/components/section-heading"

const INFO: { icon: PixelIconName; label: string; value: string; href?: string }[] = [
  { icon: "mail", label: "Email", value: "usa@oregonstate.edu", href: "mailto:usa@oregonstate.edu" },
  { icon: "phone", label: "Phone", value: "+1 (541) 740-2126", href: "tel:+15417402126" },
  { icon: "flag", label: "Location", value: "Corvallis, Oregon" },
]

const fieldClass = "rounded-none border-2 border-ink bg-window shadow-none text-base md:text-base"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null)
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section className="border-t-2 border-ink bg-secondary/60 px-4 py-20" id="contact">
      <div className="mx-auto max-w-5xl">
        <SectionHeading icon="mail">Get in touch</SectionHeading>

        <div className="grid items-start gap-8 md:grid-cols-[1.3fr_1fr]">
          <PixelWindow title="new_message.txt" active className="h-auto">
            <form onSubmit={handleSubmit} className="space-y-5">
              {(
                [
                  ["name", "Your name", "text", "name"],
                  ["email", "Your email", "email", "email"],
                  ["subject", "Subject", "text", "off"],
                ] as const
              ).map(([name, label, type, auto]) => (
                <div key={name} className="space-y-1.5">
                  <label htmlFor={name} className="block text-sm font-medium">
                    {label}
                  </label>
                  <Input
                    id={name}
                    name={name}
                    type={type}
                    autoComplete={auto}
                    className={`h-11 ${fieldClass}`}
                    value={formData[name]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  className={`min-h-32 ${fieldClass}`}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div role="status" aria-live="polite">
                {submitStatus === "success" && (
                  <p className="border-2 border-ink bg-teal p-3 text-sm font-medium text-white">
                    Message sent. Thanks for reaching out!
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="border-2 border-ink bg-destructive p-3 text-sm font-medium text-white">
                    The message didn&apos;t send. Check your connection and try again, or email me directly.
                  </p>
                )}
              </div>

              <IndieButton type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send message"}
              </IndieButton>
            </form>
          </PixelWindow>

          <PixelWindow title="contact.txt" className="h-auto">
            <ul className="space-y-5">
              {INFO.map(({ icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center border-2 border-ink bg-signal">
                    <PixelIcon name={icon} className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="break-words font-medium underline underline-offset-4 hover:text-rust">
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </PixelWindow>
        </div>
      </div>
    </section>
  )
}
