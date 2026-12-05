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
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              backgroundColor: '#050507',
              border: '1.5px solid rgba(223, 191, 106, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
              <path
                d="M8 25V7L16 14L24 7V25"
                stroke="#DFBF6A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 13L16 21L24 13"
                stroke="#DFBF6A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span style={{ fontSize: '22px', color: '#94A3B8', fontWeight: 500 }}>
            MELESE · Software Engineer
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
