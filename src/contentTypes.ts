import type { Content } from "./i18n";

export type PageMetaItem = {
  label: string;
  value: string;
};

export type WorkItem = Content["worksPage"]["works"][number];
export type CaseStudy = Content["casesPage"]["cases"][number];
export type CaseLabels = Content["casesPage"]["detail"];
export type CaseOriginContent = Content["casesPage"]["origin"];
export type TrackContent = Content["experiencePage"]["track"];
export type PatentCaseCopy = Content["patentsPage"]["cases"][number];
