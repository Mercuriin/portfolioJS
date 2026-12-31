
import styles from "./LegalPage.module.css";

export function PrivacyPolicyPage() {
    return (
        <main className={styles.legalPage}>
            <header className={styles.pageHeader}>
                <span className={styles.eyebrow}>LEGAL INFORMATION</span>
                <h1>Datenschutzerklärung</h1>
                <p>Stand: [31.12.2026]</p>
            </header>

            <section className={styles.legalSection}>
                <h2>1. Verantwortlicher</h2>
                <p>
                    Verantwortlich für die Verarbeitung
                    personenbezogener Daten auf dieser Website ist:
                </p>
                <address className={styles.address}>
                    <strong>Jannick Sickel</strong>
                    <br />
                    {/* [Anschrift]
                    <br /> */}
                    Deutschland
                    <br />
                    E-Mail:{" "}
                    <a href="mailto:jannick@die-sickels.de">
                        jannick@die-sickels.de
                    </a>
                </address>
            </section>

            <section className={styles.legalSection}>
                <h2>2. Allgemeine Hinweise zur Datenverarbeitung</h2>
                <p>
                    Der Schutz Ihrer persönlichen Daten ist mir wichtig.
                    Ich verarbeite personenbezogene Daten ausschließlich
                    im Rahmen der geltenden Datenschutzvorschriften,
                    insbesondere der Datenschutz-Grundverordnung (DSGVO).
                </p>
                <p>
                    Diese Website dient der persönlichen Präsentation
                    meiner Person, meiner Fähigkeiten und meiner Projekte.
                </p>
                <p>
                    Personenbezogene Daten werden verarbeitet, soweit
                    dies für die Bereitstellung, Sicherheit und den Betrieb
                    dieser Website erforderlich ist oder Sie mich
                    freiwillig kontaktieren.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>3. Hosting und Bereitstellung der Website</h2>
                <p>
                    Diese Website wird über den Hosting-Dienstleister
                    Vercel Inc. bereitgestellt.
                </p>
                <address className={styles.address}>
                    Vercel Inc.
                    <br />
                    440 N Barranca Avenue #4133
                    <br />
                    Covina, CA 91723
                    <br />
                    USA
                </address>
                <p>
                    Beim Aufruf der Website werden technisch erforderliche
                    Informationen verarbeitet, um die Website an Ihr
                    Endgerät auszuliefern und einen sicheren und stabilen
                    Betrieb zu gewährleisten.
                </p>
                <p>Hierzu können insbesondere folgende Daten gehören:</p>
                <ul>
                    <li>IP-Adresse des aufrufenden Endgeräts</li>
                    <li>Datum und Uhrzeit des Zugriffs</li>
                    <li>Aufgerufene Seite bzw. angeforderte Ressource</li>
                    <li>Informationen zum verwendeten Browser und Betriebssystem</li>
                    <li>Referrer-URL, sofern vom Browser übermittelt</li>
                    <li>Technische Informationen zum Status und zur Dauer der Anfrage</li>
                </ul>
                <p>
                    Die Verarbeitung erfolgt zum Zweck der technischen
                    Bereitstellung, Stabilität und Sicherheit der Website.
                </p>
                <p>
                    <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f
                    DSGVO. Mein berechtigtes Interesse liegt in der
                    sicheren, zuverlässigen und technisch fehlerfreien
                    Bereitstellung meiner Website.
                </p>
                <p>
                    Vercel verarbeitet Daten im Zusammenhang mit der
                    Bereitstellung seiner Infrastruktur. Je nach
                    Verarbeitung kann Vercel dabei als Auftragsverarbeiter
                    oder für eigene Zwecke als Verantwortlicher tätig sein.
                </p>
                <p>
                    Weitere Informationen finden Sie in der{" "}
                    <a
                        href="https://vercel.com/legal/privacy-notice"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Datenschutzerklärung von Vercel
                    </a>{" "}
                    und den{" "}
                    <a
                        href="https://vercel.com/legal/dpa"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Datenschutzbedingungen von Vercel
                    </a>.
                </p>
                <p>
                    Eine Verarbeitung von Daten außerhalb der Europäischen
                    Union bzw. des Europäischen Wirtschaftsraums kann im
                    Rahmen der eingesetzten Hosting-Infrastruktur nicht
                    ausgeschlossen werden. Die hierfür geltenden
                    datenschutzrechtlichen Garantien richten sich nach den
                    für meinen Hosting-Tarif und die jeweiligen
                    Verarbeitungsvorgänge geltenden Vereinbarungen.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>4. Lokale Schriftarten und Website-Ressourcen</h2>
                <p>
                    Die auf dieser Website verwendeten Schriftarten
                    (DM Sans und DM Mono) werden lokal von meinem
                    Webserver geladen.
                </p>
                <p>
                    Beim Aufruf der Website wird daher keine Verbindung
                    zu Google Fonts oder einem anderen externen
                    Schriftartenanbieter hergestellt.
                </p>
                <p>
                    Auch die sonstigen verwendeten Website-Ressourcen
                    werden lokal bereitgestellt, soweit nicht
                    ausdrücklich anders angegeben.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>5. Kontaktaufnahme per E-Mail</h2>
                <p>
                    Auf dieser Website besteht die Möglichkeit, mich
                    über einen E-Mail-Link zu kontaktieren.
                </p>
                <p>
                    Wenn Sie mir eine E-Mail senden, werden die von Ihnen
                    übermittelten Daten verarbeitet. Dazu können
                    insbesondere gehören:
                </p>
                <ul>
                    <li>Ihre E-Mail-Adresse</li>
                    <li>Ihr Name, sofern Sie ihn angeben</li>
                    <li>Der Inhalt Ihrer Nachricht</li>
                    <li>Gegebenenfalls weitere freiwillig übermittelte Informationen</li>
                </ul>
                <p>
                    Die Verarbeitung erfolgt ausschließlich zur
                    Bearbeitung Ihrer Anfrage und zur damit verbundenen
                    Kommunikation.
                </p>
                <p>
                    <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f
                    DSGVO. Mein berechtigtes Interesse liegt darin,
                    eingehende Nachrichten zu beantworten und die
                    Kommunikation mit Interessenten zu ermöglichen.
                </p>
                <p>
                    Sofern Ihre Anfrage auf den Abschluss eines Vertrags
                    oder auf vorvertragliche Maßnahmen gerichtet ist,
                    erfolgt die Verarbeitung zusätzlich auf Grundlage
                    von Art. 6 Abs. 1 lit. b DSGVO.
                </p>
                <p>
                    Die Daten werden gelöscht, sobald Ihre Anfrage
                    abschließend bearbeitet wurde und keine gesetzlichen
                    Aufbewahrungspflichten oder sonstigen berechtigten
                    Gründe für eine weitere Speicherung bestehen.
                </p>
                <p>
                    Bitte beachten Sie, dass die Übermittlung von
                    E-Mails über das Internet Sicherheitsrisiken
                    bergen kann.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>6. Externe Links</h2>
                <p>
                    Diese Website enthält Links zu externen Websites,
                    insbesondere zu GitHub-Repositories und Projektseiten.
                </p>
                <p>
                    Beim bloßen Besuch meiner Website werden durch diese
                    Links grundsätzlich keine Daten an die jeweiligen
                    externen Anbieter übertragen.
                </p>
                <p>
                    Erst wenn Sie einen solchen Link anklicken, verlassen
                    Sie meine Website und es kann eine Datenverarbeitung
                    durch den jeweiligen Anbieter stattfinden. Für diese
                    Verarbeitung gelten die Datenschutzbestimmungen
                    des jeweiligen Anbieters.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>7. Cookies und ähnliche Technologien</h2>
                <p>
                    Auf dieser Website werden nach aktuellem Stand keine
                    Analyse- oder Marketing-Cookies eingesetzt und keine
                    Tracking-Dienste verwendet.
                </p>
                <p>
                    Technisch erforderliche Speicher- oder
                    Zugriffsvorgänge, die im Zusammenhang mit der
                    Bereitstellung der Website durch den Hosting-Anbieter
                    stehen, können hiervon unberührt bleiben.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>8. Speicherdauer</h2>
                <p>
                    Personenbezogene Daten werden nur so lange gespeichert,
                    wie dies für die jeweiligen Verarbeitungszwecke
                    erforderlich ist oder gesetzliche Aufbewahrungspflichten
                    bestehen.
                </p>
                <p>
                    Sobald der Zweck der Verarbeitung entfällt und keine
                    gesetzlichen oder sonstigen zulässigen Gründe für eine
                    weitere Speicherung vorliegen, werden die betreffenden
                    Daten gelöscht.
                </p>
                <p>
                    Für technische Protokolldaten gelten zusätzlich die
                    Speicher- und Löschfristen des Hosting-Anbieters.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>9. Ihre Rechte als betroffene Person</h2>
                <p>
                    Sie haben im Rahmen der gesetzlichen Voraussetzungen
                    folgende Rechte hinsichtlich Ihrer personenbezogenen
                    Daten:
                </p>
                <ul>
                    <li>
                        <strong>Auskunft (Art. 15 DSGVO):</strong>{" "}
                        Sie können Auskunft darüber verlangen, ob und
                        welche personenbezogenen Daten verarbeitet werden.
                    </li>
                    <li>
                        <strong>Berichtigung (Art. 16 DSGVO):</strong>{" "}
                        Sie können die Berichtigung unrichtiger Daten verlangen.
                    </li>
                    <li>
                        <strong>Löschung (Art. 17 DSGVO):</strong>{" "}
                        Sie können unter bestimmten Voraussetzungen
                        die Löschung Ihrer Daten verlangen.
                    </li>
                    <li>
                        <strong>Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong>{" "}
                        Sie können unter bestimmten Voraussetzungen eine
                        Einschränkung der Verarbeitung verlangen.
                    </li>
                    <li>
                        <strong>Datenübertragbarkeit (Art. 20 DSGVO):</strong>{" "}
                        Sie können die Herausgabe Ihrer bereitgestellten
                        Daten in einem strukturierten, gängigen und
                        maschinenlesbaren Format verlangen.
                    </li>
                    <li>
                        <strong>Widerspruch (Art. 21 DSGVO):</strong>{" "}
                        Sie können aus Gründen, die sich aus Ihrer
                        besonderen Situation ergeben, gegen eine
                        Verarbeitung auf Grundlage berechtigter Interessen
                        Widerspruch einlegen.
                    </li>
                </ul>
                <p>
                    Sofern eine Verarbeitung auf Ihrer Einwilligung
                    beruht, können Sie diese jederzeit mit Wirkung für
                    die Zukunft widerrufen.
                </p>
                <p>
                    Zur Ausübung Ihrer Rechte können Sie mich unter der
                    oben genannten E-Mail-Adresse kontaktieren.
                </p>
            </section>

            <section className={styles.legalSection}>
                <h2>10. Beschwerderecht bei einer Aufsichtsbehörde</h2>
                <p>
                    Sie haben das Recht, sich bei einer Datenschutz-
                    Aufsichtsbehörde über die Verarbeitung Ihrer
                    personenbezogenen Daten zu beschweren, wenn Sie
                    der Ansicht sind, dass diese gegen die
                    Datenschutz-Grundverordnung verstößt (Art. 77 DSGVO).
                </p>
                <address className={styles.address}>
                    Sächsische Datenschutz- und Transparenzbeauftragte
                    <br />
                    Maternistraße 17
                    <br />
                    01067 Dresden
                    <br />
                    Deutschland
                    <br />
                    <a
                        href="https://www.datenschutz.sachsen.de/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        www.datenschutz.sachsen.de
                    </a>
                </address>
            </section>

            <section className={styles.legalSection}>
                <h2>11. Aktualität und Änderungen</h2>
                <p>
                    Ich behalte mir vor, diese Datenschutzerklärung
                    anzupassen, wenn sich die Website, die eingesetzten
                    Dienste oder die rechtlichen Anforderungen ändern.
                </p>
                <p>
                    Es gilt jeweils die auf dieser Website veröffentlichte
                    aktuelle Fassung.
                </p>
            </section>
        </main>
    );
}
