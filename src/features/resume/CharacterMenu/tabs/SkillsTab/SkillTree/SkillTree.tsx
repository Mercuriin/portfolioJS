import { skills, skillPositions, skillConnections, characterData } from "./SkillTreeData";
import styles from "./SkillTree.module.css";
import { SkillNode } from "./SkillNode";
import { SkillConnections } from "./SkillConnections";
import { SkillTreeViewport } from "./SkillTreeViewport";
import { CharacterNode } from "./CharacterNode";
import { useRef, useState } from "react";
import { SkillDetails } from "./SkillDetails";

export function SkillTree() {
    const characterPosition = skillPositions.find(
        (position) => position.id === characterData.id
    );
    
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

    const selectedSkill = skills.find(
        (skill) => skill.id === selectedSkillId
    );

    // const selectedPosition = skillPositions.find(
    //     (position) => position.id === selectedSkillId
    // );

    const selectedNodeRef = useRef<HTMLDivElement>(null);

    return (
        <SkillTreeViewport
            overlay={
                selectedSkill && (
                    <SkillDetails
                        skill={selectedSkill}
                        onClose={() => setSelectedSkillId(null)}
                    />
                )
            }
            // overlayPosition={
            //     selectedPosition
            //         ? { x: selectedPosition.x, y: selectedPosition.y }
            //         : undefined
            // }
            overlayAnchorRef={selectedNodeRef}
            onOverlayClose={() => setSelectedSkillId(null)}
        >
            <div className={styles.skillTree}>
                <SkillConnections
                    connections={skillConnections}
                    positions={skillPositions}
                />
                {characterPosition && (
                    <div
                        className={styles.nodePosition}
                        style={{
                            left: `calc(50% + ${characterPosition.x}px)`,
                            top: `calc(50% + ${characterPosition.y}px)`
                        }}
                    >
                        <CharacterNode character={characterData}/>
                    </div>
                )}
                {skills.map((skill) => {
                    const position = skillPositions.find(
                        (item) => item.id === skill.id
                    );

                    if (!position) return null;

                    return (
                        <div
                            ref={selectedSkillId === skill.id ? selectedNodeRef : null}
                            key={skill.id}
                            className={styles.nodePosition}
                            style={{
                                left: `calc(50% + ${position.x}px)`,
                                top: `calc(50% + ${position.y}px)`,
                            }}
                        >
                            <SkillNode
                                skill={skill}
                                onSelect={setSelectedSkillId}
                            />
                        </div>
                    );
                })}

            </div>
        </SkillTreeViewport>
    )
}