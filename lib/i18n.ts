"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultLocaleForCountry,
  detectUserCountryCode,
  fetchEurRates,
  formatCurrencyFigure,
  isCurrencyCode,
  regionForCountry,
  type CurrencyCode,
  type RegionInfo,
} from "@/lib/currency";

/* -------------------------------------------------------------------------- */
/*  Types & Languages                                                         */
/* -------------------------------------------------------------------------- */

export const LOCALES = ["en", "es", "de", "fr", "it", "pt", "fi", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export interface LanguageOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", shortLabel: "EN", nativeName: "English" },
  { code: "es", shortLabel: "ES", nativeName: "Español" },
  { code: "de", shortLabel: "DE", nativeName: "Deutsch" },
  { code: "fr", shortLabel: "FR", nativeName: "Français" },
  { code: "it", shortLabel: "IT", nativeName: "Italiano" },
  { code: "pt", shortLabel: "PT", nativeName: "Português" },
  { code: "fi", shortLabel: "FI", nativeName: "Suomi" },
  { code: "ru", shortLabel: "RU", nativeName: "Русский" },
];

/** Every user-facing data string carries all 8 languages; TypeScript enforces completeness. */
export type Localized = Record<Locale, string>;

/* -------------------------------------------------------------------------- */
/*  UI Dictionaries (EN, ES, DE, FR, IT, PT, FI, RU)                          */
/* -------------------------------------------------------------------------- */

const en = {
  "nav.catalog": "Catalog",
  "nav.requirements": "Requirements",
  "nav.contact": "Contact",
  "nav.primary": "Primary navigation",
  "search.label": "Search services",
  "search.placeholder": "Name, KT-No. or protocol",
  "lang.label": "Language",
  "lang.selectTitle": "Select your language",
  "currency.label": "Currency",
  "currency.selectTitle": "Select currency",
  "currency.searchPh": "Search..",
  "currency.empty": "No matching country or currency.",

  "catalog.title": "KODTEK Catalog",
  "catalog.operational": "Worldwide remote installation of diagnostic software via AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Service categories",
  "catalog.empty": "No services match “{q}”.",
  "catalog.emptyCategory": "No services in this category match the current search.",
  "catalog.reset": "Reset filters",
  "catalog.count.one": "{n} service",
  "catalog.count.few": "{n} services",
  "catalog.count.many": "{n} services",
  "catalog.pageTitle": "Kodtek | Remote Diagnostic Software Installation",

  "promo.title": "Stand as a Pro. Scan Auto Like a Senior.",
  "promo.desc": "Take a look around our catalog. We're always here to prepare your device for diagnostics.",
  "promo.cta": "Get a consult",

  "cat.all": "All",
  "cat.oem-software": "OEM Software Setup",
  "cat.coding": "Coding & Programming",
  "cat.diagnostics": "Remote Diagnostics",
  "cat.interface": "Interface Configuration",

  "card.serviceNo": "Service No.",
  "card.from": "From",
  "card.show": "Show",
  "card.quickSpecs": "Quick specs",

  "spec.delivery": "Delivery",
  "spec.interfaces": "Supported Interfaces",
  "spec.remoteTool": "Remote Tool",
  "spec.os": "OS Requirement",
  "spec.duration": "Est. Duration",
  "spec.price": "Price",
  "spec.notRequired": "Not required",

  "drawer.close": "Close",
  "drawer.showFull": "Show Full Details",

  "detail.breadcrumb": "Breadcrumb",
  "detail.request": "Request Remote Session",
  "detail.telegram": "Direct Telegram",
  "detail.telegramText": "Hello. Request for {no} — {title}.",
  "detail.priceNote": "Fixed quote confirmed in chat before the session starts.",
  "detail.priceNoteFrom": "Final price depends on vehicle and scope; confirmed in chat before the session starts.",
  "detail.requirements": "Technical Requirements",
  "detail.procedure": "Remote Session Procedure",
  "detail.scope": "Scope of Service",
  "detail.included": "Included",
  "detail.excluded": "Not included",
  "detail.generalRequirements": "General workstation and power requirements",
  "detail.unitSuffix": "per session",
  "detail.zoom": "Open image larger",

  "req.os": "Operating system",
  "req.hardware": "Hardware",
  "req.disk": "Free disk space",
  "req.interfaces": "Supported interfaces",
  "req.protocols": "Protocols",
  "req.remote": "Remote access",
  "req.internet": "Internet connection",
  "req.power": "Vehicle power supply",
  "req.duration": "Estimated duration",

  "step.1.title": "Connect VCI & Battery Stabilizer",
  "step.1.body": "Connect the interface to the vehicle and to the laptop. For coding and flashing, a stabilised power supply must be on the battery before the session starts. Software-only jobs do not need the vehicle.",
  "step.2.title": "Share Remote Access ID",
  "step.2.body": "Start AnyDesk, TeamViewer or RustDesk and send the ID and one-time password via Telegram, WhatsApp or MHH Auto PM. Keep the laptop on mains power with sleep mode disabled.",
  "step.3.title": "Remote Execution & Verification",
  "step.3.body": "The job is carried out on your machine while you stay at the vehicle. The result is verified by a fresh fault memory read or a test run, and a short session log is sent afterwards.",

  "modal.title": "Request Remote Session",
  "modal.intro": "No account and no backend. Fill in the fields, then copy the ticket or send it directly.",
  "modal.close": "Close",
  "modal.service": "Selected service",
  "modal.vehicle": "Target system",
  "modal.vehiclePh": "Windows 10 LTSC laptop",
  "modal.interface": "Diagnostic interface",
  "modal.remote": "Remote access software",
  "modal.contact": "Preferred contact & handle",
  "modal.contactPh": "Telegram @handle, WhatsApp number or MHH Auto username",
  "modal.notes": "Technical notes",
  "modal.notesPh": "Fault codes, software versions, what has already been tried",
  "modal.optional": "optional",
  "modal.preview": "Ticket preview",
  "modal.copy": "Copy Ticket",
  "modal.copied": "Copied",
  "modal.sendTelegram": "Send via Telegram",
  "modal.sendWhatsapp": "Send via WhatsApp",
  "modal.required": "Target system and contact are required before sending.",

  "iface.sdConnect": "SD Connect / C4 and newer",
  "iface.none": "Other / Software only",

  "ticket.header": "KODTEK REMOTE REQUEST",
  "ticket.service": "Service",
  "ticket.vehicle": "Target system",
  "ticket.interface": "Interface",
  "ticket.remote": "Remote",
  "ticket.contact": "Contact",
  "ticket.notes": "Notes",
  "ticket.ref": "Ref",

  "unit.hours": "h",

  "requirements.title": "Technical Requirements",
  "requirements.pageTitle": "Kodtek | Technical Requirements",
  "requirements.intro": "Applies to every remote session unless the service page states otherwise. Please check these points before booking a slot.",
  "requirements.contents": "Sections",
  "requirements.parameter": "Parameter",
  "requirements.value": "Requirement",

  "footer.tagline": "Independent remote automotive technical services. Not affiliated with any vehicle manufacturer.",
  "footer.about": "Independent worldwide remote OEM software setup, diagnostics, and control unit coding for workshops and technicians.",
  "footer.hours": "Mon–Sat, 14:00–23:00 UTC+5 · Worldwide",
  "footer.col.services": "Services",
  "footer.col.docs": "Reference",
  "footer.col.contact": "Direct Contact",
  "footer.allServices": "All services",
  "footer.workstation": "Workstation prerequisites",
  "footer.power": "Power supply requirements",
  "footer.scheduling": "Hours, payment & refund",
  "footer.remoteTools": "Remote tools",
  "footer.links": "Footer links",

  "region.detected": "We have detected your region: {country}",
  "region.convertPrompt": "Convert current prices to: {currency}?",
  "region.remember": "Remember my choice",
  "region.accept": "Convert to {currency}",
  "region.keepEur": "Keep EUR",

  "notFound.title": "Page not found",
  "notFound.pageTitle": "Kodtek | Page Not Found",
  "notFound.body": "The requested page does not exist or the service number has changed.",
  "notFound.back": "Back to catalog",
} as const;

export type DictKey = keyof typeof en;

