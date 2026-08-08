import React from 'react';

const SkeletonLoader = () => {
  return (
    <div style={{ padding: '2rem' }}>
      {/* Hero Skeleton */}
      <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', marginBottom: '4rem' }}>
        <div style={{ flex: 1 }}>
          <div style={{ width: '150px', height: '32px', background: 'var(--medium-gray)', borderRadius: '30px', marginBottom: '1.5rem' }} />
          <div style={{ width: '400px', height: '60px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1.5rem' }} />
          <div style={{ width: '520px', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
          <div style={{ width: '520px', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '2.5rem' }} />
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <div style={{ width: '140px', height: '48px', background: 'var(--medium-gray)', borderRadius: '12px' }} />
            <div style={{ width: '140px', height: '48px', background: 'var(--medium-gray)', borderRadius: '12px' }} />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '280px', height: '280px', background: 'var(--medium-gray)', borderRadius: '50%' }} />
        </div>
      </section>

      {/* About Section Skeleton */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ width: '200px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 3rem' }} />
        <div style={{ padding: '3.5rem', background: 'var(--light-gray)', borderRadius: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div>
            <div style={{ width: '200px', height: '36px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1.5rem' }} />
            <div style={{ width: '100%', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
            <div style={{ width: '100%', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
            <div style={{ width: '80%', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1.5rem' }} />
            <div style={{ width: '100%', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
            <div style={{ width: '90%', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ padding: '1.5rem', background: 'var(--light-gray)', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 0.5rem' }} />
                <div style={{ width: '80px', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section Skeleton */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ width: '150px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 3rem' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ padding: '2rem', background: 'var(--light-gray)', borderRadius: '16px' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--medium-gray)', borderRadius: '12px', marginBottom: '1rem' }} />
              <div style={{ width: '150px', height: '24px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1rem' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} style={{ width: '80px', height: '24px', background: 'var(--medium-gray)', borderRadius: '16px' }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section Skeleton */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ width: '150px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 3rem' }} />
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ width: '80px', height: '36px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ background: 'var(--light-gray)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '180px', background: 'var(--medium-gray)' }} />
              <div style={{ padding: '1.5rem' }}>
                <div style={{ width: '200px', height: '28px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.75rem' }} />
                <div style={{ width: '100%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '100%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '60%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1rem' }} />
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  {[1, 2, 3].map((j) => (
                    <div key={j} style={{ width: '60px', height: '24px', background: 'var(--medium-gray)', borderRadius: '16px' }} />
                  ))}
                </div>
                <div style={{ width: '80px', height: '36px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section Skeleton */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ width: '200px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 3rem' }} />
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', position: 'relative' }}>
              <div style={{ width: '120px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', flexShrink: 0 }} />
              <div style={{ flex: 1, padding: '1.5rem', background: 'var(--light-gray)', borderRadius: '12px' }}>
                <div style={{ width: '180px', height: '24px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '140px', height: '20px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1rem' }} />
                <div style={{ width: '100%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '100%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '70%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section Skeleton */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ width: '120px', height: '40px', background: 'var(--medium-gray)', borderRadius: '8px', margin: '0 auto 3rem' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div style={{ padding: '2.5rem', background: 'var(--light-gray)', borderRadius: '16px' }}>
            <div style={{ width: '150px', height: '32px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '1rem' }} />
            <div style={{ width: '100%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
            <div style={{ width: '90%', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '2.5rem' }} />
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--medium-gray)', borderRadius: '12px' }} />
                <div>
                  <div style={{ width: '120px', height: '18px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.25rem' }} />
                  <div style={{ width: '180px', height: '16px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '2.5rem', background: 'var(--light-gray)', borderRadius: '16px' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ marginBottom: '1.5rem' }}>
                <div style={{ width: '80px', height: '18px', background: 'var(--medium-gray)', borderRadius: '8px', marginBottom: '0.5rem' }} />
                <div style={{ width: '100%', height: '44px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
              </div>
            ))}
            <div style={{ width: '100%', height: '48px', background: 'var(--medium-gray)', borderRadius: '8px' }} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkeletonLoader;
