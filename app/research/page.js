"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Filters from "@/components/ResearchFilter";
import Link from "next/link";
import { mypublications } from "@/constants/publications";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import useHeaderOffset from "@/hook/useHeaderOffset";

//SEO
import SEO from "@/components/SEOWrapper";
import StructuredData from "@/components/StructuredData";

//metadata for SEO
import { getPageMetadata } from "@/constants/metadata";
import { researchPageSchema } from "@/constants/schemas";


export default function Research() {
  const headerOffset = useHeaderOffset();

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [state, setState] = useState({
    papers: mypublications,
    search: "",
    year: undefined,
    type: undefined,
    papersToShow: 6, // Number of papers to show initially
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const syncFilters = () => {
      const params = new URLSearchParams(window.location.search);
      setState((prevState) => ({
        ...prevState,
        year: params.get("year") || undefined,
        type: params.get("type") || undefined,
      }));
    };

    syncFilters();
    window.addEventListener("popstate", syncFilters);
    return () => window.removeEventListener("popstate", syncFilters);
  }, []);

  const { papers, search, year, type, papersToShow } = state;
  const metadata = getPageMetadata('research', currentLang);

  const updateFilter = (name, value) => {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set(name, value);
    } else {
      url.searchParams.delete(name);
    }
    if (url.href !== window.location.href) {
      window.history.pushState(null, "", url);
    }
    setState((prevState) => ({ ...prevState, [name]: value }));
  };

  let papersFiltered = papers.filter((paper) => {
    return (
      (!search ||
        search
          .toLowerCase()
          .replace(new RegExp(/\s/g), "")
          .replace(new RegExp(/[àáâãäå]/g), "a")
          .replace(new RegExp(/æ/g), "ae")
          .replace(new RegExp(/ç/g), "c")
          .replace(new RegExp(/[èéêë]/g), "e")
          .replace(new RegExp(/[ìíîï]/g), "i")
          .replace(new RegExp(/ñ/g), "n")
          .replace(new RegExp(/[òóôõö]/g), "o")
          .replace(new RegExp(/œ/g), "oe")
          .replace(new RegExp(/[ùúûü]/g), "u")
          .replace(new RegExp(/[ýÿ]/g), "y")
          .replace(new RegExp(/\W/g), "")
          .split(" ")
          .every((item) =>
            paper.content
              .toLowerCase()
              .replace(new RegExp(/\s/g), "")
              .replace(new RegExp(/[àáâãäå]/g), "a")
              .replace(new RegExp(/æ/g), "ae")
              .replace(new RegExp(/ç/g), "c")
              .replace(new RegExp(/[èéêë]/g), "e")
              .replace(new RegExp(/[ìíîï]/g), "i")
              .replace(new RegExp(/ñ/g), "n")
              .replace(new RegExp(/[òóôõö]/g), "o")
              .replace(new RegExp(/œ/g), "oe")
              .replace(new RegExp(/[ùúûü]/g), "u")
              .replace(new RegExp(/[ýÿ]/g), "y")
              .replace(new RegExp(/\W/g), "")
              .includes(item)
          )) &&
      (!year ||
        (paper.date && paper.date[0] && paper.date[0].toString() === year)) &&
      (!type || (paper.type && paper.type === type))
    );
  });

  const handleLoadMore = () => {
    setState((prevState) => ({
      ...prevState,
      papersToShow: prevState.papersToShow + 3,
    }));
  };

  return (

      <div className={"research page_"+ currentLang}>
        
          <SEO 
                title={metadata.title}
                description={metadata.description}
                keywords={metadata.keywords}
              />
              <StructuredData data={researchPageSchema} />
              <Header route={"/research"} />
        <main  style={{ paddingTop: `${headerOffset}px` }}>
        <div className="banner px-4 sm:px-8 md:px-14 md:py-2 lg:px-24 lg:py-4 xl:px-28 xl:py-4 2xl:px-32 2xl:py-6" id="banner-publications">
        
        <h2>{t('publications.title')}</h2>
        </div>
         
          <section className="research lg:mx-36 md:mx-14 sm:mx-14 mx-12 lg:my-12 md:my-8 sm:my-14 my-12 xl:mx-44 2xl:mx-60">
            <div className=" text-slate-700 pb-16">
         <p>{t('publications.description')}</p>
         </div>
            <Filters
              search={search}
              year={year}
              type={type}
              papers={papers}
              changeSearch={(search) => setState((prevState) => ({ ...prevState, search }))}
              changeYear={(year) => updateFilter("year", year)}
              changeType={(type) => updateFilter("type", type)}
              results={
                papersFiltered instanceof Array ? papersFiltered.length : 0
              }
            />
            <div className="papers">
              {papersFiltered
                .slice(0, papersToShow)
                .map(({ date, doi, author, title, journal }, ind) => {
                  return (
                    <div key={ind} className="paper">
                      <div className="paper_main">
                        <div className="paper_date">
                          <span>
                            <p className="year">{date ? date[0] : ""}</p>
                          </span>
                        </div>
                        <div className="paper_content">
                          <div className="paper_title">
                            <h4>{title}</h4>
                          </div>
                          <div className="paper_subtitle">
                            <p>{author}. {journal}</p>
                          </div>                          
                        </div>
                      </div>
                      {doi ? (
                        <button className="paper_link text-nowrap">
                          <Link rel="noopener noreferrer" target="_blank" href={doi}>
                            <span>{t('publications.button')}</span>
                            <FontAwesomeIcon icon={faArrowRight} />
                          </Link>
                        </button>
                      ) : null}
                    </div>
                  );
                })}
            </div>
            <div className="load_more">
              {papersFiltered.length > papersToShow && (
                <button onClick={handleLoadMore}>{t('publications.button2')}</button>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
  

  );
}
