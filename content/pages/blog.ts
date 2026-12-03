// Blog page content. These defaults are what the site shows until the page is
// edited in the admin panel (Pages → Blog). Articles are under Content → Blog Posts.
export const BLOG_DEFAULTS = {
  seo: {
    title: "Healthcare Hiring & Career Insights Blog | KeRaeva",
    description: "News and insights from KeRaeva on healthcare hiring, staffing and the healthcare workforce in Canada.",
  },
  // Title area at the top of the page. {count} and {date} are filled in automatically.
  pageHeader: {
    title: "Our Blog",
    breadcrumb: "Our Blog",
    eyebrow: "KeRaeva Insights",
    intro: "Practical guides and insights on healthcare hiring, urgent staffing and building a healthcare career in Canada.",
    articlesLabel: "{count} articles",
    topicsCountLabel: "{count} topics",
    updatedLabel: "Updated {date}",
    topicsHeading: "Explore by topic",
    browseLabel: "Browse all articles",
  },
  noArticles: {
    heading: "Articles Are **On the Way**",
    body: "We're preparing practical guides on healthcare hiring, urgent staffing and building a career in Canadian healthcare. Subscribe below to hear when the first articles are published.",
  },
  // Article list (search, topics, load more)
  list: {
    featuredLabel: "Featured",
    allTopicsLabel: "All topics",
    searchPlaceholder: "Search articles",
    readLabel: "Read article",
    loadMoreLabel: "Load more articles",
    showingLabel: "Showing {shown} of {total} articles",
    noResults: "No articles match that search. Try another word or topic.",
  },
  // Each article page (Content → Blog Posts → any post)
  article: {
    backLabel: "All articles",
    readingTimeLabel: "{minutes} min read",
    shareLabel: "Share this article",
    copyLinkLabel: "Copy link",
    copiedLabel: "Link copied",
    cta: {
      show: true,
      heading: "Hiring Healthcare Staff?\nLet's **Talk**",
      body: "See how KeRaeva helps healthcare organizations across Canada hire faster and fill urgent shifts.",
      primaryButton: { label: "Request a Demo", link: "#request-demo" },
      secondaryButton: { label: "Get the App", link: "#get-app" },
    },
    moreHeading: "Keep **Reading**",
    onThisPageLabel: "On this page",
    topicsLabel: "Topics",
    aboutAuthorLabel: "About the author",
    authorBio: "KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada.",
    // Shown at the end of every article. Leave empty to hide.
    disclaimer: "This article is general information only. It is not legal, medical, financial or professional advice. For advice about your own situation, please speak to a qualified professional.",
    previousLabel: "Previous article",
    nextLabel: "Next article",
  },
};