const es: Record<DictKey, string> = {
  "nav.catalog": "Catálogo",
  "nav.requirements": "Requisitos",
  "nav.contact": "Contacto",
  "nav.primary": "Navegación principal",
  "search.label": "Buscar servicios",
  "search.placeholder": "Nombre, código KT o protocolo",
  "lang.label": "Idioma",
  "lang.selectTitle": "Selecciona tu idioma",
  "currency.label": "Moneda",
  "currency.selectTitle": "Seleccionar moneda",
  "currency.searchPh": "Buscar..",
  "currency.empty": "No hay países ni monedas coincidentes.",

  "catalog.title": "Catálogo KODTEK",
  "catalog.operational": "Instalación remota mundial de software de diagnóstico mediante AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Categorías de servicios",
  "catalog.empty": "Ningún servicio coincide con «{q}».",
  "catalog.emptyCategory": "No hay servicios en esta categoría para la búsqueda actual.",
  "catalog.reset": "Restablecer filtros",
  "catalog.count.one": "{n} servicio",
  "catalog.count.few": "{n} servicios",
  "catalog.count.many": "{n} servicios",
  "catalog.pageTitle": "Kodtek | Instalación remota de software de diagnóstico",

  "promo.title": "Trabaja como profesional. Diagnostica como experto.",
  "promo.desc": "Explora nuestro catálogo. Siempre estamos listos para preparar tu equipo para el diagnóstico.",
  "promo.cta": "Pedir consulta",

  "cat.all": "Todos",
  "cat.oem-software": "Software OEM",
  "cat.coding": "Codificación y programación",
  "cat.diagnostics": "Diagnóstico remoto",
  "cat.interface": "Configuración de interfaces",

  "card.serviceNo": "N.º de servicio",
  "card.from": "Desde",
  "card.show": "Abrir",
  "card.quickSpecs": "Especificaciones rápidas",

  "spec.delivery": "Modalidad",
  "spec.interfaces": "Interfaces compatibles",
  "spec.remoteTool": "Acceso remoto",
  "spec.os": "Sistema operativo",
  "spec.duration": "Duración est.",
  "spec.price": "Precio",
  "spec.notRequired": "No requerido",

  "drawer.close": "Cerrar",
  "drawer.showFull": "Ver detalles completos",

  "detail.breadcrumb": "Ruta de navegación",
  "detail.request": "Solicitar sesión remota",
  "detail.telegram": "Telegram directo",
  "detail.telegramText": "Hola. Solicitud para {no} — {title}.",
  "detail.priceNote": "Precio fijo confirmado en el chat antes de iniciar la sesión.",
  "detail.priceNoteFrom": "El precio final depende del vehículo y alcance; confirmado en el chat antes de empezar.",
  "detail.requirements": "Requisitos técnicos",
  "detail.procedure": "Procedimiento de sesión remota",
  "detail.scope": "Alcance del servicio",
  "detail.included": "Incluido",
  "detail.excluded": "No incluido",
  "detail.generalRequirements": "Requisitos generales del equipo y alimentación",
  "detail.unitSuffix": "por sesión",
  "detail.zoom": "Ampliar imagen",

  "req.os": "Sistema operativo",
  "req.hardware": "Hardware",
  "req.disk": "Espacio libre en disco",
  "req.interfaces": "Interfaces compatibles",
  "req.protocols": "Protocolos",
  "req.remote": "Acceso remoto",
  "req.internet": "Conexión a internet",
  "req.power": "Alimentación del vehículo",
  "req.duration": "Duración estimada",

  "step.1.title": "Conectar VCI y estabilizador de batería",
  "step.1.body": "Conecta la interfaz al vehículo y al portátil. Para codificación y flasheo, debe haber una fuente estabilizada en la batería antes de iniciar. Las instalaciones solo de software no requieren vehículo.",
  "step.2.title": "Compartir ID de acceso remoto",
  "step.2.body": "Abre AnyDesk, TeamViewer o RustDesk y envía el ID y la contraseña temporal por Telegram, WhatsApp o MP en MHH Auto. Mantén el portátil conectado a la corriente sin suspensión.",
  "step.3.title": "Ejecución remota y verificación",
  "step.3.body": "El trabajo se realiza en tu equipo mientras permaneces junto al vehículo. El resultado se verifica con una lectura de fallos o prueba de arranque y se envía un breve registro.",

  "modal.title": "Solicitar sesión remota",
  "modal.intro": "Sin cuenta ni registro. Completa los campos y copia el ticket o envíalo directamente.",
  "modal.close": "Cerrar",
  "modal.service": "Servicio seleccionado",
  "modal.vehicle": "Sistema de destino",
  "modal.vehiclePh": "Portátil Windows 10 LTSC",
  "modal.interface": "Interfaz de diagnóstico",
  "modal.remote": "Software de acceso remoto",
  "modal.contact": "Contacto y usuario",
  "modal.contactPh": "Telegram @usuario, número WhatsApp o usuario MHH Auto",
  "modal.notes": "Notas técnicas",
  "modal.notesPh": "Códigos de fallo, versiones de software, pruebas previas",
  "modal.optional": "opcional",
  "modal.preview": "Vista previa del ticket",
  "modal.copy": "Copiar ticket",
  "modal.copied": "Copiado",
  "modal.sendTelegram": "Enviar por Telegram",
  "modal.sendWhatsapp": "Enviar por WhatsApp",
  "modal.required": "Indica el sistema de destino y el contacto antes de enviar.",

  "iface.sdConnect": "SD Connect / C4 o superior",
  "iface.none": "Otro / solo software",

  "ticket.header": "KODTEK SOLICITUD REMOTA",
  "ticket.service": "Servicio",
  "ticket.vehicle": "Sistema",
  "ticket.interface": "Interfaz",
  "ticket.remote": "Remoto",
  "ticket.contact": "Contacto",
  "ticket.notes": "Notas",
  "ticket.ref": "Ref",

  "unit.hours": "h",

  "requirements.title": "Requisitos técnicos",
  "requirements.pageTitle": "Kodtek | Requisitos técnicos",
  "requirements.intro": "Se aplica a toda sesión remota salvo indicación contraria en la página del servicio. Revisa estos puntos antes de reservar.",
  "requirements.contents": "Secciones",
  "requirements.parameter": "Parámetro",
  "requirements.value": "Requisito",

  "footer.tagline": "Servicios técnicos automotrices remotos independientes. Sin afiliación con ningún fabricante.",
  "footer.about": "Instalación remota mundial de software OEM, diagnóstico y codificación de unidades de control para talleres y técnicos.",
  "footer.hours": "Lun–Sáb, 14:00–23:00 UTC+5 · Mundial",
  "footer.col.services": "Servicios",
  "footer.col.docs": "Referencia",
  "footer.col.contact": "Contacto directo",
  "footer.allServices": "Todos los servicios",
  "footer.workstation": "Requisitos del portátil",
  "footer.power": "Requisitos de alimentación",
  "footer.scheduling": "Horario, pago y reembolso",
  "footer.remoteTools": "Acceso remoto",
  "footer.links": "Enlaces del pie",

  "region.detected": "Hemos detectado tu región: {country}",
  "region.convertPrompt": "¿Convertir los precios actuales a: {currency}?",
  "region.remember": "Recordar mi elección",
  "region.accept": "Convertir a {currency}",
  "region.keepEur": "Mantener EUR",

  "notFound.title": "Página no encontrada",
  "notFound.pageTitle": "Kodtek | Página no encontrada",
  "notFound.body": "La página solicitada no existe o el código de servicio ha cambiado.",
  "notFound.back": "Volver al catálogo",
};

