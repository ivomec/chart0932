'use client';

import React from 'react';

export default function GuardianDetailPage({ phone }: { phone: string }) {
  return (
    <div>
      <h1>Guardian Detail Page</h1>
      <p>Guardian Phone: {phone}</p>
    </div>
  );
}
