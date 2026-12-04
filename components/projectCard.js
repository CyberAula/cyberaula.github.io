"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { myProjectCards } from "@/constants/projectsCards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";


const getProjectYears = (date) => {
  const [start, end = start] = date.split("-").map(Number);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
};

const projectYears = [...new Set(myProjectCards.flatMap((card) => getProjectYears(card.date)))]
  .sort((a, b) => b - a);

const readFilters = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    category: (params.get("category") ?? "all").toLowerCase(),
    year: params.get("year") ?? "all",
  };
};

export default function ProjectCards() {
  const [{ category: selectedCategory, year: selectedYear }, setFilters] = useState({
    category: "all",
    year: "all",
  });
  const [expandedDescriptions, setExpandedDescriptions] = useState({});
  const { t } = useTranslation();

  useEffect(() => {
    const syncFilters = () => setFilters(readFilters());
    syncFilters();
    window.addEventListener("popstate", syncFilters);
    return () => window.removeEventListener("popstate", syncFilters);
  }, []);

  const updateFilter = (name, value) => {
    const url = new URL(window.location.href);
    if (value === "all") {
      url.searchParams.delete(name);
    } else {
      url.searchParams.set(name, value);
    }
    if (url.href !== window.location.href) {
      window.history.pushState(null, "", url);
    }
    setFilters(readFilters());
  };

  const invalidFilters =
    !["all", "european", "pie", "other"].includes(selectedCategory) ||
    (selectedYear !== "all" && !/^\d{4}$/.test(selectedYear));

  const projectCards = myProjectCards.filter(
    (card) =>
      !invalidFilters &&
      (selectedCategory === "all" || card.category.toLowerCase() === selectedCategory) &&
      (selectedYear === "all" || getProjectYears(card.date).includes(Number(selectedYear)))
  );

  return (
    <div>
      <div className="filter_options flex">
        <button
          className={`button_filter ${selectedCategory === "all" ? "selected" : ""}`}
          onClick={() => updateFilter("category", "all")}
        >
          {t("projects.filterTitle1")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "european" ? "selected" : ""}`}
          onClick={() => updateFilter("category", "european")}
        >
          {t("projects.filterTitle3")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "pie" ? "selected" : ""}`}
          onClick={() => updateFilter("category", "pie")}
        >
          {t("projects.filterTitle2")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "other" ? "selected" : ""}`}
          onClick={() => updateFilter("category", "other")}
        >
          {t("projects.filterTitle4")}
        </button>
      </div>
      <div className="project_year_filter">
        <label htmlFor="project-year">{t("projects.filterYear")}</label>
        <select
          id="project-year"
          value={selectedYear}
          onChange={(event) => updateFilter("year", event.target.value)}
        >
          <option value="all">{t("projects.allYears")}</option>
          {selectedYear !== "all" && !projectYears.some((year) => String(year) === selectedYear) && (
            <option value={selectedYear}>{selectedYear || t("projects.invalidYear")}</option>
          )}
          {projectYears.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>
      {projectCards.length === 0 && (
        <p className="project_no_results" role="status">
          {t(invalidFilters ? "projects.invalidFilters" : "projects.noResults")}
        </p>
      )}
      <div className="project_cards my-4 sm:my-6 lg:my-10 sm:grid sm:grid-cols-2 sm:gap-4">
        {projectCards.map((card, index) => {
          const { date, route, title, subtitle, tags } = card;
          const isDescriptionExpanded = Boolean(expandedDescriptions[route]);
          const descriptionId = `project-description-${index}`;

          return (
            <div
              key={route}
              className="project_card mb-4 sm:mb-0 p-4 md:p-6 hover:shadow-lg transition-shadow"
            >
              <div className="year_and_cta">
                <span>
                  <p className="date">{date}</p>
                </span>
                {/* <Link href={route} target="_blank" className="flex items-center">
                    <FontAwesomeIcon icon={faUpRightFromSquare} className="ml-2" />
                  </Link> */}
              </div>
              <div className="project_info">
                <h4 className="project_title mb-0 flex items-center">
                  <Link href={route} target="_blank" className="flex items-center text-xl">
                    {title}
                  </Link>
                </h4>
                <p
                  id={descriptionId}
                  className={`project_subtitle text-gray-600 ${
                    isDescriptionExpanded
                      ? "project_subtitle--expanded"
                      : "project_subtitle--collapsed"
                  }`}
                >
                  {subtitle}
                </p>
                <button
                  type="button"
                  className="project_description_toggle"
                  aria-expanded={isDescriptionExpanded}
                  aria-controls={descriptionId}
                  onClick={() =>
                    setExpandedDescriptions((current) => ({
                      ...current,
                      [route]: !current[route],
                    }))
                  }
                >
                  {t(isDescriptionExpanded ? "projects.showLess" : "projects.showMore")}
                </button>
              </div>
              <div className="project_tags mt-2">
                {tags.split(",").map((tag, tagIndex) => (
                  <small key={tagIndex} className="project_tag">
                    {tag.trim()}
                  </small>
                ))}
              </div>
              <div className="project_cta mt-auto">
                <Link href={route} target="_blank" className="view_project_button">
                  <span>{t("projects.viewProject")}</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