const de: Record<DictKey, string> = {
  "nav.catalog": "Katalog",
  "nav.requirements": "Voraussetzungen",
  "nav.contact": "Kontakt",
  "nav.primary": "Hauptnavigation",
  "search.label": "Dienste durchsuchen",
  "search.placeholder": "Name, KT-Nr. oder Protokoll",
  "lang.label": "Sprache",
  "lang.selectTitle": "Sprache auswählen",
  "currency.label": "Währung",
  "currency.selectTitle": "Währung auswählen",
  "currency.searchPh": "Suchen..",
  "currency.empty": "Kein passendes Land oder Währung gefunden.",

  "catalog.title": "KODTEK Katalog",
  "catalog.operational": "Weltweite Remote-Installation von Diagnosesoftware über AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Dienstkategorien",
  "catalog.empty": "Keine Dienste für „{q}“ gefunden.",
  "catalog.emptyCategory": "Keine Dienste in dieser Kategorie für die aktuelle Suche.",
  "catalog.reset": "Filter zurücksetzen",
  "catalog.count.one": "{n} Dienst",
  "catalog.count.few": "{n} Dienste",
  "catalog.count.many": "{n} Dienste",
  "catalog.pageTitle": "Kodtek | Remote-Installation von Diagnosesoftware",

  "promo.title": "Arbeiten wie ein Profi. Diagnostizieren auf Meister-Niveau.",
  "promo.desc": "Schauen Sie sich in unserem Katalog um. Wir bereiten Ihr Gerät jederzeit für die Diagnose vor.",
  "promo.cta": "Beratung anfordern",

  "cat.all": "Alle",
  "cat.oem-software": "OEM-Software-Setup",
  "cat.coding": "Codierung & Programmierung",
  "cat.diagnostics": "Remote-Diagnose",
  "cat.interface": "Interface-Konfiguration",

  "card.serviceNo": "Dienst-Nr.",
  "card.from": "Ab",
  "card.show": "Anzeigen",
  "card.quickSpecs": "Kurzdaten",

  "spec.delivery": "Ausführung",
  "spec.interfaces": "Unterstützte Interfaces",
  "spec.remoteTool": "Remote-Tool",
  "spec.os": "Betriebssystem",
  "spec.duration": "Dauer ca.",
  "spec.price": "Preis",
  "spec.notRequired": "Nicht erforderlich",

  "drawer.close": "Schließen",
  "drawer.showFull": "Alle Details anzeigen",

  "detail.breadcrumb": "Brotkrümelnavigation",
  "detail.request": "Remote-Sitzung anfragen",
  "detail.telegram": "Direkt via Telegram",
  "detail.telegramText": "Hallo. Anfrage zu {no} — {title}.",
  "detail.priceNote": "Festpreis wird vor Sitzungsbeginn im Chat bestätigt.",
  "detail.priceNoteFrom": "Endpreis richtet sich nach Fahrzeug und Umfang; Bestätigung vorab im Chat.",
  "detail.requirements": "Technische Voraussetzungen",
  "detail.procedure": "Ablauf der Remote-Sitzung",
  "detail.scope": "Leistungsumfang",
  "detail.included": "Enthalten",
  "detail.excluded": "Nicht enthalten",
  "detail.generalRequirements": "Allgemeine Rechner- und Stromversorgungsvorgaben",
  "detail.unitSuffix": "pro Sitzung",
  "detail.zoom": "Bild vergrößern",

  "req.os": "Betriebssystem",
  "req.hardware": "Hardware",
  "req.disk": "Freier Speicherplatz",
  "req.interfaces": "Unterstützte Interfaces",
  "req.protocols": "Protokolle",
  "req.remote": "Fernwartung",
  "req.internet": "Internetverbindung",
  "req.power": "Fahrzeugstromversorgung",
  "req.duration": "Geschätzte Dauer",

  "step.1.title": "VCI & Batterieladegerät anschließen",
  "step.1.body": "Interface an Fahrzeug und Laptop anschließen. Für Codierung und Flashen muss vor Beginn ein stabilisiertes Netzteil an der Batterie hängen. Reine Software-Jobs benötigen kein Fahrzeug.",
  "step.2.title": "Fernwartungs-ID senden",
  "step.2.body": "AnyDesk, TeamViewer oder RustDesk starten und ID samt Einmalpasswort über Telegram, WhatsApp oder MHH Auto PN senden. Laptop am Netzteil betreiben, Energiesparmodus deaktivieren.",
  "step.3.title": "Remote-Durchführung & Prüfung",
  "step.3.body": "Die Einrichtung erfolgt direkt auf Ihrem Rechner, während Sie am Fahrzeug bleiben. Abschließend erfolgen Funktionstest oder Fehlerspeicherprüfung sowie ein kurzes Protokoll.",

  "modal.title": "Remote-Sitzung anfragen",
  "modal.intro": "Kein Konto nötig. Felder ausfüllen und Ticket kopieren oder direkt senden.",
  "modal.close": "Schließen",
  "modal.service": "Gewählter Dienst",
  "modal.vehicle": "Zielsystem",
  "modal.vehiclePh": "Windows 10 LTSC Laptop",
  "modal.interface": "Diagnose-Interface",
  "modal.remote": "Fernwartungssoftware",
  "modal.contact": "Kontakt & Benutzername",
  "modal.contactPh": "Telegram @handle, WhatsApp-Nummer oder MHH Auto Name",
  "modal.notes": "Technische Hinweise",
  "modal.notesPh": "Fehlercodes, Softwarestände, bereits durchgeführte Schritte",
  "modal.optional": "optional",
  "modal.preview": "Ticket-Vorschau",
  "modal.copy": "Ticket kopieren",
  "modal.copied": "Kopiert",
  "modal.sendTelegram": "Per Telegram senden",
  "modal.sendWhatsapp": "Per WhatsApp senden",
  "modal.required": "Zielsystem und Kontakt sind vor dem Senden erforderlich.",

  "iface.sdConnect": "SD Connect / C4 und neuer",
  "iface.none": "Sonstiges / nur Software",

  "ticket.header": "KODTEK REMOTE-ANFRAGE",
  "ticket.service": "Dienst",
  "ticket.vehicle": "Zielsystem",
  "ticket.interface": "Interface",
  "ticket.remote": "Remote",
  "ticket.contact": "Kontakt",
  "ticket.notes": "Hinweise",
  "ticket.ref": "Ref",

  "unit.hours": "Std.",

  "requirements.title": "Technische Voraussetzungen",
  "requirements.pageTitle": "Kodtek | Technische Voraussetzungen",
  "requirements.intro": "Gilt für jede Remote-Sitzung, sofern auf der Dienstseite nichts anderes steht. Bitte vor Terminbuchung prüfen.",
  "requirements.contents": "Abschnitte",
  "requirements.parameter": "Parameter",
  "requirements.value": "Anforderung",

  "footer.tagline": "Unabhängiger technischer Remote-Service für Kraftfahrzeuge. Keine Verbindung zu Fahrzeugherstellern.",
  "footer.about": "Unabhängige weltweite Remote-Installation von OEM-Software, Diagnose und Steuergeräte-Codierung für Werkstätten und Techniker.",
  "footer.hours": "Mo–Sa, 14:00–23:00 UTC+5 · Weltweit",
  "footer.col.services": "Dienste",
  "footer.col.docs": "Referenz",
  "footer.col.contact": "Direktkontakt",
  "footer.allServices": "Alle Dienste",
  "footer.workstation": "Rechner-Voraussetzungen",
  "footer.power": "Stromversorgung",
  "footer.scheduling": "Zeiten, Zahlung & Erstattung",
  "footer.remoteTools": "Fernwartung",
  "footer.links": "Footer-Links",

  "region.detected": "Wir haben Ihre Region erkannt: {country}",
  "region.convertPrompt": "Aktuelle Preise umrechnen in: {currency}?",
  "region.remember": "Auswahl merken",
  "region.accept": "In {currency} umrechnen",
  "region.keepEur": "EUR behalten",

  "notFound.title": "Seite nicht gefunden",
  "notFound.pageTitle": "Kodtek | Seite nicht gefunden",
  "notFound.body": "Die angeforderte Seite existiert nicht oder die Dienstnummer wurde geändert.",
  "notFound.back": "Zurück zum Katalog",
};

