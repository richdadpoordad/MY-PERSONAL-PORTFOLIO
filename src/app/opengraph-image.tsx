import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Melese Muche — Software Engineer & Fullstack Developer';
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
          justifyContent: 'space-between',
          backgroundColor: '#0B1120',
          color: '#F1F5F9',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            MM
          </div>
          <span style={{ fontSize: '22px', color: '#94A3B8', fontWeight: 500 }}>
            Software Engineering Portfolio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '72px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Melese Muche
          </div>
          <div
            style={{
              fontSize: '34px',
              fontWeight: 600,
              color: '#22D3EE',
            }}
          >
            Software Engineer · Fullstack Developer
          </div>
          <div style={{ fontSize: '22px', color: '#94A3B8', maxWidth: '880px' }}>
            Next.js · TypeScript · Node.js · PostgreSQL · Prisma · Clean Systems Architecture
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #26324A',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#94A3B8',
          }}
        >
          <span>Ethiopia · Open to SWE Internships & Remote Roles</span>
          <span style={{ color: '#818CF8' }}>github.com/richdadpoordad</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
