import profileImage from "../../assets/screen-1.webp";
import { Trans, useTranslation } from "react-i18next";
import { SectionHeading } from "../components/SectionHeading";

const metrics = [
     { id: "primaryFocus", accent: false },
     { id: "frontendCraft", accent: false },
     { id: "coffee", accent: true },
] as const;

export function AboutSection() {
     const { t } = useTranslation("portfolio");

     return (
          <section className="section-panel" id="about">
               <SectionHeading
                    number="01"
                    title={t("about.title")}
                    file={t("about.file")}
                    status={t("about.status")}
               />
               <div className="about-grid">
                    <div className="profile-frame">
                         <div className="profile-art">
                              <img alt="" src={profileImage} />
                         </div>
                         <div className="profile-status">
                              <span>{t("about.level")}</span>
                              <span>
                                   <i aria-hidden="true" /> {t("about.ready")}
                              </span>
                         </div>
                    </div>
                    <div className="about-copy">
                         <span className="identity-tag">
                              {t("about.identity")}
                         </span>
                         <h3>{t("about.role")}</h3>
                         <p>
                              <Trans
                                   i18nKey="about.biography"
                                   ns="portfolio"
                                   components={{ strong: <strong /> }}
                              />
                         </p>
                         <div className="metrics-grid">
                              {metrics.map(metric => (
                                   <article
                                        className="metric-card"
                                        key={metric.id}
                                   >
                                        <span>
                                             {t(
                                                  `about.metrics.${metric.id}.label`,
                                             )}
                                        </span>
                                        <strong
                                             className={
                                                  metric.accent
                                                       ? "metric-accent"
                                                       : ""
                                             }
                                        >
                                             {t(
                                                  `about.metrics.${metric.id}.value`,
                                             )}
                                        </strong>
                                   </article>
                              ))}
                         </div>
                    </div>
               </div>
          </section>
     );
}
