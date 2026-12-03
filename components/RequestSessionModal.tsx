"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink, X } from "lucide-react";
import { REMOTE_TOOLS, type Service } from "@/data/services";
import { SITE_DOMAIN, telegramUrl, whatsappUrl } from "@/lib/config";
import { useI18n } from "@/lib/i18n";
import { btnPrimary, btnSecondary, inputBase } from "@/lib/typography";

const INTERFACE_OPTIONS = [
  "DoIP / ENET",
  "VXDIAG",
  "__SD_CONNECT__",
  "__NONE__",
] as const;

type InterfaceChoice = (typeof INTERFACE_OPTIONS)[number];
type RemoteChoice = (typeof REMOTE_TOOLS)[number];

export function RequestSessionModal({
  service,
  open,
  onClose,
}: {
  service: Service;
  open: boolean;
  onClose: () => void;
}) {
  const { t, l } = useI18n();

  const defaultInterface: InterfaceChoice =
    service.interfaces.length === 0 ? "__NONE__" : "DoIP / ENET";

  const [vehicle, setVehicle] = useState("");
  const [iface, setIface] = useState<InterfaceChoice>(defaultInterface);
  const [remoteTool, setRemoteTool] = useState<RemoteChoice>("AnyDesk");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const labelForInterface = (choice: InterfaceChoice) => {
    if (choice === "__SD_CONNECT__") return t("iface.sdConnect");
    if (choice === "__NONE__") return t("iface.none");
    return choice;
  };
  const resolvedInterface = labelForInterface(iface);
  const serviceTitle = l(service.title);

  const ticket = useMemo(() => {
    const lines = [
      `${t("ticket.header")} | ${t("ticket.service")}: ${service.no} — ${serviceTitle}`,
      `${t("ticket.vehicle")}: ${vehicle.trim() || "—"}`,
      `${t("ticket.interface")}: ${resolvedInterface}`,
      `${t("ticket.remote")}: ${remoteTool}`,
      `${t("ticket.contact")}: ${contact.trim() || "—"}`,
    ];
    if (notes.trim()) {
      lines.push(`${t("ticket.notes")}: ${notes.trim()}`);
    }
    lines.push(`${t("ticket.ref")}: ${SITE_DOMAIN}/service/${service.slug}`);
    return lines.join("\n");
  }, [t, service.no, service.slug, serviceTitle, vehicle, resolvedInterface, remoteTool, contact, notes]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ticket);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = ticket;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 rounded-none shadow-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
    >
      {/* Backdrop */}
      <div
        className="kt-backdrop fixed inset-0 bg-black/20"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sharp dialog */}
      <div className="kt-dialog relative z-10 max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-none border border-[#141414] bg-white shadow-none">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E5E5E5] px-6 py-4">
          <div>
            <h2
              id="request-modal-title"
              className="font-sans text-[16px] font-semibold text-[#141414]"
            >
              {t("modal.title")}
            </h2>
            <p className="mt-1 font-sans text-[12px] text-[#666666]">
              {t("modal.intro")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("modal.close")}
            className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-transparent text-[#444444] shadow-none transition-colors duration-150 hover:border-[#D4D4D4] hover:text-[#141414]"
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Form body */}
        <div className="space-y-4 p-6">
          {/* Selected service (read-only) */}
          <div>
            <label
              htmlFor="req-service"
              className="mb-1.5 block font-sans text-[12px] font-medium text-[#666666]"
            >
              {t("modal.service")}
            </label>
            <input
              id="req-service"
              type="text"
              readOnly
              value={`${service.no} — ${serviceTitle}`}
              className="h-10 w-full rounded-none border border-[#E5E5E5] bg-[#F8F8F8] px-3 font-sans text-[13px] tabular-nums text-[#141414] shadow-none outline-none"
            />
          </div>

          {/* Vehicle / Chassis or Target System */}
          <div>
            <label
              htmlFor="req-vehicle"
              className="mb-1.5 block font-sans text-[12px] font-medium text-[#666666]"
            >
              {t("modal.vehicle")}
            </label>
            <input
              id="req-vehicle"
              type="text"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder={t("modal.vehiclePh")}
              className={`${inputBase} h-10`}
            />
          </div>

          {/* Diagnostic Interface & Remote Tool */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="req-interface"
                className="mb-1.5 block font-sans text-[12px] font-medium text-[#666666]"
              >
                {t("modal.interface")}
              </label>
              <div className="relative">
                <select
                  id="req-interface"
                  value={iface}
                  onChange={(e) => setIface(e.target.value as InterfaceChoice)}
                  className={`${inputBase} h-10 appearance-none pr-9`}
                >
                  {INTERFACE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {labelForInterface(opt)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#666666]"
                />
              </div>
            </div>

            <div>
              <span className="mb-1.5 block font-sans text-[12px] font-medium text-[#666666]">
                {t("modal.remote")}
              </span>
              <div className="grid h-10 grid-cols-3 border border-[#D4D4D4] rounded-none shadow-none">
                {REMOTE_TOOLS.map((tool, index) => {
                  const active = remoteTool === tool;
                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => setRemoteTool(tool)}
                      aria-pressed={active}
                      className={`rounded-none font-sans text-[12px] font-medium shadow-none transition-colors duration-150 ${
                        index > 0 ? "border-l border-[#D4D4D4]" : ""
                      } ${
                        active
                          ? "bg-[#141414] text-white"
                          : "bg-white text-[#444444] hover:bg-[#F4F4F4] hover:text-[#141414]"
                      }`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Preferred Contact & Handle */}
          <div>
            <label
              htmlFor="req-contact"
              className="mb-1.5 block font-sans text-[12px] font-medium text-[#666666]"
            >
              {t("modal.contact")}
            </label>
            <input
              id="req-contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={t("modal.contactPh")}
              className={`${inputBase} h-10`}
            />
          </div>

          {/* Technical Notes */}
          <div>
            <label
              htmlFor="req-notes"
              className="mb-1.5 flex items-center justify-between font-sans text-[12px] font-medium text-[#666666]"
            >
              <span>{t("modal.notes")}</span>
              <span className="font-normal text-[#888888]">{t("modal.optional")}</span>
            </label>
            <textarea
              id="req-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("modal.notesPh")}
              className={`${inputBase} py-2.5`}
            />
          </div>

          {/* Live ticket preview */}
          <div className="pt-1">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-sans text-[12px] font-medium text-[#666666]">
                {t("modal.preview")}
              </span>
              <span className="font-sans text-[11px] tabular-nums text-[#666666]">
                {service.no}
              </span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-none border border-[#E5E5E5] bg-[#F8F8F8] p-3.5 font-sans text-[12px] leading-[1.55] tabular-nums text-[#141414] shadow-none">
              {ticket}
            </pre>
          </div>

          {/* Three sharp actions */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleCopy}
              className={`${btnPrimary} inline-flex h-10 items-center justify-center gap-1.5 px-3 font-sans text-[13px] font-semibold`}
            >
              {copied ? (
                <Check size={14} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              {copied ? t("modal.copied") : t("modal.copy")}
            </button>

            <a
              href={telegramUrl(ticket)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnSecondary} inline-flex h-10 items-center justify-center gap-1.5 px-3 font-sans text-[13px] font-semibold`}
            >
              <span>{t("modal.sendTelegram")}</span>
              <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl(ticket)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnSecondary} inline-flex h-10 items-center justify-center gap-1.5 px-3 font-sans text-[13px] font-semibold`}
            >
              <span>{t("modal.sendWhatsapp")}</span>
              <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
