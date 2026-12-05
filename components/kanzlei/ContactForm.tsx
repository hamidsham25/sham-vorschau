"use client";

import { useState, type FormEvent } from "react";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";

type ContactFormProps = {
  firma: string;
};

/** Nur das Formular ist Client; Kontakt-Infos bleiben Server Component. */
export function ContactForm({ firma }: ContactFormProps) {
  const [gesendet, setGesendet] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGesendet(true);
  }

  if (gesendet) {
    return (
      <div className="k-contact__form" role="status" aria-live="polite">
        <p style={{ margin: 0 }}>
          Vielen Dank. Ihre Anfrage an {firma} ist eingegangen. Wir melden uns
          innerhalb eines Werktags.
        </p>
      </div>
    );
  }

  return (
    <form className="k-contact__form" onSubmit={onSubmit} noValidate>
      <label className="k-field">
        Name
        <input
          name="name"
          type="text"
          placeholder="Vor- und Nachname…"
          required
          autoComplete="name"
        />
      </label>
      <label className="k-field">
        E-Mail oder Telefon
        <input
          name="kontakt"
          type="text"
          placeholder="name@beispiel.de…"
          required
          autoComplete="on"
          spellCheck={false}
        />
      </label>
      <label className="k-field">
        Ihr Anliegen
        <textarea name="anliegen" rows={3} required autoComplete="off" />
      </label>
      <button
        className="k-btn k-btn--primary"
        type="submit"
        style={{ alignSelf: "flex-start" }}
      >
        Anfrage senden <BtnArrow />
      </button>
      <span className="k-small">Wir melden uns innerhalb eines Werktags.</span>
    </form>
  );
}
