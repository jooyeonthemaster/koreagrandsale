export type SiteConfig = typeof siteConfig

export const siteConfig = {
  name: "Korea Grand Sale 2026",
  description:
    "K-FOOD · K-POP · K-BEAUTY · K-HERITAGE · K-WELLNESS 제안형 체험 서비스",
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    { title: "K-FOOD", href: "/kfood" },
    { title: "K-POP", href: "/kpop" },
    { title: "K-BEAUTY", href: "/kbeauty" },
    { title: "K-HERITAGE", href: "/kheritage" },
    { title: "K-WELLNESS", href: "/kwellness" },
  ],
  links: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    docs: "https://koreagrandsale.or.kr",
  },
}
