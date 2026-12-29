export function gql(strings, ...args) {
  let str = "";
  strings.forEach((string, i) => {
    str += string + (args[i] || "");
  });
  return str;
}
export const SiteSettingsPartsFragmentDoc = gql`
    fragment SiteSettingsParts on SiteSettings {
  __typename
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
    __typename
    enabled
    endDate
    title
    message
  }
  navigation {
    __typename
    label
    href
    department
    icon
  }
}
    `;
export const HomePagePartsFragmentDoc = gql`
    fragment HomePageParts on HomePage {
  __typename
  title
  seoTitle
  seoDescription
  doctors {
    __typename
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
    __typename
    eyebrow
    title
    text
    cards {
      __typename
      department
      image
      title
      text
      href
      linkLabel
    }
  }
  directions {
    __typename
    eyebrow
    title
    text
    mapTitle
    mapQuery
  }
}
    `;
export const DoctorPagesPartsFragmentDoc = gql`
    fragment DoctorPagesParts on DoctorPages {
  __typename
  slug
  department
  title
  seoTitle
  seoDescription
  subtitle
  intro
  sections {
    __typename
    id
    short
    title
    theme
    text
    details
    documents {
      __typename
      items
      file
      buttonLabel
    }
    image
    services {
      __typename
      title
      text
    }
    guideHeading
    guideSteps {
      __typename
      title
      text
      items
      accordionItems {
        __typename
        title
        text
        icon
      }
      linkHref
      linkLabel
    }
    linkHref
    linkLabel
    actions
  }
}
    `;
export const BookingPagePartsFragmentDoc = gql`
    fragment BookingPageParts on BookingPage {
  __typename
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  bookingJumpLabel
  checklistJumpLabel
  portalUrl
  portal {
    __typename
    heading
    notice
    privacyLinkLabel
    privacyLinkHref
    specialty
    doctorName
    openLabel
    provider
    viewsLabel
    calendarLabel
    calendarTitle
    imprintLabel
    imprintUrl
    privacyLabel
    privacyUrl
    unavailableText
  }
  contact {
    __typename
    text
    linkLabel
    href
  }
  guideHeading
  guideSteps {
    __typename
    title
    text
    icon
  }
  checklistHeading
  checklist {
    __typename
    title
    text
    icon
  }
}
    `;
export const FaqPagePartsFragmentDoc = gql`
    fragment FaqPageParts on FaqPage {
  __typename
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  faqs {
    __typename
    question
    answer
  }
}
    `;
export const PrescriptionsPagePartsFragmentDoc = gql`
    fragment PrescriptionsPageParts on PrescriptionsPage {
  __typename
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  intro
  guideHeading
  guideSteps {
    __typename
    title
    text
    icon
  }
  jumpLabel
  mobilePanel {
    __typename
    heading
    text
  }
  order {
    __typename
    heading
    text
    providerPrivacyLabel
    practicePrivacyLabel
    loadLabel
    closeLabel
    directLinkLabel
    noScriptText
  }
  generalPractice {
    __typename
    name
    specialty
    qrAlt
    formTitle
  }
  internalPractice {
    __typename
    name
    specialty
    qrAlt
    formTitle
  }
  notesLabel
  notes {
    __typename
    title
    text
  }
  consultationNote
}
    `;
export const ContactPagePartsFragmentDoc = gql`
    fragment ContactPageParts on ContactPage {
  __typename
  title
  seoTitle
  seoDescription
  eyebrow
  heading
  addressLines
  intro
  photo
  photoAlt
  phoneLabel
  phoneHref
  email
  onlineServices {
    __typename
    title
    text
    href
    icon
  }
  access {
    __typename
    title
    text
    items
  }
  mapTitle
  mapQuery
}
    `;
export const LegalPagesPartsFragmentDoc = gql`
    fragment LegalPagesParts on LegalPages {
  __typename
  seoTitle
  seoDescription
  title
  heading
  body
}
    `;
export const SiteSettingsDocument = gql`
    query siteSettings($relativePath: String!) {
  siteSettings(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...SiteSettingsParts
  }
}
    ${SiteSettingsPartsFragmentDoc}`;
export const SiteSettingsConnectionDocument = gql`
    query siteSettingsConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: SiteSettingsFilter) {
  siteSettingsConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...SiteSettingsParts
      }
    }
  }
}
    ${SiteSettingsPartsFragmentDoc}`;
export const HomePageDocument = gql`
    query homePage($relativePath: String!) {
  homePage(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...HomePageParts
  }
}
    ${HomePagePartsFragmentDoc}`;
export const HomePageConnectionDocument = gql`
    query homePageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: HomePageFilter) {
  homePageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...HomePageParts
      }
    }
  }
}
    ${HomePagePartsFragmentDoc}`;
export const DoctorPagesDocument = gql`
    query doctorPages($relativePath: String!) {
  doctorPages(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...DoctorPagesParts
  }
}
    ${DoctorPagesPartsFragmentDoc}`;
