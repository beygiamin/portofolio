import { useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import profileImage from "../../assets/screen.webp";
import { HeadphonesArt, PixelCat, PixelGear } from "../components/PixelArt";
import { SocialLinks } from "../components/SocialLinks";
import type { SoundEffect } from "../hooks/useAudio";

interface HeroSectionProps {
     play: (effect: SoundEffect) => void;
}

export function HeroSection({ play }: HeroSectionProps) {
     const { i18n, t } = useTranslation("portfolio");
     const catQuotes = t("hero.quotes", { returnObjects: true });
     const isPersian = i18n.resolvedLanguage === "fa";
     const [quoteIndex, setQuoteIndex] = useState(-1);
     const [turbo, setTurbo] = useState(false);
     const [waves, setWaves] = useState(false);
     const [heartBurst, setHeartBurst] = useState(false);
     const quoteTimer = useRef<number | undefined>(undefined);
     const turboTimer = useRef<number | undefined>(undefined);
     const heartTimer = useRef<number | undefined>(undefined);

     const triggerTurbo = () => {
          play("whir");
          setTurbo(true);
          window.clearTimeout(turboTimer.current);
          turboTimer.current = window.setTimeout(() => setTurbo(false), 900);
     };

     const triggerHeart = () => {
          play("one-up");
          setHeartBurst(true);
          window.clearTimeout(heartTimer.current);
          heartTimer.current = window.setTimeout(
               () => setHeartBurst(false),
               1000,
          );
     };

     const triggerCat = () => {
          play("meow");
          setQuoteIndex(index => (index + 1) % catQuotes.length);
          window.clearTimeout(quoteTimer.current);
          quoteTimer.current = window.setTimeout(() => setQuoteIndex(-1), 2400);
     };

     return (
          <section
               aria-label={t("hero.introduction")}
               className="hero-panel"
               id="top"
          >
               <div aria-hidden="true" className="hero-cross hero-cross-one">
                    +
               </div>
               <div aria-hidden="true" className="hero-cross hero-cross-two">
                    ✦
               </div>

               <div className="hero-stage">
                    <div className="hero-avatar animate-float">
                         <div className="avatar-art">
                              <img alt="" src={profileImage} />
                         </div>
                         <span aria-hidden="true" className="avatar-heart">
                              <button
                                   aria-label={t("hero.celebrate")}
                                   onClick={triggerHeart}
                                   type="button"
                              >
                                   ♥
                              </button>
                         </span>
                         {heartBurst && (
                              <span
                                   aria-hidden="true"
                                   className="heart-particles"
                              >
                                   {Array.from({ length: 6 }, (_, index) => (
                                        <i key={index}>♥</i>
                                   ))}
                              </span>
                         )}
                    </div>

                    <button
                         aria-label={t("hero.developerQuote")}
                         className="pixel-cat animate-cat"
                         onClick={triggerCat}
                         title={t("hero.developerQuoteTitle")}
                         type="button"
                    >
                         {quoteIndex >= 0 && (
                              <span className="cat-speech">
                                   {catQuotes[quoteIndex]}
                              </span>
                         )}
                         <PixelCat />
                    </button>

                    <div
                         className={`hero-wordmark ${isPersian ? "hero-wordmark-localized" : ""}`}
                         aria-label={t("hero.portfolio")}
                    >
                         {isPersian ? (
                              <button
                                   aria-label={t("hero.spinCore")}
                                   className={`gear-button ${turbo ? "gear-turbo" : ""}`}
                                   onClick={triggerTurbo}
                                   title={t("hero.turboTitle")}
                                   type="button"
                              >
                                   <PixelGear className="pixel-gear" />
                              </button>
                         ) : (
                              <div className="hero-word hero-word-top">
                                   <span>P</span>
                                   <button
                                        aria-label={t("hero.spinCore")}
                                        className={`gear-button ${turbo ? "gear-turbo" : ""}`}
                                        onClick={triggerTurbo}
                                        title={t("hero.turboTitle")}
                                        type="button"
                                   >
                                        <PixelGear className="pixel-gear" />
                                   </button>
                                   <span>RT</span>
                              </div>
                         )}
                         {isPersian ? (
                              <div className="hero-word hero-word-bottom localized-wordmark">
                                   {t("hero.wordmark")}
                              </div>
                         ) : (
                              <div className="hero-word hero-word-bottom">
                                   FOLIO
                              </div>
                         )}
                    </div>

                    <button
                         aria-label={
                              waves
                                   ? t("hero.turnPulseOff")
                                   : t("hero.turnPulseOn")
                         }
                         aria-pressed={waves}
                         className={`headphones ${waves ? "headphones-active" : ""}`}
                         onClick={() => {
                              setWaves(active => !active);
                              play("click");
                         }}
                         title={t("hero.pulseTitle")}
                         type="button"
                    >
                         <HeadphonesArt />
                    </button>

                    <aside className="sticky-note">
                         <span aria-hidden="true" className="sticky-clip">
                              ▰
                         </span>
                         <p>
                              <Trans
                                   i18nKey="hero.stickyNote"
                                   ns="portfolio"
                                   components={{ strong: <strong /> }}
                              />
                         </p>
                    </aside>
               </div>

               <div className="hero-actions">
                    <a
                         className="tactile-button button-paper"
                         href="#about"
                         onClick={() => play("power-up")}
                    >
                         <span>{t("hero.enterWorld")}</span>
                         <span aria-hidden="true">↓</span>
                    </a>
                    <SocialLinks compact />
               </div>
          </section>
     );
}
