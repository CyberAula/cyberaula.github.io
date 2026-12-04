"use client";

import React, { useState } from "react";
import Link from "next/link";
import { myProjectCards } from "@/constants/projectsCards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";


export default function ProjectCards() {
  const [projectCards, setProjectCards] = useState(myProjectCards);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedDescriptions, setExpandedDescriptions] = useState({});
  const { t } = useTranslation();

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      setProjectCards(myProjectCards);
    } else {
      const filteredCards = myProjectCards.filter(
        (card) => card.category === category
      );
      setProjectCards(filteredCards);
    }
  };

  return (
    <div>
      <div className="filter_options flex">
        <button
          className={`button_filter ${selectedCategory === "all" ? "selected" : ""}`}
          onClick={() => handleCategoryChange("all")}
        >
          {t("projects.filterTitle1")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "european" ? "selected" : ""}`}
          onClick={() => handleCategoryChange("european")}
        >
          {t("projects.filterTitle3")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "PIE" ? "selected" : ""}`}
          onClick={() => handleCategoryChange("PIE")}
        >
          {t("projects.filterTitle2")}
        </button>
        <button
          className={`button_filter ${selectedCategory === "Other" ? "selected" : ""}`}
          onClick={() => handleCategoryChange("Other")}
        >
          {t("projects.filterTitle4")}
        </button>
      </div>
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
