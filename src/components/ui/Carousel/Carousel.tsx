import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ProgressBar } from "../ProgressBar";
import styles from "./Carousel.module.css";
import { Button } from "../Button";

type CarouselProps = React.HTMLAttributes<HTMLDivElement> & {
    autoAdvance?: boolean;
};

type SlideTransition = {
    from: number;
    to: number;
    direction: "next" | "previous";
    startOffset: number;
};

export function Carousel({
    children,
    className,
    autoAdvance = true,
    ...props
}: CarouselProps) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isGrabbing, setIsGrabbing] = useState(false);
    const [dragOffset, setDragOffset] = useState(0);
    // const [elapsedTime, setElapsedTime] = useState(0);
    const [transition, setTransition] = useState<SlideTransition | null>(null);
    const [snapBackDirection, setSnapBackDirection] = useState<"next" | "previous" | null>(null);
    const [isSnappingBack, setIsSnappingBack] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia("(prefers-reduces-motion: reduce").matches
    );

    const elapsedTimeRef = useRef(0);
    const dragStartX = useRef<number | null>(null);
    const dragCurrentX = useRef<number | null>(null);
    
    const isInteractionLocked = transition !== null || isSnappingBack;

    const slides = Children.toArray(children);
    const activeSlide = slides.length > 0
        ? slides[currentIdx]
        : null;
    // const activeTitle = isValidElement<CarouselSlideProps>(activeSlide)
    //     ? activeSlide.props.title
    //     : "";

    function togglePause() {
        setIsPaused(previous => !previous);
    }

    const changeSlide = useCallback((
        nextIdx : number, 
        direction: "next" | "previous", 
        startOffset = 0
    ) => {
        if (isInteractionLocked) return;

        elapsedTimeRef.current = 0;
        // setElapsedTime(0);
        setProgress(0);

        setTransition({
            from: currentIdx,
            to: nextIdx,
            direction,
            startOffset
        });
        // setCurrentIdx(nextIdx);
    }, [isInteractionLocked, currentIdx]);

    const goToNext = useCallback(() => {
        if (isInteractionLocked || slides.length <= 1) return;

        changeSlide((currentIdx + 1 ) % slides.length, "next");
    }, [isInteractionLocked, slides.length, currentIdx, changeSlide]);

    function goToPrevious() {
        if (isInteractionLocked || slides.length <= 1) return;

        changeSlide((currentIdx - 1 + slides.length) % slides.length, "previous");
    }


    useEffect(() => {
        const duration = 10000;

        // setProgress(0);

        if (!autoAdvance || isPaused || isGrabbing || isSnappingBack || slides.length <= 1 || transition !== null) {
            return;
        }

        const startTime = performance.now() - elapsedTimeRef.current;

        const interval = setInterval(() => {
            const elapsed = performance.now() - startTime;

            elapsedTimeRef.current = elapsed
            // setElapsedTime(elapsed);
            setProgress(Math.min((elapsed / duration) * 100, 100));

            if (elapsed >= duration) {
                clearInterval(interval);
                goToNext();
            }
        }, 16);

        return () => {
            clearInterval(interval);
        };
    }, [currentIdx, autoAdvance, slides.length, isPaused, isGrabbing, isSnappingBack, transition, goToNext]);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-redurced-motion: reduce)");
        
        function handleChange(event: MediaQueryListEvent) {
            setPrefersReducedMotion(event.matches);
        }

        mediaQuery.addEventListener("change", handleChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
        if (isInteractionLocked || slides.length <= 1) return;
        if (event.button !== 0) return;
        if((event.target as HTMLElement).closest("button, a")) return;

        dragStartX.current = event.clientX;
        dragCurrentX.current = event.clientX;

        setDragOffset(0);
        setIsGrabbing(true);

        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (dragStartX.current == null) return;

        const offset = event.clientX - dragStartX.current;

        dragCurrentX.current = event.clientX;
        setDragOffset(offset);
    }

    function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
        if (dragStartX.current === null) return;

        const dragDistance = event.clientX - dragStartX.current;

        dragStartX.current = null;
        dragCurrentX.current = null;

        setIsGrabbing(false);
        // setDragOffset(0);

        const threshold = 70;

        if (dragDistance < -threshold) {
            changeSlide(
                (currentIdx + 1) % slides.length,
                "next",
                dragDistance
            );
        } 
        else if (dragDistance > threshold) {
            changeSlide(
                (currentIdx - 1 + slides.length) % slides.length,
                "previous",
                dragDistance
            );
        }
        else if (dragDistance !== 0) {
            setSnapBackDirection(dragDistance < 0 ? "next" : "previous");
            setIsSnappingBack(true);
        }
        else {
            setDragOffset(0);
        }
    }

    function handlePointerCancel() {
        if (dragStartX.current === null) return;

        dragStartX.current = null;
        dragCurrentX.current = null;
        setIsGrabbing(false);

        if(dragOffset !== 0) {
            setSnapBackDirection(dragOffset < 0 ? "next" : "previous");
            setIsSnappingBack(true);
        }
        else {
            setDragOffset(0);
        }
    }

    function getAdjacentIndex(direction: "next" | "previous") {
        if (direction === "next") {
            return (currentIdx + 1) % slides.length;
        }

        return (currentIdx - 1 + slides.length) % slides.length;
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToPrevious();
        }
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goToNext();
        }
    }

    return (
        <div
            className={`${styles.carousel} ${className ?? ""}`}
            {...props}
        >
            <div className={styles.info}>
                <span>{currentIdx + 1} / {slides.length}</span>
            </div>
            <div 
                className={styles.viewport}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onPointerMove={handlePointerMove}
            >
                <div className={styles.slideStage}>
                    { isGrabbing || isSnappingBack ? (
                        <>
                            <div
                                className={styles.slideLayer}
                                style={{
                                    transform: `translateX(${isSnappingBack ? 0 : dragOffset}px)`,
                                    transition: isSnappingBack 
                                        ? `transform ${prefersReducedMotion ? 0 : 250}ms ease-out`
                                        : "none"
                                }}
                                onTransitionEnd={(event) => {
                                    if (event.target !== event.currentTarget) return;
                                    if (event.propertyName !== "transform") return;

                                    setIsSnappingBack(false);
                                    setSnapBackDirection(null);
                                    setDragOffset(0);
                                }}
                            >
                                {activeSlide}
                            </div>

                            <div
                                className={styles.slideLayer}
                                style={{
                                    transform: isSnappingBack
                                        ? `translateX(${snapBackDirection === "next" ? "100%" : "-100%"})`
                                        : `translateX(calc(${dragOffset}px + ${dragOffset <= 0 ? "100%" : "-100%"}))`,
                                    transition: isSnappingBack 
                                        ? `transform ${prefersReducedMotion ? 0 : 250}ms ease-out`
                                        : "none"
                                }}
                            >
                                {slides[getAdjacentIndex(dragOffset <= 0 ? "next" : "previous")]}
                            </div>
                        </>
                    ) : transition ? (
                     <>
                        <div
                            className={`
                                ${styles.slideLayer} 
                                ${transition.direction === "next"
                                    ? styles.exitLeft
                                    : styles.exitRight
                                }`}
                            style={{
                                "--start-x": `${transition.startOffset}px`
                            } as React.CSSProperties}
                        >
                            {slides[transition.from]}
                        </div>

                        <div 
                            className={`
                                ${styles.slideLayer} 
                                ${transition.direction === "next"
                                    ? styles.enterRight
                                    : styles.enterLeft
                                }`}
                            style={{
                                "--start-x": `calc(${transition.startOffset}px ${
                                    transition.direction === "next" ? "+" : "-"
                                } 100%)`
                            } as React.CSSProperties}
                            onAnimationEnd={() => {
                                    setCurrentIdx(transition.to);
                                    setTransition(null);
                                    setDragOffset(0);
                                }}
                        >
                            {slides[transition.to]}
                        </div>
                     </>   
                    ) : (
                        <div className={styles.slideLayer}>
                            {activeSlide}
                        </div>
                    )}
                </div>

                <div className={styles.navigation}>
                    {/* back forward */}
                </div>
                <div className={styles.controlBar}>
                    <div className={styles.controlButtons}>
                        <Button 
                            variant="secondary" 
                            onClick={goToPrevious}
                            disabled={isInteractionLocked || slides.length <= 1}
                            aria-label="Previous slide"
                        >
                            {"<"}
                        </Button>
                        <Button 
                            variant="secondary" 
                            onClick={togglePause}
                            aria-label={isPaused ? "Resume slides" : "Pause slides"}
                        >
                            {isPaused ? "▶" : "⏸"}
                        </Button>
                        <Button 
                            variant="secondary" 
                            onClick={goToNext}
                            disabled={isInteractionLocked || slides.length <= 1}
                            aria-label="Next slide"
                        >
                            {">"}
                        </Button>
                    </div>
                </div>
            </div>
            <ProgressBar 
                className={styles.progress} 
                value={progress}
                max={100} 
                showHeader={false} />
        </div>
    );
}