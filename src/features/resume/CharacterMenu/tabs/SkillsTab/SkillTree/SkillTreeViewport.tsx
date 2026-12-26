import styles from "./SkillTreeViewport.module.css"
import React, { useEffect, useRef, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";

type SkillTreeViewportProps = {
    children: ReactNode;
    overlay?: ReactNode;
    overlayAnchorRef?: RefObject<HTMLDivElement | null>;
    // overlayPosition?: OverlayPosition;
    onOverlayClose?: () => void;
};

// type OverlayPosition = {
//     x: number;
//     y: number;
// };
type OverlayCoordinates = {
    left: number;
    top: number;
};

type DragState = {
    pointerId: number;
    startX: number;
    startY: number;
    startOffsetX: number;
    startOffsetY: number;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.5;

export function SkillTreeViewport({
    children,
    overlay,
    // overlayPosition,
    overlayAnchorRef,
    onOverlayClose
}: SkillTreeViewportProps) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [overlayCoordinates, setOverlayCoordinates] = useState<OverlayCoordinates | null>(null);
    const dragRef = useRef<DragState | null>(null);
    const viewportRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const viewport = viewportRef.current;
        const anchor = overlayAnchorRef?.current;
        const popup = overlayRef.current;

        if (!overlay || !viewport || !anchor || !popup) {
            setOverlayCoordinates(null);
            return;
        }

        const gap = 16;
        const edgePadding = 12;

        function updatePosition() {
            const viewportRect = viewport!.getBoundingClientRect();
            const anchorRect = anchor!.getBoundingClientRect();
            const popupRect = popup!.getBoundingClientRect();

            const rightSpace =
                viewportRect.right - edgePadding - anchorRect.right;

            const leftSpace =
                anchorRect.left - viewportRect.left - edgePadding;

            // Prefer the right side, unless it doesn't fit.
            const placeRight =
                rightSpace >= popupRect.width + gap ||
                rightSpace >= leftSpace;

            let left = placeRight
                ? anchorRect.right - viewportRect.left + gap
                : anchorRect.left - viewportRect.left - popupRect.width - gap;

            // Keep the popup inside the horizontal viewport boundaries.
            left = Math.max(
                edgePadding,
                Math.min(
                    left,
                    viewportRect.width - popupRect.width - edgePadding
                )
            );

            // Align the top edges by default.
            let top = anchorRect.top - viewportRect.top;

            // If that would overflow the bottom, align bottom edges.
            if (top + popupRect.height > viewportRect.height - edgePadding) {
                top = anchorRect.bottom - viewportRect.top - popupRect.height;
            }

            // Keep the popup inside the vertical viewport boundaries.
            top = Math.max(
                edgePadding,
                Math.min(
                    top,
                    viewportRect.height - popupRect.height - edgePadding
                )
            );

            setOverlayCoordinates({ left, top });
        }

        updatePosition();

        const observer = new ResizeObserver(updatePosition);

        observer.observe(viewport);
        observer.observe(anchor);
        observer.observe(popup);

        return () => {
            observer.disconnect();
        };
    }, [overlay, overlayAnchorRef]);

    function zoomAtPoint(
        nextZoom: number,
        pointerX: number,
        pointerY: number,
        rect: DOMRect
    ) {
        const boundedZoom = Math.min(
            Math.max(nextZoom, MIN_ZOOM),
            MAX_ZOOM
        );

        const x = pointerX - (rect.left + rect.width / 2);
        const y = pointerY - (rect.top + rect.height / 2);

        setOffset({
            x: x - ((x - offset.x) / zoom) * boundedZoom,
            y: y - ((y - offset.y) / zoom) * boundedZoom
        });

        setZoom(boundedZoom);
    }

    // function handleWheel(event: React.WheelEvent<HTMLDivElement>) {
    //     if (!event.ctrlKey) return;

    //     event.preventDefault();

    //     const rect = event.currentTarget.getBoundingClientRect();
    //     const zoomFactor = Math.exp(-event.deltaY * 0.001);

    //     zoomAtPoint(
    //         zoom * zoomFactor,
    //         event.clientX,
    //         event.clientY,
    //         rect
    //     );
    // }

    function handleZoomIn() {
        const viewport = viewportRef.current;

        if (!viewport) return;

        const rect = viewport.getBoundingClientRect();

        zoomAtPoint(
            zoom * 1.2,
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            rect
        );
    }

    function handleZoomOut() {
        const viewport = viewportRef.current;

        if (!viewport) return;

        const rect = viewport.getBoundingClientRect();

        zoomAtPoint(
            zoom / 1.2,
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            rect
        );
    }

    function handleResetZoom() {
        setZoom(1);
    }

    function handleResetPosition() {
        setOffset({ x: 0, y: 0 });
    }

    function handlePointerDown(
        event: React.PointerEvent<HTMLDivElement>
    ) {
        if (event.button !== 0) return;

        if (
            event.target instanceof Element &&
            event.target.closest("button, a")
        ) {
            return;
        }

        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startOffsetX: offset.x,
            startOffsetY: offset.y,
        };

        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
    }

    function handlePointerMove(
        event: React.PointerEvent<HTMLDivElement>
    ) {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== event.pointerId) return;

        const deltaX = event.clientX - drag.startX;
        const deltaY = event.clientY - drag.startY;

        setOffset({
            x: drag.startOffsetX + deltaX,
            y: drag.startOffsetY + deltaY,
        });
    }

    function handlePointerUp(
        event: React.PointerEvent<HTMLDivElement>
    ) {
        if (dragRef.current?.pointerId !== event.pointerId) return;

        dragRef.current = null;
        setIsDragging(false);
    }

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        function handleWheel(event: WheelEvent) {
            if (!event.ctrlKey) return;

            if (event.cancelable) {
                event.preventDefault();
            }

            const rect = viewport!.getBoundingClientRect();
            const zoomFactor = Math.exp(-event.deltaY * 0.001);

            zoomAtPoint(
                zoom * zoomFactor,
                event.clientX,
                event.clientY,
                rect
            );
        }

        viewport.addEventListener("wheel", handleWheel, {
            passive: false,
        });

        return () => {
            viewport.removeEventListener("wheel", handleWheel);
        };
    }, [zoom, offset]);

    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!overlay || !onOverlayClose) return;

        const closeOverlay = onOverlayClose;

        function handlePointerDown(event: PointerEvent) {
            const target = event.target;

            if (
                target instanceof Node &&
                !overlayRef.current?.contains(target)
            ) {
                closeOverlay();
            }
        };
        document.addEventListener("pointerdown", handlePointerDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [overlay, onOverlayClose])

    return (
        <div
            ref={viewportRef}
            className={`${styles.viewport} ${isDragging ? styles.isDragging : ""}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
        // onWheel={handleWheel}
        >
            <div className={styles.controls}>
                <button type="button" onClick={handleZoomIn} aria-label="Zoom in">+</button>
                <button type="button" onClick={handleZoomOut} aria-label="Zoom out">-</button>
                <button type="button" onClick={handleResetZoom}>Reset Zoom</button>
                <button type="button" onClick={handleResetPosition}>Reset Position</button>
            </div>

            <div
                className={styles.transformLayer}
                style={{
                    left: `calc(50% + ${offset.x}px)`,
                    top: `calc(50% + ${offset.y}px)`,
                    transform: `translate(-50%, -50%) scale(${zoom})`,
                }}
            >
                {children}
            </div>
            {overlay && (
                <div
                    ref={overlayRef}
                    className={styles.overlay}
                    style={{
                        left: overlayCoordinates?.left ?? 0,
                        top: overlayCoordinates?.top ?? 0,
                        visibility: overlayCoordinates ? "visible" : "hidden",
                    }}
                    onPointerDown={(event) => event.stopPropagation()}
                >
                    <div className={styles.overlayContent}>
                        {overlay}
                    </div>
                </div>
            )}
        </div>
    );
}