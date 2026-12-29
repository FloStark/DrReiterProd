import { defineConfig } from 'tinacms';
import { showFaq } from '../content/site.json';

const branch = process.env.GITHUB_BRANCH || process.env.HEAD || 'main';
const clientId = process.env.NEXT_PUBLIC_TINA_CLIENT_ID || 'a7f121a6-ef75-447d-bd19-ea1b25d3d4e2';

const departmentField = {
  type: 'string',
  name: 'department',
  label: 'Fachbereich (Akzentfarbe)',
  options: [
    { label: 'Allgemeinmedizin – Blau', value: 'general' },
    { label: 'Innere Medizin – Beige', value: 'internal' }
  ]
} as const;

const navigationFields = [
  { type: 'string', name: 'label', label: 'Label', required: true },
  { type: 'string', name: 'href', label: 'Link', required: true },
  departmentField,
  { type: 'string', name: 'icon', label: 'Piktogramm', options: [
    { value: '', label: 'Kein Piktogramm' },
    { value: 'medication', label: 'Tablette' },
    { value: 'calendar', label: 'Kalender' }
  ] }
] as const;

const seoFields = [
  { type: 'string', name: 'seoTitle', label: 'SEO Titel' },
  { type: 'string', name: 'seoDescription', label: 'SEO Beschreibung', ui: { component: 'textarea' } }
] as const;

function quentisUrl(name: string, label: string) {
  return {
    type: 'string', name, label, required: true,
    ui: { validate: (value?: string) => value?.trim().startsWith('https://otp.quentis.at/') ? undefined : 'Bitte den vollständigen Link von https://otp.quentis.at/ eintragen.' }
  } as const;
}

const prescriptionPracticeFields = [
  { type: 'string', name: 'name', label: 'Angezeigter Name', required: true },
  { type: 'string', name: 'specialty', label: 'Fachbereich', required: true },
  { type: 'string', name: 'qrAlt', label: 'Alternativtext des QR-Codes', required: true },
  { type: 'string', name: 'formTitle', label: 'Formulartitel für Screenreader', required: true }
] as const;

const titleAndTextFields = [
  { type: 'string', name: 'title', label: 'Titel', required: true },
  { type: 'string', name: 'text', label: 'Beschreibung', required: true, ui: { component: 'textarea' } }
] as const;

function illustratedList(name: string, label: string, options: { value: string; label: string }[]) {
  return {
    type: 'object', name, label, list: true,
    ui: { itemProps: (item) => ({ label: item.title }) },
    fields: [
      ...titleAndTextFields,
      { type: 'string', name: 'icon', label: 'Piktogramm', required: true, options }
    ]
  } as const;
}

const imagePositionOptions = [
  { label: 'Mitte', value: 'center' },
  { label: 'Oben', value: 'top' },
  { label: 'Unten', value: 'bottom' },
  { label: 'Links', value: 'left' },
  { label: 'Rechts', value: 'right' }
] as const;

const photoPositionField = {
  type: 'string',
  name: 'photoPosition',
  label: 'Profilbild-Position / Zuschnitt',
  options: imagePositionOptions
} as const;

