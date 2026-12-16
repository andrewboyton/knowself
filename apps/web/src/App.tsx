import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components";
import { IndustryDetailPage, IndustryHubPage } from "./industryPages";
import {
  AboutPage,
  ContactPage,
  HomePage,
  HowItWorksPage,
  InvestorsPage,
  NewsPage,
  NotFoundPage,
  OrganisationsPage,
  PrivacyDataPage,
  RegisterPage,
  RoadmapPage,
  WhoItsForPage,
  WhySelfPage,
} from "./pages";

/** knowself.co.uk – structure from `claude/website-structure-from-pitch-v23.md`. */
export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why-self" element={<WhySelfPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/who-its-for" element={<WhoItsForPage />} />
          <Route path="/organisations" element={<OrganisationsPage />} />
          <Route path="/organisations/sport" element={<IndustryHubPage id="sport" />} />
          <Route path="/organisations/sport/:slug" element={<IndustryDetailPage id="sport" />} />
          <Route path="/organisations/defence-and-security" element={<IndustryHubPage id="defence" />} />
          <Route path="/organisations/defence-and-security/:slug" element={<IndustryDetailPage id="defence" />} />
          <Route path="/privacy-and-data" element={<PrivacyDataPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/investors" element={<InvestorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
