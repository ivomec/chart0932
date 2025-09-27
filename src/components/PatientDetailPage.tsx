'use client';

import React from 'react';

export default function PatientDetailPage({ phone }: { phone: string }) {
  return (
    <div>
      <h1>Patient Detail Page</h1>
      <p>Patient Phone: {phone}</p>
    </div>
  );
}
