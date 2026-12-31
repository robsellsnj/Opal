"use client";

import { FormEvent, useMemo, useState } from "react";
import { OWNER_EMAIL, VRBO_URL } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
};

const empty: Fields = {
  name: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  message: "",
};

function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 10);
}

function buildMailto(fields: Fields) {
  const subject = `Opal Villa inquiry: ${fields.checkIn} to ${fields.checkOut}`;
  const body = [
    "Hello,",
    "",
    "I would like to check availability at Opal Villa.",
    "",
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Check-in: ${fields.checkIn}`,
    `Check-out: ${fields.checkOut}`,
    `Guests: ${fields.guests}`,
    "",
    "Message:",
    fields.message.trim() || "(none)",
  ].join("\n");
  return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function InquiryForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const minDate = useMemo(() => todayIso(), []);
  const mailto = ready ? buildMailto(fields) : "";

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fields.name.trim() || !fields.email.trim() || !fields.phone.trim()) {
      setError("Please add your name, email, and phone.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!fields.checkIn || !fields.checkOut) {
      setError("Please choose a check-in and check-out date.");
      return;
    }
    if (fields.checkOut <= fields.checkIn) {
      setError("Check-out needs to be after check-in.");
      return;
    }
    setError("");
    setReady(true);
    window.location.href = buildMailto({
      ...fields,
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
    });
  }

  if (ready) {
    return (
      <div className="form-card form-success">
        <h3>Your inquiry is ready to send</h3>
        <p>
          Your email app should open with the details filled in. Send that message to finish the inquiry. Nothing is
          booked and no payment is taken on this site.
        </p>
        <p>
          If the email app did not open, write to{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a> or use Open email again.
        </p>
        <div className="form-actions">
          <a className="btn btn-primary" href={mailto}>
            Open email again
          </a>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => {
              setReady(false);
            }}
          >
            Edit inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          required
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          required
        />
      </label>
      <label>
        Phone
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={(event) => update("phone", event.target.value)}
          required
        />
      </label>
      <div className="form-row">
        <label>
          Check-in
          <input
            name="checkIn"
            type="date"
            min={minDate}
            value={fields.checkIn}
            onChange={(event) => update("checkIn", event.target.value)}
            required
          />
        </label>
        <label>
          Check-out
          <input
            name="checkOut"
            type="date"
            min={fields.checkIn || minDate}
            value={fields.checkOut}
            onChange={(event) => update("checkOut", event.target.value)}
            required
          />
        </label>
      </div>
      <label>
        Guests
        <select name="guests" value={fields.guests} onChange={(event) => update("guests", event.target.value)}>
          {["1", "2", "3", "4", "5", "6"].map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Anything we should know about your stay"
        />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary btn-block" type="submit">
        Check availability
      </button>
      <a className="btn btn-secondary btn-block" href={VRBO_URL} target="_blank" rel="noopener noreferrer">
        Book on VRBO
      </a>
    </form>
  );
}
