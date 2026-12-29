import { Fragment } from "react";
import { ContactBand } from "../components/ContactBand";
import { HomeBrand } from "../components/home/HomeBrand";
import { HomeExpertise } from "../components/home/HomeExpertise";
import { HomeHero } from "../components/home/HomeHero";
import { HomePatents } from "../components/home/HomePatents";
import { HomeProfile } from "../components/home/HomeProfile";
import { HomeWorks } from "../components/home/HomeWorks";

export function HomePage() {
  return (
    <Fragment>
      <HomeHero />
      <HomeExpertise />
      <HomeWorks />
      <HomeBrand />
      <HomePatents />
      <HomeProfile />
      <ContactBand />
    </Fragment>
  );
}
