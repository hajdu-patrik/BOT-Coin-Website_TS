import Image from "next/image";
import { useResizeObserver } from "usehooks-ts";
import Draggable, { DraggableEvent } from "react-draggable";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { MemeTemplate } from "@/app/(data)/types";

// Thin outline around the caption so it stays readable on any background
// (the templates' `outlineColor`); text-shadow is also captured by the
// html2canvas export.
const outline = (color: string, px: number) =>
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]
    .map(([x, y]) => `${x * px}px ${y * px}px 0 ${color}`)
    .join(", ");

export const MemeDisplay = ({
  template,
  values,
}: {
  template: MemeTemplate;
  values: Record<string, string>;
}) => {
  const memeRef = useRef<HTMLDivElement>(null);
  // usehooks-ts's UseResizeObserverOptions still types `ref` as a non-null
  // RefObject even though useRef(<T>(null)) now returns RefObject<T | null>
  // in React 19 - the hook itself null-checks ref.current internally before
  // observing, so this narrows only the type at the call boundary.
  const { width: observedWidth } = useResizeObserver({
    ref: memeRef as React.RefObject<HTMLDivElement>,
  });
  // Measured synchronously when the node mounts, so captions are placed on
  // the first paint instead of waiting for the first ResizeObserver callback
  // (which only arrives with the next rendering frame).
  const [mountWidth, setMountWidth] = useState<number>();
  const attachMemeRef = useCallback((node: HTMLDivElement | null) => {
    memeRef.current = node;
    if (node) setMountWidth(node.offsetWidth);
  }, []);
  const width = observedWidth ?? mountWidth;
  // Template coordinates are authored for an image `background.width` pixels
  // wide; scale them to the rendered size. `width` is undefined until the
  // first measurement, so captions are only rendered once it is known
  // (otherwise every caption would start at 0,0 with an invalid font size).
  const ratio = width ? Math.round(width) / template.background.width : null;
  // Positions are kept in template coordinates so they stay correct when the
  // display is resized (e.g. rotating a phone).
  const [textareaPositions, setTextareaPositions] = useState(() =>
    template.textareas.map((textarea) => ({
      top: textarea.top,
      left: textarea.left,
    }))
  );
  // react-draggable needs a real DOM node ref (findDOMNode is unavailable in
  // the React runtime the App Router uses for client components); one stable
  // ref per draggable textarea.
  const nodeRefs = useMemo(
    () => template.textareas.map(() => React.createRef<HTMLSpanElement>()),
    [template]
  );

  // Committed once the gesture ends (onStop) rather than on every pointer-move
  // tick (onDrag): react-draggable already moves the dragged node itself
  // while dragging.
  const handleDragStop = (
    index: number,
    _e: DraggableEvent,
    { x, y }: { x: number; y: number }
  ) => {
    if (!ratio) return;
    setTextareaPositions((positions) =>
      positions.map((position, i) =>
        i === index ? { top: y / ratio, left: x / ratio } : position
      )
    );
  };

  return (
    <div ref={attachMemeRef} id="meme-display" className="relative">
      <Image
        src={template.background.src}
        width={template.background.width}
        height={template.background.height}
        alt={template.background.alt}
        draggable={false}
        priority={true}
        className="select-none"
      />
      {ratio !== null &&
        template.textareas.map((textarea, index) => (
          <Draggable
            key={index}
            nodeRef={nodeRefs[index]}
            onStop={(e, data) => handleDragStop(index, e, data)}
            bounds="parent"
            position={{
              x: textareaPositions[index].left * ratio,
              y: textareaPositions[index].top * ratio,
            }}
            defaultClassName="absolute inset-0 h-fit w-fit font-hs"
          >
            <span
              ref={nodeRefs[index]}
              className="cursor-grab select-none border-black leading-tight hover:border-2"
              style={{
                fontSize: textarea.size * ratio,
                // Wrap long captions inside the box the template designed.
                maxWidth: textarea.width * ratio,
                color: textarea.color ?? "white",
                textShadow: outline(
                  textarea.outlineColor ?? "black",
                  Math.max(1, 2 * ratio)
                ),
              }}
            >
              {values[textarea.id] ?? textarea.text}
            </span>
          </Draggable>
        ))}
    </div>
  );
};
