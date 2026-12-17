import {
  GREEN_PATHS,
  LIME_CIRCLE,
  LIME_PATH,
  ORANGE_CIRCLE,
  ORANGE_PATH,
  WORDMARK_PATHS,
} from "@/data/logoPaths";

type LogoProps = {
  className?: string;
  title?: string;
  decorative?: boolean;
};

/** Exact original Friendly Faces logo, rendered inline from the verbatim SVG geometry. */
export function LogoFull({ className, title = "Friendly Faces logo", decorative = false }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      shapeRendering="geometricPrecision"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <g id="green" fill="#5ed72d">
        {GREEN_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
      <g id="orange" fill="#f6642d">
        <circle cx={ORANGE_CIRCLE[0]} cy={ORANGE_CIRCLE[1]} r={ORANGE_CIRCLE[2]} />
        <path d={ORANGE_PATH} />
      </g>
      <g id="lime" fill="#e0fe33">
        <circle cx={LIME_CIRCLE[0]} cy={LIME_CIRCLE[1]} r={LIME_CIRCLE[2]} />
        <path d={LIME_PATH} />
      </g>
      <g id="wordmark" fill="#e6d95d" className="logo-wordmark">
        {WORDMARK_PATHS.map((p) => (
          <path key={p.transform} transform={p.transform} d={p.d} />
        ))}
      </g>
    </svg>
  );
}

/** Exact icon groups from the original logo (wordmark cropped), for nav, favicon source and small marks. */
export function LogoMark({ className, title = "Friendly Faces", decorative = false }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="58 34 374 362"
      shapeRendering="geometricPrecision"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <g fill="#5ed72d">
        {GREEN_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
      <g fill="#f6642d">
        <circle cx={ORANGE_CIRCLE[0]} cy={ORANGE_CIRCLE[1]} r={ORANGE_CIRCLE[2]} />
        <path d={ORANGE_PATH} />
      </g>
      <g fill="#e0fe33">
        <circle cx={LIME_CIRCLE[0]} cy={LIME_CIRCLE[1]} r={LIME_CIRCLE[2]} />
        <path d={LIME_PATH} />
      </g>
    </svg>
  );
}
