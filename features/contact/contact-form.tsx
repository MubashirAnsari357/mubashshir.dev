"use client"

import { useActionState, useEffect, useState, useTransition } from "react"
import { useWatch } from "react-hook-form"
// standardSchemaResolver (zod 4 implements Standard Schema) instead of
// zodResolver: the zod-specific resolver's types break under pnpm when
// another dependency hoists a second zod copy.
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema"
import { CheckCircle2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { sendContactMessage, type ContactActionState } from "./actions"
import { contactSchema, MESSAGE_MAX_LENGTH, type ContactInput } from "./schema"

const INITIAL_STATE: ContactActionState = { status: "idle" }

export function ContactForm({ email }: { email: string }) {
  const [state, formAction] = useActionState(sendContactMessage, INITIAL_STATE)
  const [pending, startTransition] = useTransition()
  // Success panel shows until the user dismisses that specific submission.
  const [dismissedAt, setDismissedAt] = useState<number>()
  // Set on first interaction with the form (focus). Submissions with no
  // interaction or under 3s of it are silently dropped as bots.
  const [startedAt, setStartedAt] = useState(0)

  const form = useForm<ContactInput>({
    resolver: standardSchemaResolver(contactSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  useEffect(() => {
    if (state.status === "error" && state.message) {
      toast.error(state.message, {
        action: {
          label: "Copy email",
          onClick: () => navigator.clipboard.writeText(email),
        },
      })
    }
  }, [state.timestamp, state.status, state.message, email])

  const message = useWatch({ control: form.control, name: "message" })
  const messageLength = message?.length ?? 0
  const errors = form.formState.errors

  if (state.status === "success" && state.timestamp !== dismissedAt) {
    return (
      <div
        role="status"
        className="flex h-full min-h-80 flex-col items-center justify-center rounded-2xl p-8 text-center card-shine"
      >
        <CheckCircle2 className="size-10 text-emerald-500" />
        <h3 className="mt-4 text-lg font-semibold tracking-tight">
          Message sent
        </h3>
        <p className="mt-2 max-w-xs text-sm text-pretty text-muted-foreground">
          Thanks for reaching out — I usually reply within 48 hours.
        </p>
        <Button
          variant="ghost"
          className="mt-6"
          onClick={() => {
            form.reset()
            setStartedAt(0)
            setDismissedAt(state.timestamp)
          }}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onFocusCapture={() => {
        if (startedAt === 0) setStartedAt(Date.now())
      }}
      onSubmit={form.handleSubmit((values) => {
        const formData = new FormData()
        Object.entries(values).forEach(([key, value]) =>
          formData.set(key, value)
        )
        formData.set("startedAt", String(startedAt))
        startTransition(() => formAction(formData))
      })}
      className="rounded-2xl p-6 card-shine md:p-8"
    >
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name || undefined}>
            <FieldLabel htmlFor="contact-name">Name</FieldLabel>
            <Input
              id="contact-name"
              autoComplete="name"
              placeholder="Ada Lovelace"
              aria-invalid={!!errors.name}
              disabled={pending}
              {...form.register("name")}
            />
            <FieldError errors={[errors.name]} />
          </Field>
          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="ada@example.com"
              aria-invalid={!!errors.email}
              disabled={pending}
              {...form.register("email")}
            />
            <FieldError errors={[errors.email]} />
          </Field>
        </div>

        <Field data-invalid={!!errors.subject || undefined}>
          <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
          <Input
            id="contact-subject"
            placeholder="A project, a role, or just hello"
            aria-invalid={!!errors.subject}
            disabled={pending}
            {...form.register("subject")}
          />
          <FieldError errors={[errors.subject]} />
        </Field>

        <Field data-invalid={!!errors.message || undefined}>
          <div className="flex items-baseline justify-between">
            <FieldLabel htmlFor="contact-message">Message</FieldLabel>
            {messageLength > MESSAGE_MAX_LENGTH * 0.8 && (
              <span
                className={
                  messageLength > MESSAGE_MAX_LENGTH
                    ? "font-mono text-xs text-destructive"
                    : "font-mono text-xs text-muted-foreground"
                }
              >
                {messageLength}/{MESSAGE_MAX_LENGTH}
              </span>
            )}
          </div>
          <Textarea
            id="contact-message"
            rows={6}
            placeholder="What are we building?"
            aria-invalid={!!errors.message}
            disabled={pending}
            {...form.register("message")}
          />
          <FieldError errors={[errors.message]} />
        </Field>

        {/* Honeypot — hidden from humans, tempting for bots. */}
        <div aria-hidden className="sr-only">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="h-10 w-full sm:w-auto sm:px-6"
        >
          {pending ? (
            <>
              <Spinner data-icon="inline-start" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </FieldGroup>
    </form>
  )
}