const fr: Record<DictKey, string> = {
  "nav.catalog": "Catalogue",
  "nav.requirements": "Prérequis",
  "nav.contact": "Contact",
  "nav.primary": "Navigation principale",
  "search.label": "Rechercher des services",
  "search.placeholder": "Nom, code KT ou protocole",
  "lang.label": "Langue",
  "lang.selectTitle": "Sélectionnez votre langue",
  "currency.label": "Devise",
  "currency.selectTitle": "Sélectionner la devise",
  "currency.searchPh": "Rechercher..",
  "currency.empty": "Aucun pays ni devise correspondant.",

  "catalog.title": "Catalogue KODTEK",
  "catalog.operational": "Installation à distance mondiale de logiciels de diagnostic via AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Catégories de services",
  "catalog.empty": "Aucun service ne correspond à « {q} ».",
  "catalog.emptyCategory": "Aucun service dans cette catégorie pour la recherche actuelle.",
  "catalog.reset": "Réinitialiser les filtres",
  "catalog.count.one": "{n} service",
  "catalog.count.few": "{n} services",
  "catalog.count.many": "{n} services",
  "catalog.pageTitle": "Kodtek | Installation à distance de logiciels de diagnostic",

  "promo.title": "Travaillez en pro. Diagnostiquez en expert.",
  "promo.desc": "Parcourez notre catalogue. Nous sommes toujours prêts à préparer votre poste pour le diagnostic.",
  "promo.cta": "Demander un conseil",

  "cat.all": "Tous",
  "cat.oem-software": "Logiciels OEM",
  "cat.coding": "Codage & Programmation",
  "cat.diagnostics": "Diagnostic à distance",
  "cat.interface": "Configuration d’interfaces",

  "card.serviceNo": "Réf. service",
  "card.from": "Dès",
  "card.show": "Ouvrir",
  "card.quickSpecs": "Fiche rapide",

  "spec.delivery": "Livraison",
  "spec.interfaces": "Interfaces compatibles",
  "spec.remoteTool": "Accès distant",
  "spec.os": "Système requis",
  "spec.duration": "Durée est.",
  "spec.price": "Tarif",
  "spec.notRequired": "Non requis",

  "drawer.close": "Fermer",
  "drawer.showFull": "Voir tous les détails",

  "detail.breadcrumb": "Fil d’Ariane",
  "detail.request": "Demander une session à distance",
  "detail.telegram": "Telegram direct",
  "detail.telegramText": "Bonjour. Demande pour {no} — {title}.",
  "detail.priceNote": "Tarif fixe confirmé sur le chat avant le début de la session.",
  "detail.priceNoteFrom": "Le tarif final dépend du véhicule et du périmètre ; confirmé avant démarrage.",
  "detail.requirements": "Prérequis techniques",
  "detail.procedure": "Déroulement de la session",
  "detail.scope": "Périmètre du service",
  "detail.included": "Inclus",
  "detail.excluded": "Non inclus",
  "detail.generalRequirements": "Prérequis généraux du poste et de l’alimentation",
  "detail.unitSuffix": "par session",
  "detail.zoom": "Agrandir l’image",

  "req.os": "Système d’exploitation",
  "req.hardware": "Matériel",
  "req.disk": "Espace disque libre",
  "req.interfaces": "Interfaces compatibles",
  "req.protocols": "Protocoles",
  "req.remote": "Accès distant",
  "req.internet": "Connexion internet",
  "req.power": "Alimentation véhicule",
  "req.duration": "Durée estimée",

  "step.1.title": "Brancher la VCI et le stabilisateur",
  "step.1.body": "Connectez l’interface au véhicule et au PC. Pour le codage et le flash, une alimentation stabilisée sur batterie est obligatoire. Les installations logicielles seules ne nécessitent pas le véhicule.",
  "step.2.title": "Envoyer l’ID d’accès distant",
  "step.2.body": "Lancez AnyDesk, TeamViewer ou RustDesk et envoyez l’ID et le mot de passe temporaire via Telegram, WhatsApp ou MP MHH Auto. Gardez le PC sur secteur sans mise en veille.",
  "step.3.title": "Exécution à distance et vérification",
  "step.3.body": "L’intervention s’effectue sur votre poste pendant que vous restez au véhicule. Le résultat est vérifié par lecture de défauts ou test de lancement avec un court compte rendu.",

  "modal.title": "Demander une session à distance",
  "modal.intro": "Sans compte. Remplissez les champs puis copiez le ticket ou envoyez-le directement.",
  "modal.close": "Fermer",
  "modal.service": "Service sélectionné",
  "modal.vehicle": "Système cible",
  "modal.vehiclePh": "PC portable Windows 10 LTSC",
  "modal.interface": "Interface de diagnostic",
  "modal.remote": "Logiciel d’accès distant",
  "modal.contact": "Contact préféré et pseudo",
  "modal.contactPh": "Telegram @pseudo, numéro WhatsApp ou pseudo MHH Auto",
  "modal.notes": "Notes techniques",
  "modal.notesPh": "Codes défaut, versions logicielles, manipulations déjà effectuées",
  "modal.optional": "optionnel",
  "modal.preview": "Aperçu du ticket",
  "modal.copy": "Copier le ticket",
  "modal.copied": "Copié",
  "modal.sendTelegram": "Envoyer via Telegram",
  "modal.sendWhatsapp": "Envoyer via WhatsApp",
  "modal.required": "Système cible et contact requis avant l’envoi.",

  "iface.sdConnect": "SD Connect / C4 et plus récent",
  "iface.none": "Autre / logiciel uniquement",

  "ticket.header": "KODTEK DEMANDE À DISTANCE",
  "ticket.service": "Service",
  "ticket.vehicle": "Système",
  "ticket.interface": "Interface",
  "ticket.remote": "Distant",
  "ticket.contact": "Contact",
  "ticket.notes": "Notes",
  "ticket.ref": "Réf",

  "unit.hours": "h",

  "requirements.title": "Prérequis techniques",
  "requirements.pageTitle": "Kodtek | Prérequis techniques",
  "requirements.intro": "S’applique à toute session à distance sauf mention contraire sur la fiche service. Merci de vérifier avant de réserver.",
  "requirements.contents": "Sections",
  "requirements.parameter": "Paramètre",
  "requirements.value": "Exigence",

  "footer.tagline": "Services techniques automobiles à distance indépendants. Non affilié aux constructeurs.",
  "footer.about": "Installation à distance mondiale de logiciels OEM, diagnostic et codage de calculateurs pour ateliers et techniciens.",
  "footer.hours": "Lun–Sam, 14:00–23:00 UTC+5 · Mondial",
  "footer.col.services": "Services",
  "footer.col.docs": "Référence",
  "footer.col.contact": "Contact direct",
  "footer.allServices": "Tous les services",
  "footer.workstation": "Prérequis du poste",
  "footer.power": "Alimentation requise",
  "footer.scheduling": "Horaires, paiement & remboursement",
  "footer.remoteTools": "Accès distant",
  "footer.links": "Liens de pied de page",

  "region.detected": "Nous avons détecté votre région : {country}",
  "region.convertPrompt": "Convertir les prix actuels en : {currency} ?",
  "region.remember": "Mémoriser mon choix",
  "region.accept": "Convertir en {currency}",
  "region.keepEur": "Garder EUR",

  "notFound.title": "Page introuvable",
  "notFound.pageTitle": "Kodtek | Page introuvable",
  "notFound.body": "La page demandée n’existe pas ou le numéro de service a changé.",
  "notFound.back": "Retour au catalogue",
};

const it: Record<DictKey, string> = {
  "nav.catalog": "Catalogo",
  "nav.requirements": "Requisiti",
  "nav.contact": "Contatti",
  "nav.primary": "Navigazione principale",
  "search.label": "Cerca servizi",
  "search.placeholder": "Nome, codice KT o protocollo",
  "lang.label": "Lingua",
  "lang.selectTitle": "Seleziona la tua lingua",
  "currency.label": "Valuta",
  "currency.selectTitle": "Seleziona valuta",
  "currency.searchPh": "Cerca..",
  "currency.empty": "Nessun paese o valuta corrispondente.",

  "catalog.title": "Catalogo KODTEK",
  "catalog.operational": "Installazione remota mondiale di software diagnostico tramite AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Categorie servizi",
  "catalog.empty": "Nessun servizio corrisponde a «{q}».",
  "catalog.emptyCategory": "Nessun servizio in questa categoria per la ricerca corrente.",
  "catalog.reset": "Reimposta filtri",
  "catalog.count.one": "{n} servizio",
  "catalog.count.few": "{n} servizi",
  "catalog.count.many": "{n} servizi",
  "catalog.pageTitle": "Kodtek | Installazione remota software diagnostico",

  "promo.title": "Lavora da professionista. Diagnostica da esperto.",
  "promo.desc": "Esplora il nostro catalogo. Siamo sempre pronti a preparare il tuo dispositivo per la diagnosi.",
  "promo.cta": "Richiedi consulenza",

  "cat.all": "Tutti",
  "cat.oem-software": "Software OEM",
  "cat.coding": "Codifica e programmazione",
  "cat.diagnostics": "Diagnosi remota",
  "cat.interface": "Configurazione interfacce",

  "card.serviceNo": "Cod. servizio",
  "card.from": "Da",
  "card.show": "Apri",
  "card.quickSpecs": "Specifiche rapide",

  "spec.delivery": "Modalità",
  "spec.interfaces": "Interfacce supportate",
  "spec.remoteTool": "Accesso remoto",
  "spec.os": "Sistema operativo",
  "spec.duration": "Durata st.",
  "spec.price": "Prezzo",
  "spec.notRequired": "Non richiesto",

  "drawer.close": "Chiudi",
  "drawer.showFull": "Mostra dettagli completi",

  "detail.breadcrumb": "Percorso",
  "detail.request": "Richiedi sessione remota",
  "detail.telegram": "Telegram diretto",
  "detail.telegramText": "Salve. Richiesta per {no} — {title}.",
  "detail.priceNote": "Prezzo fisso confermato in chat prima dell’avvio della sessione.",
  "detail.priceNoteFrom": "Il prezzo finale dipende dal veicolo e dall’intervento; confermato prima in chat.",
  "detail.requirements": "Requisiti tecnici",
  "detail.procedure": "Procedura sessione remota",
  "detail.scope": "Ambito del servizio",
  "detail.included": "Incluso",
  "detail.excluded": "Non incluso",
  "detail.generalRequirements": "Requisiti generali del PC e dell’alimentazione",
  "detail.unitSuffix": "a sessione",
  "detail.zoom": "Ingrandisci immagine",

  "req.os": "Sistema operativo",
  "req.hardware": "Hardware",
  "req.disk": "Spazio libero su disco",
  "req.interfaces": "Interfacce supportate",
  "req.protocols": "Protocolli",
  "req.remote": "Accesso remoto",
  "req.internet": "Connessione internet",
  "req.power": "Alimentazione veicolo",
  "req.duration": "Durata stimata",

  "step.1.title": "Collegare VCI e stabilizzatore batteria",
  "step.1.body": "Collega l’interfaccia al veicolo e al portatile. Per codifica e flash è obbligatorio uno stabilizzatore sulla batteria prima di iniziare. Le installazioni solo software non richiedono il veicolo.",
  "step.2.title": "Inviare ID di accesso remoto",
  "step.2.body": "Avvia AnyDesk, TeamViewer o RustDesk e invia ID e password temporanea su Telegram, WhatsApp o MP MHH Auto. Mantieni il portatile collegato alla rete senza sospensione.",
  "step.3.title": "Esecuzione remota e verifica",
  "step.3.body": "L’intervento viene eseguito sul tuo PC mentre resti accanto al veicolo. Il risultato viene verificato tramite lettura guasti o avvio di prova con breve resoconto.",

  "modal.title": "Richiedi sessione remota",
  "modal.intro": "Nessun account richiesto. Compila i campi e copia il ticket oppure invialo direttamente.",
  "modal.close": "Chiudi",
  "modal.service": "Servizio selezionato",
  "modal.vehicle": "Sistema di destinazione",
  "modal.vehiclePh": "Portatile Windows 10 LTSC",
  "modal.interface": "Interfaccia diagnostica",
  "modal.remote": "Software di accesso remoto",
  "modal.contact": "Contatto e nome utente",
  "modal.contactPh": "Telegram @utente, numero WhatsApp o utente MHH Auto",
  "modal.notes": "Note tecniche",
  "modal.notesPh": "Codici guasto, versioni software, prove già eseguite",
  "modal.optional": "opzionale",
  "modal.preview": "Anteprima ticket",
  "modal.copy": "Copia ticket",
  "modal.copied": "Copiato",
  "modal.sendTelegram": "Invia via Telegram",
  "modal.sendWhatsapp": "Invia via WhatsApp",
  "modal.required": "Sistema di destinazione e contatto sono obbligatori prima dell’invio.",

  "iface.sdConnect": "SD Connect / C4 e successivi",
  "iface.none": "Altro / solo software",

  "ticket.header": "KODTEK RICHIESTA REMOTA",
  "ticket.service": "Servizio",
  "ticket.vehicle": "Sistema",
  "ticket.interface": "Interfaccia",
  "ticket.remote": "Remoto",
  "ticket.contact": "Contatto",
  "ticket.notes": "Note",
  "ticket.ref": "Rif",

  "unit.hours": "h",

  "requirements.title": "Requisiti tecnici",
  "requirements.pageTitle": "Kodtek | Requisiti tecnici",
  "requirements.intro": "Valgono per ogni sessione remota salvo diversa indicazione nella scheda del servizio. Verifica questi punti prima di prenotare.",
  "requirements.contents": "Sezioni",
  "requirements.parameter": "Parametro",
  "requirements.value": "Requisito",

  "footer.tagline": "Servizi tecnici automobilistici remoti indipendenti. Non affiliato ad alcun costruttore.",
  "footer.about": "Installazione remota mondiale di software OEM, diagnosi e codifica centraline per officine e tecnici.",
  "footer.hours": "Lun–Sab, 14:00–23:00 UTC+5 · Mondiale",
  "footer.col.services": "Servizi",
  "footer.col.docs": "Riferimento",
  "footer.col.contact": "Contatto diretto",
  "footer.allServices": "Tutti i servizi",
  "footer.workstation": "Requisiti postazione",
  "footer.power": "Requisiti alimentazione",
  "footer.scheduling": "Orari, pagamento e rimborso",
  "footer.remoteTools": "Accesso remoto",
  "footer.links": "Link piè di pagina",

  "region.detected": "Abbiamo rilevato la tua regione: {country}",
  "region.convertPrompt": "Convertire i prezzi attuali in: {currency}?",
  "region.remember": "Ricorda la mia scelta",
  "region.accept": "Converti in {currency}",
  "region.keepEur": "Mantieni EUR",

  "notFound.title": "Pagina non trovata",
  "notFound.pageTitle": "Kodtek | Pagina non trovata",
  "notFound.body": "La pagina richiesta non esiste oppure il codice servizio è cambiato.",
  "notFound.back": "Torna al catalogo",
};