export const DoctorPagesConnectionDocument = gql`
    query doctorPagesConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: DoctorPagesFilter) {
  doctorPagesConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...DoctorPagesParts
      }
    }
  }
}
    ${DoctorPagesPartsFragmentDoc}`;
export const BookingPageDocument = gql`
    query bookingPage($relativePath: String!) {
  bookingPage(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...BookingPageParts
  }
}
    ${BookingPagePartsFragmentDoc}`;
export const BookingPageConnectionDocument = gql`
    query bookingPageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: BookingPageFilter) {
  bookingPageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...BookingPageParts
      }
    }
  }
}
    ${BookingPagePartsFragmentDoc}`;
export const FaqPageDocument = gql`
    query faqPage($relativePath: String!) {
  faqPage(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...FaqPageParts
  }
}
    ${FaqPagePartsFragmentDoc}`;
export const FaqPageConnectionDocument = gql`
    query faqPageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: FaqPageFilter) {
  faqPageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...FaqPageParts
      }
    }
  }
}
    ${FaqPagePartsFragmentDoc}`;
export const PrescriptionsPageDocument = gql`
    query prescriptionsPage($relativePath: String!) {
  prescriptionsPage(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...PrescriptionsPageParts
  }
}
    ${PrescriptionsPagePartsFragmentDoc}`;
export const PrescriptionsPageConnectionDocument = gql`
    query prescriptionsPageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: PrescriptionsPageFilter) {
  prescriptionsPageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...PrescriptionsPageParts
      }
    }
  }
}
    ${PrescriptionsPagePartsFragmentDoc}`;
export const ContactPageDocument = gql`
    query contactPage($relativePath: String!) {
  contactPage(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...ContactPageParts
  }
}
    ${ContactPagePartsFragmentDoc}`;
export const ContactPageConnectionDocument = gql`
    query contactPageConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: ContactPageFilter) {
  contactPageConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...ContactPageParts
      }
    }
  }
}
    ${ContactPagePartsFragmentDoc}`;
export const LegalPagesDocument = gql`
    query legalPages($relativePath: String!) {
  legalPages(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...LegalPagesParts
  }
}
    ${LegalPagesPartsFragmentDoc}`;
export const LegalPagesConnectionDocument = gql`
    query legalPagesConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: LegalPagesFilter) {
  legalPagesConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...LegalPagesParts
      }
    }
  }
}
    ${LegalPagesPartsFragmentDoc}`;
export function getSdk(requester) {
  return {
    siteSettings(variables, options) {
      return requester(SiteSettingsDocument, variables, options);
    },
    siteSettingsConnection(variables, options) {
      return requester(SiteSettingsConnectionDocument, variables, options);
    },
    homePage(variables, options) {
      return requester(HomePageDocument, variables, options);
    },
    homePageConnection(variables, options) {
      return requester(HomePageConnectionDocument, variables, options);
    },
    doctorPages(variables, options) {
      return requester(DoctorPagesDocument, variables, options);
    },
    doctorPagesConnection(variables, options) {
      return requester(DoctorPagesConnectionDocument, variables, options);
    },
    bookingPage(variables, options) {
      return requester(BookingPageDocument, variables, options);
    },
    bookingPageConnection(variables, options) {
      return requester(BookingPageConnectionDocument, variables, options);
    },
    faqPage(variables, options) {
      return requester(FaqPageDocument, variables, options);
    },
    faqPageConnection(variables, options) {
      return requester(FaqPageConnectionDocument, variables, options);
    },
    prescriptionsPage(variables, options) {
      return requester(PrescriptionsPageDocument, variables, options);
    },
    prescriptionsPageConnection(variables, options) {
      return requester(PrescriptionsPageConnectionDocument, variables, options);
    },
    contactPage(variables, options) {
      return requester(ContactPageDocument, variables, options);
    },
    contactPageConnection(variables, options) {
      return requester(ContactPageConnectionDocument, variables, options);
    },
    legalPages(variables, options) {
      return requester(LegalPagesDocument, variables, options);
    },
    legalPagesConnection(variables, options) {
      return requester(LegalPagesConnectionDocument, variables, options);
    }
  };
}
import { createClient } from "tinacms/dist/client";
const generateRequester = (client) => {
  const requester = async (doc, vars, options) => {
    let url = client.apiUrl;
    if (options?.branch) {
      const index = client.apiUrl.lastIndexOf("/");
      url = client.apiUrl.substring(0, index + 1) + options.branch;
    }
    const data = await client.request({
      query: doc,
      variables: vars,
      url
    }, options);
    return { data: data?.data, errors: data?.errors, query: doc, variables: vars || {} };
  };
  return requester;
};
export const ExperimentalGetTinaClient = () => getSdk(
  generateRequester(
    createClient({
      url: "https://content.tinajs.io/4.1/content/a7f121a6-ef75-447d-bd19-ea1b25d3d4e2/github/main",
      queries
    })
  )
);
export const queries = (client) => {
  const requester = generateRequester(client);
  return getSdk(requester);
};
