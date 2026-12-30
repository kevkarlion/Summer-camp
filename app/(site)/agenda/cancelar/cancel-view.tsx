"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useLanguage } from "@/components/home/LanguageProvider";

import { agendaCopy } from "../copy";

export type CancelBookingState =
  | "active"
  | "cancelled"
  | "alreadyCancelled"
  | "expired"
  | "invalid"
  | "error";

export type CancelBookingDetails = {
  name: string;
  email: string;
  date: string;
  time: string;
};

export function CancelBookingView({
  state,
  booking,
  token,
}: {
  state: CancelBookingState;
  booking?: CancelBookingDetails;
  token?: string;
}) {
  const { language } = useLanguage();
  const copy = agendaCopy[language].cancel;
  const locale = language === "es" ? "es-AR" : "en-GB";
  const [currentState, setCurrentState] = useState(state);
  const [isCancelling, setIsCancelling] = useState(false);

  async function handleCancel() {
    if (!token || isCancelling) {
      return;
    }

    setIsCancelling(true);

    try {
      const response = await fetch("/api/calendar/bookings/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        cancelled?: boolean;
      };

      if (!response.ok || !body.ok) {
        setCurrentState("error");
        return;
      }

      setCurrentState(body.cancelled === false ? "alreadyCancelled" : "cancelled");
    } catch {
      setCurrentState("error");
    } finally {
      setIsCancelling(false);
    }
  }

  const formattedDate = booking
    ? new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone: "UTC" }).format(
        new Date(`${booking.date}T12:00:00Z`),
      )
    : "";

  return (
    <main id="main-content" className="agenda-page">
      <section className="agenda-desk agenda-desk--offset" aria-labelledby="cancel-title">
        <div className="site-wrap">
          <div className="agenda-sheet">
            <h1 id="cancel-title" className="site-display agenda-sheet__title">
              {copy.title}
            </h1>
            <p className="site-body">{copy.lead}</p>

            {booking ? (
              <div className="agenda-stub">
                <h2 className="agenda-stub__title">{copy.detailsTitle}</h2>
                <dl className="agenda-stub__list">
                  <div>
                    <dt>{copy.nameLabel}</dt>
                    <dd>{booking.name}</dd>
                  </div>
                  <div>
                    <dt>{copy.emailLabel}</dt>
                    <dd className="agenda-stub__link">{booking.email}</dd>
                  </div>
                  <div>
                    <dt>{copy.dateLabel}</dt>
                    <dd>{formattedDate}</dd>
                  </div>
                  <div>
                    <dt>{copy.timeLabel}</dt>
                    <dd>
                      {booking.time} · {copy.timezoneNote}
                    </dd>
                  </div>
                </dl>

                {currentState === "active" ? (
                  <button
                    type="button"
                    className="agenda-cancel__button"
                    onClick={handleCancel}
                    disabled={isCancelling}
                  >
                    {isCancelling ? (
                      <LoaderCircle
                        aria-hidden="true"
                        className="agenda-submit__spinner"
                        size={18}
                      />
                    ) : null}
                    {isCancelling ? copy.cancellingCta : copy.cancelCta}
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="agenda-cancel__state" role="status" aria-live="polite">
              <h2 className="agenda-stub__title">{copy.states[currentState].title}</h2>
              <p className="agenda-stub__text">{copy.states[currentState].text}</p>
            </div>

            <Link className="agenda-cancel__link" href="/agenda">
              {copy.backToAgenda}
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