const pt: Record<DictKey, string> = {
  "nav.catalog": "Catálogo",
  "nav.requirements": "Requisitos",
  "nav.contact": "Contato",
  "nav.primary": "Navegação principal",
  "search.label": "Pesquisar serviços",
  "search.placeholder": "Nome, código KT ou protocolo",
  "lang.label": "Idioma",
  "lang.selectTitle": "Selecione seu idioma",
  "currency.label": "Moeda",
  "currency.selectTitle": "Selecionar moeda",
  "currency.searchPh": "Pesquisar..",
  "currency.empty": "Nenhum país ou moeda correspondente.",

  "catalog.title": "Catálogo KODTEK",
  "catalog.operational": "Instalação remota mundial de software de diagnóstico via AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Categorias de serviços",
  "catalog.empty": "Nenhum serviço corresponde a «{q}».",
  "catalog.emptyCategory": "Nenhum serviço nesta categoria para a pesquisa atual.",
  "catalog.reset": "Redefinir filtros",
  "catalog.count.one": "{n} serviço",
  "catalog.count.few": "{n} serviços",
  "catalog.count.many": "{n} serviços",
  "catalog.pageTitle": "Kodtek | Instalação remota de software de diagnóstico",

  "promo.title": "Atue como profissional. Diagnostique como sênior.",
  "promo.desc": "Explore nosso catálogo. Estamos sempre prontos para preparar seu equipamento para diagnóstico.",
  "promo.cta": "Pedir consulta",

  "cat.all": "Todos",
  "cat.oem-software": "Software OEM",
  "cat.coding": "Codificação e programação",
  "cat.diagnostics": "Diagnóstico remoto",
  "cat.interface": "Configuração de interfaces",

  "card.serviceNo": "Cód. serviço",
  "card.from": "A partir de",
  "card.show": "Abrir",
  "card.quickSpecs": "Resumo técnico",

  "spec.delivery": "Entrega",
  "spec.interfaces": "Interfaces suportadas",
  "spec.remoteTool": "Acesso remoto",
  "spec.os": "Sistema operacional",
  "spec.duration": "Duração est.",
  "spec.price": "Preço",
  "spec.notRequired": "Não necessário",

  "drawer.close": "Fechar",
  "drawer.showFull": "Ver detalhes completos",

  "detail.breadcrumb": "Caminho",
  "detail.request": "Solicitar sessão remota",
  "detail.telegram": "Telegram direto",
  "detail.telegramText": "Olá. Solicitação para {no} — {title}.",
  "detail.priceNote": "Valor fixo confirmado no chat antes do início da sessão.",
  "detail.priceNoteFrom": "O valor final depende do veículo e do escopo; confirmado antes no chat.",
  "detail.requirements": "Requisitos técnicos",
  "detail.procedure": "Procedimento da sessão remota",
  "detail.scope": "Escopo do serviço",
  "detail.included": "Incluído",
  "detail.excluded": "Não incluído",
  "detail.generalRequirements": "Requisitos gerais do computador e alimentação",
  "detail.unitSuffix": "por sessão",
  "detail.zoom": "Ampliar imagem",

  "req.os": "Sistema operacional",
  "req.hardware": "Hardware",
  "req.disk": "Espaço livre em disco",
  "req.interfaces": "Interfaces suportadas",
  "req.protocols": "Protocolos",
  "req.remote": "Acesso remoto",
  "req.internet": "Conexão à internet",
  "req.power": "Alimentação do veículo",
  "req.duration": "Duração estimada",

  "step.1.title": "Conectar VCI e estabilizador de bateria",
  "step.1.body": "Conecte a interface ao veículo e ao notebook. Para codificação e flash, uma fonte estabilizada na bateria é obrigatória antes de começar. Serviços apenas de software não exigem o veículo.",
  "step.2.title": "Enviar ID de acesso remoto",
  "step.2.body": "Inicie o AnyDesk, TeamViewer ou RustDesk e envie o ID e a senha temporária via Telegram, WhatsApp ou MP no MHH Auto. Mantenha o notebook na tomada e sem suspensão.",
  "step.3.title": "Execução remota e verificação",
  "step.3.body": "O procedimento é feito no seu computador enquanto você permanece no veículo. O resultado é verificado com leitura de falhas ou teste de inicialização e um breve relatório.",

  "modal.title": "Solicitar sessão remota",
  "modal.intro": "Sem conta. Preencha os campos e copie o ticket ou envie diretamente.",
  "modal.close": "Fechar",
  "modal.service": "Serviço selecionado",
  "modal.vehicle": "Sistema de destino",
  "modal.vehiclePh": "Notebook Windows 10 LTSC",
  "modal.interface": "Interface de diagnóstico",
  "modal.remote": "Software de acesso remoto",
  "modal.contact": "Contato e usuário",
  "modal.contactPh": "Telegram @usuario, WhatsApp ou usuário MHH Auto",
  "modal.notes": "Notas técnicas",
  "modal.notesPh": "Códigos de falha, versões de software, testes já feitos",
  "modal.optional": "opcional",
  "modal.preview": "Prévia do ticket",
  "modal.copy": "Copiar ticket",
  "modal.copied": "Copiado",
  "modal.sendTelegram": "Enviar via Telegram",
  "modal.sendWhatsapp": "Enviar via WhatsApp",
  "modal.required": "Sistema de destino e contato são obrigatórios antes de enviar.",

  "iface.sdConnect": "SD Connect / C4 ou mais recente",
  "iface.none": "Outro / apenas software",

  "ticket.header": "KODTEK SOLICITAÇÃO REMOTA",
  "ticket.service": "Serviço",
  "ticket.vehicle": "Sistema",
  "ticket.interface": "Interface",
  "ticket.remote": "Remoto",
  "ticket.contact": "Contato",
  "ticket.notes": "Notas",
  "ticket.ref": "Ref",

  "unit.hours": "h",

  "requirements.title": "Requisitos técnicos",
  "requirements.pageTitle": "Kodtek | Requisitos técnicos",
  "requirements.intro": "Aplica-se a toda sessão remota salvo indicação em contrário na página do serviço. Verifique estes pontos antes de agendar.",
  "requirements.contents": "Seções",
  "requirements.parameter": "Parâmetro",
  "requirements.value": "Requisito",

  "footer.tagline": "Serviços técnicos automotivos remotos independentes. Sem afiliação com fabricantes.",
  "footer.about": "Instalação remota mundial de software OEM, diagnóstico e codificação de módulos para oficinas e técnicos.",
  "footer.hours": "Seg–Sáb, 14:00–23:00 UTC+5 · Mundial",
  "footer.col.services": "Serviços",
  "footer.col.docs": "Referência",
  "footer.col.contact": "Contato direto",
  "footer.allServices": "Todos os serviços",
  "footer.workstation": "Requisitos do computador",
  "footer.power": "Requisitos de alimentação",
  "footer.scheduling": "Horários, pagamento e reembolso",
  "footer.remoteTools": "Acesso remoto",
  "footer.links": "Links do rodapé",

  "region.detected": "Detectamos sua região: {country}",
  "region.convertPrompt": "Converter os preços atuais para: {currency}?",
  "region.remember": "Lembrar minha escolha",
  "region.accept": "Converter para {currency}",
  "region.keepEur": "Manter EUR",

  "notFound.title": "Página não encontrada",
  "notFound.pageTitle": "Kodtek | Página não encontrada",
  "notFound.body": "A página solicitada não existe ou o código do serviço foi alterado.",
  "notFound.back": "Voltar ao catálogo",
};

