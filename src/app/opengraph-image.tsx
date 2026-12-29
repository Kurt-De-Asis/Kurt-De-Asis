import { ImageResponse } from 'next/og';
import { personalInfo } from '@/constants/data';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0b0d11',
          color: '#f1f3f7',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: '0.12em',
            color: '#7aa2f7',
            textTransform: 'uppercase',
            marginBottom: 32,
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.1 }}>
          {personalInfo.name}
        </div>
        <div style={{ fontSize: 36, color: '#9aa4b5', marginTop: 28 }}>
          {personalInfo.title}
        </div>
        <div
          style={{
            marginTop: 56,
            height: 4,
            width: 96,
            background: '#7aa2f7',
          }}
        />
      </div>
    ),
    size
  );
}
