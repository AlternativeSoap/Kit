import { ImageResponse } from "next/og";

/** Shared Kit home-screen / favicon mark. Soft case with three tool bars. */
export function kitIconResponse(size: number) {
  const pad = size * 0.12;
  const radius = size * 0.28;
  const barW = size * 0.1;
  const barR = barW * 0.5;
  const gap = size * 0.06;
  const left = pad + size * 0.18;
  const bars = [
    { h: size * 0.28, y: size * 0.42 },
    { h: size * 0.4, y: size * 0.3 },
    { h: size * 0.34, y: size * 0.36 },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafaf8",
        }}
      >
        <div
          style={{
            width: size - pad * 2,
            height: size - pad * 2,
            borderRadius: radius,
            background: "#e8efe9",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap,
            paddingBottom: size * 0.22,
          }}
        >
          {bars.map((bar, i) => (
            <div
              key={i}
              style={{
                width: barW,
                height: bar.h,
                borderRadius: barR,
                background: "#3f5d45",
                marginLeft: i === 0 ? left * 0.15 : 0,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
    },
  );
}