const fi: Record<DictKey, string> = {
  "nav.catalog": "Luettelo",
  "nav.requirements": "Vaatimukset",
  "nav.contact": "Yhteystiedot",
  "nav.primary": "Päävalikko",
  "search.label": "Hae palveluita",
  "search.placeholder": "Nimi, KT-nro tai protokolla",
  "lang.label": "Kieli",
  "lang.selectTitle": "Valitse kielesi",
  "currency.label": "Valuutta",
  "currency.selectTitle": "Valitse valuutta",
  "currency.searchPh": "Hae..",
  "currency.empty": "Vastaavaa maata tai valuuttaa ei löytynyt.",

  "catalog.title": "KODTEK-luettelo",
  "catalog.operational": "Maailmanlaajuinen diagnostiikkaohjelmistojen etäasennus AnyDesk-, TeamViewer- ja RustDesk-yhteydellä",
  "catalog.categories": "Palvelukategoriat",
  "catalog.empty": "Ei palveluita haulla ”{q}”.",
  "catalog.emptyCategory": "Tässä kategoriassa ei ole hakua vastaavia palveluita.",
  "catalog.reset": "Tyhjennä suodattimet",
  "catalog.count.one": "{n} palvelu",
  "catalog.count.few": "{n} palvelua",
  "catalog.count.many": "{n} palvelua",
  "catalog.pageTitle": "Kodtek | Diagnostiikkaohjelmistojen etäasennus",

  "promo.title": "Toimi kuin ammattilainen. Diagnosoi kuin mestari.",
  "promo.desc": "Tutustu luetteloomme. Olemme aina valmiina valmistelemaan laitteesi diagnostiikkaan.",
  "promo.cta": "Pyydä konsultaatio",

  "cat.all": "Kaikki",
  "cat.oem-software": "OEM-ohjelmistot",
  "cat.coding": "Koodaus ja ohjelmointi",
  "cat.diagnostics": "Etädiagnostiikka",
  "cat.interface": "Adapterien määritys",

  "card.serviceNo": "Palvelunro",
  "card.from": "Alk.",
  "card.show": "Avaa",
  "card.quickSpecs": "Pikatiedot",

  "spec.delivery": "Toimitus",
  "spec.interfaces": "Tuetut adapterit",
  "spec.remoteTool": "Etäyhteys",
  "spec.os": "Käyttöjärjestelmä",
  "spec.duration": "Arvioitu kesto",
  "spec.price": "Hinta",
  "spec.notRequired": "Ei vaadita",

  "drawer.close": "Sulje",
  "drawer.showFull": "Näytä kaikki tiedot",

  "detail.breadcrumb": "Murupolku",
  "detail.request": "Pyydä etäistuntoa",
  "detail.telegram": "Suora Telegram",
  "detail.telegramText": "Hei. Pyyntö palvelulle {no} — {title}.",
  "detail.priceNote": "Kiinteä hinta vahvistetaan chatissa ennen istunnon alkua.",
  "detail.priceNoteFrom": "Lopullinen hinta riippuu ajoneuvosta ja laajuudesta; vahvistetaan ennen aloitusta.",
  "detail.requirements": "Tekniset vaatimukset",
  "detail.procedure": "Etäistunnon kulku",
  "detail.scope": "Palvelun laajuus",
  "detail.included": "Sisältyy",
  "detail.excluded": "Ei sisälly",
  "detail.generalRequirements": "Yleiset työasema- ja virtavaatimukset",
  "detail.unitSuffix": "per istunto",
  "detail.zoom": "Suurenna kuva",

  "req.os": "Käyttöjärjestelmä",
  "req.hardware": "Laitteisto",
  "req.disk": "Vapaa levytila",
  "req.interfaces": "Tuetut adapterit",
  "req.protocols": "Protokollat",
  "req.remote": "Etäyhteys",
  "req.internet": "Internet-yhteys",
  "req.power": "Ajoneuvon virransyöttö",
  "req.duration": "Arvioitu kesto",

  "step.1.title": "Yhdistä VCI ja akun tukivirtalähde",
  "step.1.body": "Yhdistä adapteri ajoneuvoon ja tietokoneeseen. Koodauksessa ja päivityksissä akussa on oltava vakavoitu virtalähde ennen aloitusta. Pelkissä ohjelmistoasennuksissa ajoneuvoa ei tarvita.",
  "step.2.title": "Jaa etäyhteys-ID",
  "step.2.body": "Käynnistä AnyDesk, TeamViewer tai RustDesk ja lähetä ID sekä kertakäyttösalasana Telegramissa, WhatsAppissa tai MHH Auto -viestillä. Pidä kannettava verkkovirrassa ilman lepotilaa.",
  "step.3.title": "Etäsuoritus ja varmistus",
  "step.3.body": "Työ suoritetaan koneellasi sinun ollessasi ajoneuvon luona. Tulos varmistetaan vikamuistin luvulla tai koekäynnistyksellä ja lyhyt raportti toimitetaan lopuksi.",

  "modal.title": "Pyydä etäistuntoa",
  "modal.intro": "Ei tiliä. Täytä kentät ja kopioi tiketti tai lähetä se suoraan.",
  "modal.close": "Sulje",
  "modal.service": "Valittu palvelu",
  "modal.vehicle": "Kohdejärjestelmä",
  "modal.vehiclePh": "Windows 10 LTSC -kannettava",
  "modal.interface": "Diagnostiikka-adapteri",
  "modal.remote": "Etäyhteysohjelma",
  "modal.contact": "Yhteystieto ja nimimerkki",
  "modal.contactPh": "Telegram @nimimerkki, WhatsApp-numero tai MHH Auto -tunnus",
  "modal.notes": "Tekniset huomiot",
  "modal.notesPh": "Vikakoodit, ohjelmistoversiot, mitä on jo kokeiltu",
  "modal.optional": "valinnainen",
  "modal.preview": "Tiketin esikatselu",
  "modal.copy": "Kopioi tiketti",
  "modal.copied": "Kopioitu",
  "modal.sendTelegram": "Lähetä Telegramissa",
  "modal.sendWhatsapp": "Lähetä WhatsAppissa",
  "modal.required": "Kohdejärjestelmä ja yhteystieto vaaditaan ennen lähettämistä.",

  "iface.sdConnect": "SD Connect / C4 ja uudemmat",
  "iface.none": "Muu / vain ohjelmisto",

  "ticket.header": "KODTEK ETÄPYYNTÖ",
  "ticket.service": "Palvelu",
  "ticket.vehicle": "Järjestelmä",
  "ticket.interface": "Adapteri",
  "ticket.remote": "Etäyhteys",
  "ticket.contact": "Yhteys",
  "ticket.notes": "Huomiot",
  "ticket.ref": "Viite",

  "unit.hours": "h",

  "requirements.title": "Tekniset vaatimukset",
  "requirements.pageTitle": "Kodtek | Tekniset vaatimukset",
  "requirements.intro": "Koskee jokaista etäistuntoa, ellei palvelusivulla toisin mainita. Tarkista nämä kohdat ennen ajan varaamista.",
  "requirements.contents": "Osiot",
  "requirements.parameter": "Parametri",
  "requirements.value": "Vaatimus",

  "footer.tagline": "Riippumaton ajoneuvojen tekninen etäpalvelu. Ei sidoksissa ajoneuvovalmistajiin.",
  "footer.about": "Riippumaton maailmanlaajuinen OEM-ohjelmistojen etäasennus, diagnostiikka ja ohjainlaitteiden koodaus korjaamoille ja asentajille.",
  "footer.hours": "Ma–La, 14:00–23:00 UTC+5 · Maailmanlaajuisesti",
  "footer.col.services": "Palvelut",
  "footer.col.docs": "Viite",
  "footer.col.contact": "Suora yhteys",
  "footer.allServices": "Kaikki palvelut",
  "footer.workstation": "Työaseman vaatimukset",
  "footer.power": "Virtalähdevaatimukset",
  "footer.scheduling": "Aukiolo, maksu ja palautus",
  "footer.remoteTools": "Etäyhteys",
  "footer.links": "Alatunnisteen linkit",

  "region.detected": "Havaitsimme alueesi: {country}",
  "region.convertPrompt": "Muunnetaanko nykyiset hinnat valuuttaan: {currency}?",
  "region.remember": "Muista valintani",
  "region.accept": "Muunna: {currency}",
  "region.keepEur": "Pidä EUR",

  "notFound.title": "Sivua ei löytynyt",
  "notFound.pageTitle": "Kodtek | Sivua ei löytynyt",
  "notFound.body": "Pyydettyä sivua ei ole olemassa tai palvelunumero on muuttunut.",
  "notFound.back": "Takaisin luetteloon",
};