const mapFields = [
  { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
  { type: 'string', name: 'title', label: 'Titel', required: true },
  { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
  { type: 'string', name: 'mapTitle', label: 'Karten-Titel' },
  { type: 'string', name: 'mapQuery', label: 'Google Maps Query' }
] as const;

const linkCardFields = [
  departmentField,
  { type: 'image', name: 'image', label: 'Piktogramm der Kachel' },
  { type: 'string', name: 'title', label: 'Titel', required: true },
  { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
  { type: 'string', name: 'href', label: 'Link' },
  { type: 'string', name: 'linkLabel', label: 'Link-Text' }
] as const;

const homeDoctorFields = [
  departmentField,
  { type: 'string', name: 'name', label: 'Name', required: true },
  { type: 'string', name: 'initials', label: 'Initialen', required: true },
  { type: 'string', name: 'specialty', label: 'Facharztbezeichnung', required: true },
  { type: 'image', name: 'photo', label: 'Profilfoto (Startseite und Arztprofil)' },
  photoPositionField,
  { type: 'string', name: 'href', label: 'Leistungsseite', required: true },
  { type: 'string', name: 'servicesTitle', label: 'Leistungslisten-Titel' },
  { type: 'string', name: 'services', label: 'Leistungen', list: true },
  { type: 'string', name: 'openingHours', label: 'Ordinationszeiten' },
  { type: 'string', name: 'phoneLabel', label: 'Telefonanzeige' },
  { type: 'string', name: 'phoneHref', label: 'Telefonlink' }
] as const;

const legalFields = [
  { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
  { type: 'string', name: 'heading', label: 'Überschrift', required: true },
  { type: 'string', name: 'body', label: 'Textzeilen', list: true }
] as const;

const faqPageFields = [
  { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
  ...seoFields,
  { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
  { type: 'string', name: 'heading', label: 'Überschrift', required: true },
  { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
  {
    type: 'object',
    name: 'faqs',
    label: 'Fragen und Antworten',
    list: true,
    fields: [
      { type: 'string', name: 'question', label: 'Frage', required: true },
      { type: 'string', name: 'answer', label: 'Antwort', ui: { component: 'textarea' } }
    ]
  }
] as const;

const vacationPopupFields = [
  { type: 'boolean', name: 'enabled', label: 'Popup anzeigen' },
  { type: 'datetime', name: 'endDate', label: 'Anzeigen bis inklusive' },
  { type: 'string', name: 'title', label: 'Titel' },
  {
    type: 'rich-text', name: 'message', label: 'Hinweistext',
    description: 'Text markieren und in der Leiste formatieren. Weitere Werkzeuge finden Sie unter „…“. Enter beginnt einen Absatz, Umschalt+Enter eine neue Zeile. Emojis können Sie direkt einfügen.',
    parser: { type: 'slatejson' },
    overrides: {
      toolbar: [
        'bold', 'italic', 'textColor', 'highlight', 'strikethrough', 'heading', 'ul', 'ol',
        'link', 'quote', 'hr', 'table', 'image', 'code', 'codeBlock'
      ],
      textColors: [
        { label: 'Rot', value: '#b91c1c' },
        { label: 'Blau', value: '#1d4ed8' },
        { label: 'Grün', value: '#166534' },
        { label: 'Petrol', value: '#0f6666' },
        { label: 'Violett', value: '#6b21a8' },
        { label: 'Orange', value: '#9a470c' },
        { label: 'Blaugrau', value: '#42566a' },
        { label: 'Schwarz', value: '#171717' }
      ]
    }
  }
] as const;

export default defineConfig({
  branch,
  clientId,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public'
  },
  media: {
    tina: {
      publicFolder: 'public',
      mediaRoot: 'uploads'
    }
  },
  search: {
    tina: {
      indexerToken: process.env.TINA_SEARCH_TOKEN,
      stopwordLanguages: ['de']
    }
  },
  schema: {
    collections: [
      {
        name: 'siteSettings',
        label: 'Globale Einstellungen',
        path: 'content',
        format: 'json',
        match: { include: 'site' },
        ui: { router: () => '/' },
        fields: [
          { type: 'string', name: 'siteTitle', label: 'Seitentitel', required: true },
          { type: 'string', name: 'siteUrl', label: 'Website URL', required: true },
          { type: 'string', name: 'defaultDescription', label: 'Standard SEO Beschreibung', ui: { component: 'textarea' } },
          { type: 'string', name: 'keywords', label: 'SEO Keywords', list: true },
          { type: 'image', name: 'socialImage', label: 'Standard Social Sharing Bild' },
          { type: 'string', name: 'brandLabel', label: 'Header Title', required: true },
          { type: 'image', name: 'logo', label: 'Header Logo' },
          { type: 'image', name: 'favicon', label: 'Favicon' },
          { type: 'boolean', name: 'showFaq', label: 'FAQ auf der Website anzeigen', description: 'Schaltet die FAQ-Seite, ihre Links und den Sitemap-Eintrag gemeinsam ein oder aus.' },
          { type: 'object', name: 'vacationPopup', label: 'Urlaubsvertretungs-Popup', fields: vacationPopupFields },
          { type: 'object', name: 'navigation', label: 'Navigation', list: true, fields: navigationFields }
        ]
      },
      {
        name: 'homePage',
        label: 'Seite: Startseite',
        path: 'content/pages',
        format: 'json',
        match: { include: 'home' },
        ui: { router: () => '/' },
        fields: [
          { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
          ...seoFields,
          { type: 'object', name: 'doctors', label: 'Hero Ärzte', list: true, fields: homeDoctorFields },
          {
            type: 'object',
            name: 'focusAreas',
            label: 'Leistungs-Teaser',
            fields: [
              { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
              { type: 'string', name: 'title', label: 'Titel', required: true },
              { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
              { type: 'object', name: 'cards', label: 'Karten', list: true, fields: linkCardFields }
            ]
          },
          { type: 'object', name: 'directions', label: 'Anfahrt & Karte', fields: mapFields }
        ]
      },
      {
        name: 'doctorPages',
        label: 'Arztprofile und Leistungen',
        path: 'content/doctors',
        format: 'json',
        ui: { router: ({ document }) => `/${document._sys.filename}` },
        fields: [
          { type: 'string', name: 'slug', label: 'Slug', required: true },
          departmentField,
          { type: 'string', name: 'title', label: 'Überschrift', required: true },
          ...seoFields,
          { type: 'string', name: 'subtitle', label: 'Untertitel', required: true },
          { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
          {
            type: 'object',
            name: 'sections',
            label: 'Leistungsbereiche',
            list: true,
            ui: { itemProps: (item) => ({ label: item.title }) },
            fields: [
              { type: 'string', name: 'id', label: 'HTML-ID', required: true },
              { type: 'string', name: 'short', label: 'Dachzeile', required: true },
              { type: 'string', name: 'title', label: 'Abschnittstitel', required: true },
              { type: 'string', name: 'theme', label: 'Abschnittshintergrund', options: [{ label: 'Hell', value: 'light' }, { label: 'Fachbereichsfarbe', value: 'accent' }] },
              { type: 'string', name: 'text', label: 'Beschreibung', ui: { component: 'textarea' } },
              { type: 'string', name: 'details', label: 'Ergänzender Text', description: 'Auch für längere Texte. Absätze und Zeilenumbrüche bleiben auf der Seite erhalten.', ui: { component: 'textarea' } },
              {
                type: 'object', name: 'documents', label: 'Unterlagen und Download',
                fields: [
                  { type: 'string', name: 'items', label: 'Mitzubringende Unterlagen', description: 'Ein Dokument pro Zeile. Sie können auch eine ganze Liste einfügen.', ui: { component: 'textarea' } },
                  { type: 'image', name: 'file', label: 'PDF zum Download', accept: 'pdf', description: 'Optional: PDF hochladen oder aus den Medien auswählen. Ohne Datei erscheint kein Download-Button.' },
                  { type: 'string', name: 'buttonLabel', label: 'Beschriftung des Download-Buttons', description: 'Ohne eigene Beschriftung erscheint „Dokument herunterladen (PDF)“.' }
                ]
              },
              { type: 'image', name: 'image', label: 'Piktogramm der Kachel' },
              { type: 'object', name: 'services', label: 'Aufklappbare Leistungen', list: true, ui: { itemProps: item => ({ label: item.title }) }, fields: titleAndTextFields },
              { type: 'string', name: 'guideHeading', label: 'Überschrift zum Ablauf' },
              {
                type: 'object', name: 'guideSteps', label: 'Ablauf in Schritten', list: true,
                ui: { itemProps: item => ({ label: item.title }) },
                fields: [
                  ...titleAndTextFields,
                  { type: 'string', name: 'items', label: 'Aufzählungspunkte', list: true },
                  illustratedList('accordionItems', 'Aufklappbare Punkte mit Piktogramm', [
                    { value: 'blood', label: 'Blutstropfen' },
                    { value: 'sample', label: 'Probenbecher' },
                    { value: 'test', label: 'Testkassette' },
                    { value: 'scale', label: 'Waage' },
                    { value: 'review', label: 'Stethoskop' },
                    { value: 'reports', label: 'Befund' },
                    { value: 'calendar', label: 'Kalender' }
                  ]),
                  { type: 'string', name: 'linkHref', label: 'Link zum Formular oder zur Information' },
                  { type: 'string', name: 'linkLabel', label: 'Link-Text' }
                ]
              },
              { type: 'string', name: 'linkHref', label: 'Link' },
              { type: 'string', name: 'linkLabel', label: 'Link-Text' },
              { type: 'boolean', name: 'actions', label: 'Termin/Rezept Buttons anzeigen' }
            ]
          }
        ]
      },
      {
        name: 'bookingPage',
        label: 'Seite: Terminvereinbarung',
        path: 'content/pages',
        format: 'json',
        match: { include: 'booking' },
        ui: { router: () => '/terminvereinbarung' },
        fields: [
          { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
          ...seoFields,
          { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
          { type: 'string', name: 'heading', label: 'Überschrift', required: true },
          { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
          { type: 'string', name: 'bookingJumpLabel', label: 'Sprunglink zum Terminplaner', required: true },
          { type: 'string', name: 'checklistJumpLabel', label: 'Sprunglink zur Mitbringliste', required: true },
          quentisUrl('portalUrl', 'Link zum Quentis-Terminplaner'),
          {
            type: 'object', name: 'portal', label: 'Terminplaner und rechtliche Hinweise', required: true,
            description: 'Hier bearbeiten Sie den Bereich um den Kalender. Termine und Inhalte im eingebetteten Kalender werden in Quentis gepflegt.',
            fields: [
              { type: 'string', name: 'heading', label: 'Überschrift', required: true },
              { type: 'string', name: 'notice', label: 'Datenschutzhinweis', ui: { component: 'textarea' } },
              { type: 'string', name: 'privacyLinkLabel', label: 'Linktext zum Datenschutz der Ordination', required: true },
              { type: 'string', name: 'privacyLinkHref', label: 'Link zum Datenschutz der Ordination', required: true },
              { type: 'string', name: 'specialty', label: 'Fachbereich' },
              { type: 'string', name: 'doctorName', label: 'Name der Ärztin / des Arztes', required: true },
              { type: 'string', name: 'openLabel', label: 'Linktext zum Öffnen in neuem Tab', required: true },
              { type: 'string', name: 'provider', label: 'Name des Anbieters', required: true },
              { type: 'string', name: 'viewsLabel', label: 'Ansichtsauswahl: Bezeichnung für Screenreader', required: true },
              { type: 'string', name: 'calendarLabel', label: 'Schaltfläche: Terminplaner', required: true },
              { type: 'string', name: 'calendarTitle', label: 'Kalendertitel für Screenreader', required: true },
              { type: 'string', name: 'imprintLabel', label: 'Schaltfläche: Impressum', required: true },
              quentisUrl('imprintUrl', 'Quentis-Impressum'),
              { type: 'string', name: 'privacyLabel', label: 'Schaltfläche: Datenschutz', required: true },
              quentisUrl('privacyUrl', 'Quentis-Datenschutz'),
              { type: 'string', name: 'unavailableText', label: 'Hinweis bei fehlendem Kalenderlink', required: true }
            ]
          },
          {
            type: 'object', name: 'contact', label: 'Persönliche Terminvereinbarung', required: true,
            fields: [
              { type: 'string', name: 'text', label: 'Hinweistext' },
              { type: 'string', name: 'linkLabel', label: 'Linktext', required: true },
              { type: 'string', name: 'href', label: 'Kontaktlink', required: true }
            ]
          },
          { type: 'string', name: 'guideHeading', label: 'Überschrift der Anleitung' },
          illustratedList('guideSteps', 'Buchungsschritte', [
            { value: 'request', label: 'Terminplaner öffnen' },
            { value: 'calendar', label: 'Kalender' },
            { value: 'confirm', label: 'Bestätigung' }
          ]),
          { type: 'string', name: 'checklistHeading', label: 'Überschrift der Mitbringliste' },
          illustratedList('checklist', 'Zum Termin mitbringen', [
            { value: 'card', label: 'e-card' },
            { value: 'reports', label: 'Befunde' },
            { value: 'medication', label: 'Medikamente' },
            { value: 'referral', label: 'Überweisung' }
          ])
        ]
      },
      {
        name: 'faqPage',
        label: 'Seite: FAQ',
        path: 'content/pages',
        format: 'json',
        match: { include: 'faq' },
        ui: { router: () => showFaq ? '/faq' : undefined },
        fields: faqPageFields
      },
      {
        name: 'prescriptionsPage',
        label: 'Seite: Rezeptbestellung',
        path: 'content/pages',
        format: 'json',
        match: { include: 'prescriptions' },
        ui: { router: () => '/rezeptbestellung' },
        fields: [
          { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
          ...seoFields,
          { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
          { type: 'string', name: 'heading', label: 'Überschrift', required: true },
          { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
          { type: 'string', name: 'guideHeading', label: 'Überschrift der Anleitung' },
          illustratedList('guideSteps', 'Anleitungsschritte', [
            { value: 'scan', label: 'QR-Code' },
            { value: 'request', label: 'Online-Anforderung' },
            { value: 'prescription', label: 'Verordnung' },
            { value: 'review', label: 'Ärztliche Prüfung' },
            { value: 'calendar', label: 'Kalender' }
          ]),
          { type: 'string', name: 'jumpLabel', label: 'Sprunglink zur Bestellung', required: true },
          {
            type: 'object', name: 'mobilePanel', label: 'QR-Bereich (Desktop)', required: true,
            fields: [
              { type: 'string', name: 'heading', label: 'Überschrift', required: true },
              { type: 'string', name: 'text', label: 'Anleitung zum Scannen', ui: { component: 'textarea' } }
            ]
          },
          {
            type: 'object', name: 'order', label: 'Bestellbereich, Links und Schaltflächen', required: true,
            fields: [
              { type: 'string', name: 'heading', label: 'Überschrift', required: true },
              { type: 'string', name: 'text', label: 'Einleitung und Datenschutzhinweis', ui: { component: 'textarea' } },
              { type: 'string', name: 'providerPrivacyLabel', label: 'Datenschutzlink Rezeptblock', required: true },
              { type: 'string', name: 'practicePrivacyLabel', label: 'Datenschutzlink Ordination', required: true },
              { type: 'string', name: 'loadLabel', label: 'Schaltfläche: Formular laden', required: true },
              { type: 'string', name: 'closeLabel', label: 'Schaltfläche: Formular schließen', required: true },
              { type: 'string', name: 'directLinkLabel', label: 'Direktlink zum Bestellformular', required: true },
              { type: 'string', name: 'noScriptText', label: 'Hinweis ohne JavaScript', ui: { component: 'textarea' } }
            ]
          },
          { type: 'object', name: 'generalPractice', label: 'Bestellzugang Dr. Sigrid Reiter', required: true, fields: prescriptionPracticeFields },
          { type: 'object', name: 'internalPractice', label: 'Bestellzugang Dr. Lukas Reiter', required: true, fields: prescriptionPracticeFields },
          { type: 'string', name: 'notesLabel', label: 'Bezeichnung des Hinweisbereichs für Screenreader' },
          {
            type: 'object', name: 'notes', label: 'Hinweise unter den Formularen', list: true,
            fields: [
              { type: 'string', name: 'title', label: 'Titel', required: true },
              { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } }
            ]
          },
          { type: 'string', name: 'consultationNote', label: 'Hinweis zum ärztlichen Gespräch', ui: { component: 'textarea' } }
        ]
      },
      {
        name: 'contactPage',
        label: 'Seite: Kontakt',
        path: 'content/pages',
        format: 'json',
        match: { include: 'contact' },
        ui: { router: () => '/kontakt' },
        fields: [
          { type: 'string', name: 'title', label: 'Meta-Titel', required: true },
          ...seoFields,
          { type: 'string', name: 'eyebrow', label: 'Eyebrow' },
          { type: 'string', name: 'heading', label: 'Überschrift', required: true },
          { type: 'string', name: 'addressLines', label: 'Adresszeilen', list: true },
          { type: 'string', name: 'intro', label: 'Einleitung', ui: { component: 'textarea' } },
          { type: 'image', name: 'photo', label: 'Praxisfoto' },
          { type: 'string', name: 'photoAlt', label: 'Alternativtext zum Praxisfoto' },
          { type: 'string', name: 'phoneLabel', label: 'Telefonanzeige' },
          { type: 'string', name: 'phoneHref', label: 'Telefonlink' },
          { type: 'string', name: 'email', label: 'E-Mail' },
          {
            type: 'object', name: 'onlineServices', label: 'Verlinkte Online-Angebote', list: true,
            ui: { itemProps: (item) => ({ label: item.title }) },
            fields: [
              { type: 'string', name: 'title', label: 'Linktitel', required: true },
              { type: 'string', name: 'text', label: 'Beschreibung' },
              { type: 'string', name: 'href', label: 'Linkziel', required: true },
              { type: 'string', name: 'icon', label: 'Piktogramm', options: [{ value: 'calendar', label: 'Kalender' }, { value: 'medication', label: 'Tablette' }] }
            ]
          },
          {
            type: 'object',
            name: 'access',
            label: 'Anfahrt & Parken',
            fields: [
              { type: 'string', name: 'title', label: 'Titel' },
              { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
              { type: 'string', name: 'items', label: 'Hinweise', list: true }
            ]
          },
          { type: 'string', name: 'mapTitle', label: 'Karten-Titel' },
          { type: 'string', name: 'mapQuery', label: 'Google Maps Query' }
        ]
      },
      {
        name: 'legalPages',
        label: 'Seiten: Rechtliches',
        path: 'content/pages',
        format: 'json',
        match: { include: '{impressum,datenschutz}' },
        ui: { router: ({ document }) => `/${document._sys.filename}` },
        fields: [...seoFields, ...legalFields]
      }
    ]
  }
});
