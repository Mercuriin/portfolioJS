import { Badge } from "../../components/ui/Badge";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "../../components/ui/Card/Card";
import { PlayerEmblem } from "../../components/ui/PlayerEmblem";

import { character } from "./data/character";
import { AttributePanel } from "./components/AttributePanel";

import styles from "./CharacterHero.module.css";
import { ChevronDown } from "lucide-react";
import { Anchor } from "../../components/ui/Anchor";

export function CharacterHero() {
    return (
        <section id="character-hero" className={styles.hero} aria-label="Character overview">

            <Card variant="transparent" className={styles.profile}>
                <CardHeader>
                    <span>Character Profile / 001</span>
                    <Badge variant="success">{character.status}</Badge>
                </CardHeader>

                <CardContent>
                    <div className={styles.profileContent}>

                        <div className={styles.identity}>
                            <PlayerEmblem size="medium" />

                            <div className={styles.identityInfo}>
                                <span className={styles.descriptor}>
                                    Player Character
                                </span>

                                <h1 className={styles.name}>
                                    {character.name}
                                </h1>

                                <span className={styles.className}>
                                    {character.class}
                                </span>

                                <Badge variant="info">
                                    Level {String(character.level).padStart(2, "0")}
                                </Badge>
                            </div>
                        </div>

                        <div className={styles.specialization}>
                            <span className={styles.descriptor}>
                                Current Specialization
                            </span>

                            <h2>{character.specialization}</h2>

                            <div className={styles.focusTags}>
                                {character.focus.map((skill) => (
                                    <Badge key={skill} variant="neutral">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className={styles.objective}>
                            <span className={styles.descriptor}>
                                Current Objective
                            </span>

                            <p>{character.objective}</p>
                        </div>

                    </div>
                </CardContent>

                <CardFooter className={styles.profileFooter}>
                    <span className={styles.descriptor}>Profile Status</span>
                    <span>Character Data Synchronized</span>
                </CardFooter>
            </Card>

            <AttributePanel />
            
            <div className={styles.scrollButtonContainer}>
                {/* <span className={styles.scrollButtonText}>Scroll to Details</span> */}
                <Anchor className={styles.scrollButton} href="#character-menu" aria-label="Scroll to character details">
                    <ChevronDown />
                </Anchor>
            </div>

        </section>
    );
}