const ru: Record<DictKey, string> = {
  "nav.catalog": "Каталог",
  "nav.requirements": "Требования",
  "nav.contact": "Контакты",
  "nav.primary": "Основная навигация",
  "search.label": "Поиск услуг",
  "search.placeholder": "Название, код или протокол",
  "lang.label": "Язык",
  "lang.selectTitle": "Выберите язык",
  "currency.label": "Валюта",
  "currency.selectTitle": "Выбор валюты",
  "currency.searchPh": "Поиск..",
  "currency.empty": "Страна или валюта не найдены.",

  "catalog.title": "Каталог KODTEK",
  "catalog.operational": "Удалённая установка диагностического ПО по всему миру через AnyDesk, TeamViewer, RustDesk",
  "catalog.categories": "Категории услуг",
  "catalog.empty": "По запросу «{q}» ничего не найдено.",
  "catalog.emptyCategory": "В этой категории нет услуг, подходящих под запрос.",
  "catalog.reset": "Сбросить фильтры",
  "catalog.count.one": "{n} услуга",
  "catalog.count.few": "{n} услуги",
  "catalog.count.many": "{n} услуг",
  "catalog.pageTitle": "Kodtek | Удалённая установка диагностического ПО",

  "promo.title": "Работайте как профи. Диагностируйте на уровне мастера.",
  "promo.desc": "Изучите наш каталог. Мы всегда на связи, чтобы подготовить ваш ноутбук и оборудование к диагностике.",
  "promo.cta": "Получить консультацию",

  "cat.all": "Все",
  "cat.oem-software": "Установка дилерского ПО",
  "cat.coding": "Кодирование и программирование",
  "cat.diagnostics": "Удалённая диагностика",
  "cat.interface": "Настройка адаптеров",

  "card.serviceNo": "Код услуги",
  "card.from": "от",
  "card.show": "Открыть",
  "card.quickSpecs": "Краткие характеристики",

  "spec.delivery": "Формат",
  "spec.interfaces": "Адаптеры",
  "spec.remoteTool": "Удалённый доступ",
  "spec.os": "Требования к ОС",
  "spec.duration": "Время работ",
  "spec.price": "Стоимость",
  "spec.notRequired": "Не требуется",

  "drawer.close": "Закрыть",
  "drawer.showFull": "Подробнее об услуге",

  "detail.breadcrumb": "Навигационная цепочка",
  "detail.request": "Запросить удалённую сессию",
  "detail.telegram": "Написать в Telegram",
  "detail.telegramText": "Здравствуйте. Заявка на {no} — {title}.",
  "detail.priceNote": "Фиксированная цена, подтверждается в чате до начала сессии.",
  "detail.priceNoteFrom": "Итоговая цена зависит от автомобиля и объёма работ; согласуется в чате до начала сессии.",
  "detail.requirements": "Технические требования",
  "detail.procedure": "Порядок удалённой сессии",
  "detail.scope": "Объём работ",
  "detail.included": "Входит в услугу",
  "detail.excluded": "Не входит",
  "detail.generalRequirements": "Общие требования к ноутбуку и питанию",
  "detail.unitSuffix": "за сессию",
  "detail.zoom": "Открыть фото крупнее",

  "req.os": "Операционная система",
  "req.hardware": "Железо",
  "req.disk": "Свободное место",
  "req.interfaces": "Поддерживаемые адаптеры",
  "req.protocols": "Протоколы",
  "req.remote": "Удалённый доступ",
  "req.internet": "Интернет",
  "req.power": "Питание автомобиля",
  "req.duration": "Ориентировочное время",

  "step.1.title": "Подключите адаптер и стабилизатор питания",
  "step.1.body": "Подключите адаптер к автомобилю и ноутбуку. Для кодирования и прошивки стабилизированный источник питания должен стоять на АКБ до начала сессии. Для чисто программных работ автомобиль не нужен.",
  "step.2.title": "Передайте ID удалённого доступа",
  "step.2.body": "Запустите AnyDesk, TeamViewer или RustDesk и отправьте ID и одноразовый пароль в Telegram, WhatsApp или в ЛС на MHH Auto. Ноутбук — от сети, спящий режим отключён.",
  "step.3.title": "Выполнение и проверка",
  "step.3.body": "Работа выполняется на вашем компьютере, вы остаётесь у автомобиля. Результат проверяется повторным чтением памяти неисправностей или тестовым запуском, после сессии высылается краткий протокол.",

  "modal.title": "Заявка на удалённую сессию",
  "modal.intro": "Без регистрации. Заполните поля, затем скопируйте заявку или отправьте её напрямую.",
  "modal.close": "Закрыть",
  "modal.service": "Выбранная услуга",
  "modal.vehicle": "Целевая система",
  "modal.vehiclePh": "Ноутбук с Windows 10 LTSC",
  "modal.interface": "Диагностический адаптер",
  "modal.remote": "Программа удалённого доступа",
  "modal.contact": "Контакт для связи",
  "modal.contactPh": "Telegram @ник, номер WhatsApp или ник на MHH Auto",
  "modal.notes": "Технические примечания",
  "modal.notesPh": "Коды ошибок, версии ПО, что уже пробовали",
  "modal.optional": "необязательно",
  "modal.preview": "Предпросмотр заявки",
  "modal.copy": "Скопировать заявку",
  "modal.copied": "Скопировано",
  "modal.sendTelegram": "Отправить в Telegram",
  "modal.sendWhatsapp": "Отправить в WhatsApp",
  "modal.required": "Для отправки укажите целевую систему и контакт.",

  "iface.sdConnect": "SD Connect / C4 и новее",
  "iface.none": "Другое / только ПО",

  "ticket.header": "KODTEK — ЗАЯВКА НА УДАЛЁННУЮ СЕССИЮ",
  "ticket.service": "Услуга",
  "ticket.vehicle": "Система",
  "ticket.interface": "Адаптер",
  "ticket.remote": "Доступ",
  "ticket.contact": "Контакт",
  "ticket.notes": "Примечания",
  "ticket.ref": "Ссылка",

  "unit.hours": "ч",

  "requirements.title": "Технические требования",
  "requirements.pageTitle": "Kodtek | Технические требования",
  "requirements.intro": "Действуют для любой удалённой сессии, если на странице услуги не указано иное. Проверьте эти пункты до записи на время.",
  "requirements.contents": "Разделы",
  "requirements.parameter": "Параметр",
  "requirements.value": "Требование",

  "footer.tagline": "Независимый сервис удалённых автомобильных технических работ. Не связан ни с одним автопроизводителем.",
  "footer.about": "Независимая удалённая установка дилерского ПО, диагностика и кодирование блоков для мастерских и диагностов по всему миру.",
  "footer.hours": "Пн–Сб, 14:00–23:00 UTC+5 · По всему миру",
  "footer.col.services": "Услуги",
  "footer.col.docs": "Справка",
  "footer.col.contact": "Прямая связь",
  "footer.allServices": "Весь каталог",
  "footer.workstation": "Требования к ноутбуку",
  "footer.power": "Требования к питанию",
  "footer.scheduling": "График, оплата и возврат",
  "footer.remoteTools": "Удалённый доступ",
  "footer.links": "Ссылки в подвале",

  "region.detected": "Мы определили ваш регион: {country}",
  "region.convertPrompt": "Конвертировать текущие цены в: {currency}?",
  "region.remember": "Запомнить мой выбор",
  "region.accept": "Перевести в {currency}",
  "region.keepEur": "Оставить EUR",

  "notFound.title": "Страница не найдена",
  "notFound.pageTitle": "Kodtek | Страница не найдена",
  "notFound.body": "Такой страницы нет, либо код услуги изменился.",
  "notFound.back": "Вернуться в каталог",
};

