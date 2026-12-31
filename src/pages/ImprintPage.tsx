
import styles from "./LegalPage.module.css";

export function ImprintPage() {
    return (
        <main className={styles.legalPage}>
            <header className={styles.pageHeader}>
                <span className={styles.eyebrow}>LEGAL INFORMATION</span>
                <h1>Impressum</h1>
                <p>Informationen gemäß § 5 DDG</p>
            </header>

            <section className={styles.legalSection}>
                <h2>Angaben zum Betreiber</h2>

                <address className={styles.address}>
                    <strong>Jannick Sickel</strong>
                    {/* <br />
                    [Straße und Hausnummer]
                    <br />
                    [Postleitzahl und Ort] */}
                    <br />
                    Deutschland
                </address>
            </section>

            <section className={styles.legalSection}>
                <h2>Kontakt</h2>
                <p>
                    E-Mail:{""}
                    <a href="mailto:jannick@die-sickels.de">
                        jannick@die-sickels.de
                    </a>
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>Verantwortlich für den Inhalt</h2>
                <p>
                    Jannick Sickel
                    {/* <br />
                    [Anschrift, sofern erforderlich] */}
                </p>
                <p className={styles.legalNote}>
                    Angaben gemäß § 18 Abs. 2 MStV, sofern
                    journalistisch-redaktionelle Inhalte angeboten werden.
                </p>
            </section>
        </main>
    );
}
