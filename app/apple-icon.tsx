import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        }}
      >
        <div
          style={{
            fontSize: 90,
            fontWeight: 700,
            color: 'rgb(74, 222, 128)',
          }}
        >
          A
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
