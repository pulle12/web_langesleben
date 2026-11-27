import { intro, sections, flyer, press, plakate } from "../content/projekt.js";
import styles from "./Projekt.module.css";

export default function Projekt() {
  return (
    <>
      <section className={styles.intro}>
        <div className={`container ${styles.introInner}`}>
          <p className="kicker">{intro.eyebrow}</p>
          <h1>{intro.title}</h1>
          <p className={styles.lead}>{intro.text}</p>
          <p className={styles.subtitle}>{intro.subtitle}</p>
          <blockquote className={styles.quote}>{intro.quote}</blockquote>
        </div>
      </section>
      <div>
        {sections.map((section) => (
          <section
            id={section.id}
            key={section.id}
            className={`section ${styles.block}`}
          >
            <div className="container">
              <p className="kicker">Projekt LANGES LEBEN</p>
              <h2>{section.title}</h2>

              {section.items ? (
                <ul className={styles.list}>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className={styles.text}>{section.text}</p>
              )}

              {section.id === "bausteine" && (
                <a
                  className="btn btn-primary"
                  href={flyer}
                  target="_blank"
                  rel="noreferrer"
                >
                  Langes Leben Flyer 2 öffnen
                </a>
              )}

              {section.id === "plakataktion" && (
                <>
                  <p className={styles.badge}>Umsetzungsbeginn: September 2025</p>
                  <div className={styles.posterGrid}>
                    {plakate.map(([title, url]) => (
                      <a
                        className={styles.poster}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        key={url}
                      >
                        <img src={url} alt={title} loading="lazy" />
                      </a>
                    ))}
                  </div>
                </>
              )}

              {section.id === "presse" && (
                <div className={styles.pressList}>
                  {press.map(([date, title, url]) => (
                    <a
                      className={styles.pressItem}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      key={url}
                    >
                      <span className={styles.pressDate}>{date}</span>
                      <span className={styles.pressTitle}>{title}</span>
                      <b className={styles.pressLink}>PDF öffnen →</b>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        <section className={`section ${styles.contact}`}>
          <div className={`container ${styles.contactInner}`}>
            <div>
              <p className="kicker">Kontakt</p>
              <h2>Gemeinsam gesund und lebendig bleiben</h2>
              <p>
                Zweigverein Ökozentrum
                <br />
                Bergstraße 24
                <br />
                6460 Imst
              </p>
            </div>

            <div className={styles.contactCard}>
              <p className="kicker">Erreichbarkeit</p>
              <p>
                Tel.: 05412/65 080
                <br />
                <a href="mailto:info@regional.tirol">info@regional.tirol</a>
              </p>
              <p>
                <a href="http://oekozentrum.at/" target="_blank" rel="noreferrer">
                  Ökozentrum Imst
                </a>
                <br />
                <a
                  href="http://www.genussregionen.at"
                  target="_blank"
                  rel="noreferrer"
                >
                  www.genussregionen.at
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
