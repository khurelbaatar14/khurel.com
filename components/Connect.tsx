"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle } from "lucide-react";
import { isTopic, topics, type Topic } from "@/lib/topics";

type FormData = {
  topic: Topic;
  name: string;
  email: string;
  message: string;
};

export default function Connect() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>({ defaultValues: { topic: "other" } });

  // /contact?topic=lessons opens the form with that topic chosen.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (isTopic(topic)) setValue("topic", topic);
  }, [setValue]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setSubmitted(true);
        reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {submitted ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <CheckCircle className="w-14 h-14 text-emerald-500" />
          <p className="text-xl font-semibold">Message received!</p>
          <p className="text-muted-foreground">I&apos;ll get back to you soon.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-sm text-primary hover:underline mt-2"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid w-full gap-4 sm:grid-cols-2"
        >
          <fieldset className="sm:col-span-2">
            <legend className="mb-1.5 text-sm font-medium">About</legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(topics).map(([value, label]) => (
                <label
                  key={value}
                  className="inline-flex h-10 cursor-pointer items-center rounded-full border border-input px-4 text-sm has-checked:border-neutral-900 has-checked:bg-neutral-900 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                >
                  <input type="radio" value={value} {...register("topic")} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="name"
              placeholder="Your name"
              {...register("name", { required: "Name is required" })}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <Textarea
              id="message"
              placeholder="What's on your mind?"
              rows={3}
              {...register("message", { required: "Message is required" })}
              className={errors.message ? "border-destructive" : ""}
            />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message.message}</p>
            )}
          </div>

          <Button type="submit" disabled={submitting} className="h-11 gap-2 rounded-full sm:justify-self-start sm:px-6">
            <Send className="w-4 h-4" />
            {submitting ? "Sending…" : "Send"}
          </Button>

          {error && (
            <p className="text-sm text-destructive sm:col-span-2">
              Something went wrong. Please try again or email me directly at{" "}
              <a href="mailto:khurel@oneplace.hr" className="underline">
                khurel@oneplace.hr
              </a>
            </p>
          )}
        </form>
      )}
    </div>
  );
}
