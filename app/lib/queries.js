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
    message
  }
  navigation { label href department icon }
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
    cards { title text image href linkLabel department }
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
  sections {
    id
    short
    title
    theme
    text
    details
    documents { items file buttonLabel }
    image
    services { title text }
    guideHeading
    guideSteps { title text items accordionItems { title text icon } linkHref linkLabel }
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
  bookingJumpLabel
  checklistJumpLabel
  portal {
    heading notice privacyLinkLabel privacyLinkHref specialty doctorName openLabel provider viewsLabel
    calendarLabel calendarTitle imprintLabel imprintUrl privacyLabel privacyUrl unavailableText
  }
  contact { text linkLabel href }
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
  intro
  photo
  photoAlt
  addressLines
  phoneLabel
  phoneHref
  email
  onlineServices { title text icon href }
  access { title text items }
  mapTitle
  mapQuery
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
  homePage(relativePath: "home.json") { doctors { href name initials photo photoPosition } }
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

export const faqQuery = `query faqPage($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  faqPage(relativePath: $pagePath) { ${faqFields} }
}`;

export const legalQuery = `query legalPages($sitePath: String!, $pagePath: String!) {
  siteSettings(relativePath: $sitePath) { ${siteFields} }
  legalPages(relativePath: $pagePath) { ${legalFields} }
}`;

export const variablesFor = (pagePath) => ({ sitePath: 'site.json', pagePath });