const dictionaries: Record<Locale, Record<DictKey, string>> = {
  en,
  es,
  de,
  fr,
  it,
  pt,
  fi,
  ru,
};

/* -------------------------------------------------------------------------- */
/*  Locale store (localStorage-backed, hydration-safe)                        */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = "kodtek.locale";
const LOCALE_MANUAL_KEY = "kodtek.localeManual";
const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

function readLocale(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return "en";
}

function writeLocale(next: Locale, manual: boolean) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
    if (manual) {
      window.localStorage.setItem(LOCALE_MANUAL_KEY, "1");
    }
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      memoryLocale = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerLocale = (): Locale => "en";

/* -------------------------------------------------------------------------- */
/*  Formatting helpers                                                        */
/* -------------------------------------------------------------------------- */

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

function pluralCategory(locale: Locale, n: number): "one" | "few" | "many" {
  if (locale === "ru") {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "one";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "few";
    return "many";
  }
  return n === 1 ? "one" : "many";
}

const DURATION_LOCALES: Record<Locale, string> = {
  en: "en-GB",
  es: "es-ES",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  pt: "pt-PT",
  fi: "fi-FI",
  ru: "ru-RU",
};

export interface Price {
  amount: number;
  from: boolean;
}

export interface Duration {
  /** hours */
  min: number;
  /** hours */
  max: number;
}

/* -------------------------------------------------------------------------- */
/*  Currency store                                                            */
/* -------------------------------------------------------------------------- */

const CURRENCY_STORAGE_KEY = "kodtek.currency";
const CURRENCY_COUNTRY_KEY = "kodtek.currencyCountry";
const CURRENCY_REMEMBERED_KEY = "kodtek.currencyRemembered";
const currencyListeners = new Set<() => void>();
let memoryCurrency: CurrencyCode | null = null;
let memoryCurrencyCountry: string | null = null;

function readCurrency(): CurrencyCode {
  if (memoryCurrency) return memoryCurrency;
  try {
    if (window.localStorage.getItem(CURRENCY_REMEMBERED_KEY) === "1") {
      const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (isCurrencyCode(stored)) return stored;
    }
  } catch {
    /* storage unavailable */
  }
  return "EUR";
}

function readCurrencyCountry(): string | null {
  if (memoryCurrencyCountry) return memoryCurrencyCountry;
  try {
    if (window.localStorage.getItem(CURRENCY_REMEMBERED_KEY) === "1") {
      const stored = window.localStorage.getItem(CURRENCY_COUNTRY_KEY);
      if (stored && /^[A-Z]{2}$/.test(stored)) return stored;
    }
  } catch {
    /* storage unavailable */
  }
  return null;
}

function writeCurrency(
  next: CurrencyCode,
  remember: boolean,
  countryCode?: string | null,
) {
  memoryCurrency = next;
  if (countryCode !== undefined) {
    memoryCurrencyCountry = countryCode ? countryCode.toUpperCase() : null;
  }
  try {
    if (remember) {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
      window.localStorage.setItem(CURRENCY_REMEMBERED_KEY, "1");
      if (memoryCurrencyCountry) {
        window.localStorage.setItem(CURRENCY_COUNTRY_KEY, memoryCurrencyCountry);
      } else {
        window.localStorage.removeItem(CURRENCY_COUNTRY_KEY);
      }
    }
  } catch {
    /* storage unavailable */
  }
  currencyListeners.forEach((fn) => fn());
}

function subscribeCurrency(callback: () => void) {
  currencyListeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === CURRENCY_STORAGE_KEY ||
      event.key === CURRENCY_COUNTRY_KEY ||
      event.key === CURRENCY_REMEMBERED_KEY
    ) {
      memoryCurrency = null;
      memoryCurrencyCountry = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    currencyListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerCurrency = (): CurrencyCode => "EUR";
const getServerCurrencyCountry = (): string | null => null;

/* -------------------------------------------------------------------------- */
/*  Context                                                                   */
/* -------------------------------------------------------------------------- */

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  currency: CurrencyCode;
  selectedCurrencyCountry: string | null;
  setCurrency: (
    currency: CurrencyCode,
    remember?: boolean,
    countryCode?: string | null,
  ) => void;
  detectedCountryCode: string | null;
  detectedRegion: RegionInfo | null;
  regionPromptOpen: boolean;
  acceptDetectedCurrency: (remember?: boolean) => void;
  dismissRegionPrompt: (remember?: boolean) => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
  /** Pick the active language from a Localized data string. */
  l: (value: Localized) => string;
  formatPrice: (price: Price) => string;
  formatDuration: (duration: Duration) => string;
  formatCount: (n: number) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerLocale);
  const currency = useSyncExternalStore(
    subscribeCurrency,
    readCurrency,
    getServerCurrency,
  );
  const selectedCurrencyCountry = useSyncExternalStore(
    subscribeCurrency,
    readCurrencyCountry,
    getServerCurrencyCountry,
  );
  const [detectedCountryCode, setDetectedCountryCode] = useState<string | null>(null);
  const [detectedRegion, setDetectedRegion] = useState<RegionInfo | null>(null);
  const [regionPromptOpen, setRegionPromptOpen] = useState(false);
  const [liveRates, setLiveRates] = useState<Partial<Record<CurrencyCode, number>> | null>(
    null,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Detect visitor country via IP for first-visit best-language auto-selection
  // (e.g. KZ/RU -> ru, DE -> de, ES -> es, FR -> fr, IT -> it, PT/BR -> pt, FI -> fi, others -> en)
  // and currency prompt (shown every visit unless the user checked "Remember my choice").
  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      let hasManualLocale = false;
      let hasRememberedCurrency = false;
      try {
        hasManualLocale = window.localStorage.getItem(LOCALE_MANUAL_KEY) === "1";
        hasRememberedCurrency =
          window.localStorage.getItem(CURRENCY_REMEMBERED_KEY) === "1";
      } catch {
        /* storage unavailable */
      }

      const [countryCode, rates] = await Promise.all([
        detectUserCountryCode(controller.signal),
        fetchEurRates(controller.signal),
      ]);

      if (controller.signal.aborted) return;

      if (rates) {
        setLiveRates(rates);
      }

      if (countryCode) {
        setDetectedCountryCode(countryCode);

        if (!hasManualLocale) {
          writeLocale(defaultLocaleForCountry(countryCode), false);
        }

        const region = regionForCountry(countryCode);
        if (region && region.currency !== "EUR") {
          setDetectedRegion(region);
          if (!hasRememberedCurrency) {
            setRegionPromptOpen(true);
          }
        }
      } else if (!hasManualLocale && typeof navigator !== "undefined") {
        const browserLang = navigator.language.slice(0, 2).toLowerCase();
        if (isLocale(browserLang)) {
          writeLocale(browserLang, false);
        }
      }
    };

    void run();
    return () => controller.abort();
  }, []);

  const setLocale = useCallback((next: Locale) => writeLocale(next, true), []);

  const setCurrency = useCallback(
    (next: CurrencyCode, remember = true, countryCode?: string | null) => {
      writeCurrency(next, remember, countryCode);
      setRegionPromptOpen(false);
    },
    [],
  );

  const acceptDetectedCurrency = useCallback(
    (remember = false) => {
      if (!detectedRegion) return;
      setCurrency(detectedRegion.currency, remember, detectedRegion.countryCode);
    },
    [detectedRegion, setCurrency],
  );

  const dismissRegionPrompt = useCallback((remember = false) => {
    setRegionPromptOpen(false);
    if (remember) {
      writeCurrency("EUR", true, null);
    }
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = dictionaries[locale];
    const number = new Intl.NumberFormat(DURATION_LOCALES[locale], {
      maximumFractionDigits: 1,
    });

    const t: I18nValue["t"] = (key, vars) => interpolate(dict[key], vars);

    return {
      locale,
      setLocale,
      currency,
      selectedCurrencyCountry,
      setCurrency,
      detectedCountryCode,
      detectedRegion,
      regionPromptOpen,
      acceptDetectedCurrency,
      dismissRegionPrompt,
      t,
      l: (v) => v[locale],
      formatPrice: ({ amount, from }) => {
        const figure = formatCurrencyFigure(amount, currency, locale, liveRates);
        return from ? `${dict["card.from"]} ${figure}` : figure;
      },
      formatDuration: ({ min, max }) => {
        const range =
          min === max ? number.format(min) : `${number.format(min)}–${number.format(max)}`;
        return `${range} ${dict["unit.hours"]}`;
      },
      formatCount: (n) =>
        interpolate(dict[`catalog.count.${pluralCategory(locale, n)}`], { n }),
    };
  }, [
    locale,
    setLocale,
    currency,
    selectedCurrencyCountry,
    setCurrency,
    detectedCountryCode,
    detectedRegion,
    regionPromptOpen,
    acceptDetectedCurrency,
    dismissRegionPrompt,
    liveRates,
  ]);

  return createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
