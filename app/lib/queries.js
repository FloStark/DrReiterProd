export const siteFields = `
  siteTitle
  siteUrl
  defaultDescription
  keywords
  socialImage
  brandLabel
  logo
  favicon
  showFaq
  vacationPopup {
    enabled
    endDate
    title
    lines { segments { text bold red } }
  }
  navigation { label href department children { label href } }
`;

export const homeFields = `
  title
  seoTitle
  seoDescription
  doctors {
    department
    name
    initials
    specialty
    photo
    photoPosition
    href
    servicesTitle
    services
    openingHours
    phoneLabel
    phoneHref
  }
  focusAreas {
    eyebrow
    title
    text
    cards { title text href linkLabel department }
  }
  directions {
    eyebrow
    title
    text
    mapTitle
    mapQuery
  }
`;

export const doctorFields = `
  department
  slug
  title
  seoTitle
  seoDescription
  subtitle
  intro
  portrait
  photoPosition
  marginArt { upperLeft upperRight lowerLeft lowerRight }
  credentials
  sections {
    id
    short
    title
    theme
    text
    details
    image
    imagePosition
    services
    linkHref
    linkLabel
    actions
  }
`;

export const bookingFields = `
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  portalUrl
  guideHeading
  guideSteps { icon title text }
  checklistHeading
  checklist { icon title text }
`;

export const prescriptionsFields = `
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  jumpLabel
  guideHeading
  guideSteps { icon title text }
  mobilePanel { heading text }
  order { heading text providerPrivacyLabel practicePrivacyLabel loadLabel closeLabel directLinkLabel noScriptText }
  generalPractice { name specialty qrAlt formTitle }
  internalPractice { name specialty qrAlt formTitle }
  notesLabel
  notes { title text }
  consultationNote
`;

export const contactFields = `
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  addressLines
  phoneLabel
  phoneHref
  email
  access { title text items }
  mapTitle
  mapQuery
`;

export const infoFields = `
  department
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  marginArt { upperLeft upperRight lowerLeft lowerRight }
  sections { title text image imageAlt imagePosition icon items href linkLabel department }
`;

export const faqFields = `
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  faqs { question answer }
`;

export const legalFields = `
  title
  seoTitle
  seoDescription
  heading
  body
`;

export const homeQuery = `query homePage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  homePage(relativePath: $pagePath) { ${homeFields} }
}`;

export const doctorQuery = `query doctorPages($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  doctorPages(relativePath: $pagePath) { ${doctorFields} }
}`;

export const bookingQuery = `query bookingPage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  bookingPage(relativePath: $pagePath) { ${bookingFields} }
}`;

export const prescriptionsQuery = `query prescriptionsPage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  prescriptionsPage(relativePath: $pagePath) { ${prescriptionsFields} }
}`;

export const contactQuery = `query contactPage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  contactPage(relativePath: $pagePath) { ${contactFields} }
}`;

export const infoQuery = `query infoPages($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  infoPages(relativePath: $pagePath) { ${infoFields} }
}`;

export const faqQuery = `query faqPage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  faqPage(relativePath: $pagePath) { ${faqFields} }
}`;

export const legalQuery = `query legalPages($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  legalPages(relativePath: $pagePath) { ${legalFields} }
}`;

export const variablesFor = (pagePath) => ({ sitePath: 'site.json', pagePath });
