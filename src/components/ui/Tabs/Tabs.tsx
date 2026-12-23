import { useRef, useState, type ReactNode, type KeyboardEvent} from "react";
import styles from "./Tabs.module.css";
import { Tab } from "./Tab";

export type TabItem = {
    id: string;
    label: string;
    content: ReactNode;
};

type TabProps = {
    tabs: TabItem[];
    defaultTab?: string;
};

export function Tabs({tabs, defaultTab} : TabProps) {
    const [activeTab, setActiveTab] = useState(
        defaultTab ?? tabs[0]?.id ?? ""
    );

    const tabsRefs = useRef<(HTMLButtonElement | null)[]>([]);

    function handleTabChange(tabId : string) {
        setActiveTab(tabId);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
        const currentIndex = tabs.findIndex(
            (tab) => tab.id === activeTab
        );

        let nextIndex = currentIndex;

        switch (event.key) {
            case "ArrowRight":
                nextIndex = (currentIndex + 1) % tabs.length;
                break;
            case "ArrowLeft":
                nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
                break;
            case "Home":
                nextIndex = 0;
                break;
            case "End":
                nextIndex = tabs.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();

        const nextTabId = tabs[nextIndex].id;
        setActiveTab(nextTabId);
        tabsRefs.current[nextIndex]?.focus();
    }

    return(
        <div className={styles.tabs}>
            <div className={styles.tabList} role="tablist">
                {tabs.map((tab, index) => (
                    <Tab 
                        key={tab.id}
                        ref={(element) => {
                            tabsRefs.current[index] = element;
                        }}
                        active={activeTab === tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        onKeyDown={handleKeyDown}
                    >
                        {tab.label}
                    </Tab>
                ))}
            </div>
            <div className={styles.tabPanel} role="tabpanel">
                {tabs.find((tab) => tab.id === activeTab)?.content}
            </div>
        </div>
    )
}