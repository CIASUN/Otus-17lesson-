import React from 'react';

export function withPageLayout<P>(Component: React.ComponentType<P>) {
  return function WrappedComponent(props: P) {
    return (
      <div style={{ padding: '9rem' }}>
        <Component {...props} />
      </div>
    );
  };
}
