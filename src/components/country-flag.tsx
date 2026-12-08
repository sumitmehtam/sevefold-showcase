import { type ReactElement, useId } from "react";

export type CountryCode = "US" | "GB" | "CA" | "AU" | "AE" | "SG";

export const countryNames: Record<CountryCode, string> = {
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  AE: "United Arab Emirates",
  SG: "Singapore",
};

const starPoints = (cx: number, cy: number, outer: number, inner: number, points: number) =>
  Array.from({ length: points * 2 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = (Math.PI / points) * index - Math.PI / 2;

    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");

const UnionJack = ({ id }: { id: string }) => (
  <>
    <clipPath id={`${id}-t`}>
      <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
    </clipPath>
    <rect width="60" height="30" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}-t)`} stroke="#C8102E" strokeWidth="4" />
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
  </>
);

const MAPLE_LEAF =
  "m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z";

const usStars = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: row % 2 === 0 ? 6 : 5 }, (_, column) => ({
    x: 6.33 + column * 12.67 + (row % 2 === 0 ? 0 : 6.33),
    y: 5.38 + row * 5.38,
  })),
).flat();

const singaporeStars = Array.from({ length: 5 }, (_, index) => {
  const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;

  return { x: 20.5 + 4 * Math.cos(angle), y: 10.5 + 4 * Math.sin(angle) };
});

const flags: Record<CountryCode, (id: string) => { viewBox: string; align: string; body: ReactElement }> = {
  US: () => ({
    viewBox: "0 0 190 100",
    align: "xMinYMid",
    body: (
      <>
        <rect width="190" height="100" fill="#B22234" />
        {[1, 3, 5, 7, 9, 11].map((stripe) => (
          <rect key={stripe} y={(100 / 13) * stripe} width="190" height={100 / 13} fill="#fff" />
        ))}
        <rect width="76" height={(100 / 13) * 7} fill="#3C3B6E" />
        {usStars.map((star) => (
          <polygon key={`${star.x}-${star.y}`} points={starPoints(star.x, star.y, 2.4, 0.95, 5)} fill="#fff" />
        ))}
      </>
    ),
  }),
  GB: (id) => ({
    viewBox: "0 0 60 30",
    align: "xMidYMid",
    body: <UnionJack id={id} />,
  }),
  CA: () => ({
    viewBox: "0 0 40 20",
    align: "xMidYMid",
    body: (
      <>
        <rect width="40" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#D52B1E" />
        <rect x="30" width="10" height="20" fill="#D52B1E" />
        <path d={MAPLE_LEAF} fill="#D52B1E" transform="translate(20 9.9) scale(0.0036)" />
      </>
    ),
  }),
  AU: (id) => ({
    viewBox: "0 0 60 30",
    align: "xMinYMid",
    body: (
      <>
        <rect width="60" height="30" fill="#012169" />
        <svg width="30" height="15" viewBox="0 0 60 30">
          <UnionJack id={id} />
        </svg>
        <polygon points={starPoints(15, 22.5, 4.5, 2, 7)} fill="#fff" />
        <polygon points={starPoints(45, 25, 2.1, 0.95, 7)} fill="#fff" />
        <polygon points={starPoints(37.5, 13.1, 2.1, 0.95, 7)} fill="#fff" />
        <polygon points={starPoints(45, 5, 2.1, 0.95, 7)} fill="#fff" />
        <polygon points={starPoints(51.7, 11.1, 2.1, 0.95, 7)} fill="#fff" />
        <polygon points={starPoints(48, 16.3, 1.25, 0.5, 5)} fill="#fff" />
      </>
    ),
  }),
  AE: () => ({
    viewBox: "0 0 12 6",
    align: "xMinYMid",
    body: (
      <>
        <rect width="12" height="2" fill="#00732F" />
        <rect y="2" width="12" height="2" fill="#fff" />
        <rect y="4" width="12" height="2" fill="#000" />
        <rect width="3" height="6" fill="#FF0000" />
      </>
    ),
  }),
  SG: () => ({
    viewBox: "0 0 60 40",
    align: "xMinYMid",
    body: (
      <>
        <rect width="60" height="40" fill="#fff" />
        <rect width="60" height="20" fill="#EF3340" />
        <circle cx="14" cy="10.5" r="7" fill="#fff" />
        <circle cx="17.2" cy="10.5" r="7" fill="#EF3340" />
        {singaporeStars.map((star) => (
          <polygon key={`${star.x}`} points={starPoints(star.x, star.y, 1.5, 0.6, 5)} fill="#fff" />
        ))}
      </>
    ),
  }),
};

export const CountryFlag = ({ code, className }: { code: CountryCode; className?: string }) => {
  const id = useId().replace(/:/g, "");
  const { viewBox, align, body } = flags[code](`flag-${id}`);

  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={`${align} slice`}
      role="img"
      aria-label={`${countryNames[code]} flag`}
    >
      <title>{countryNames[code]}</title>
      {body}
    </svg>
  );
};
