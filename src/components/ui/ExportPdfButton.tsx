'use client';

import { BrutalistButton } from './BrutalistButton';
import { Printer } from 'lucide-react';

export function ExportPdfButton() {
  return (
    <BrutalistButton onClick={() => window.print()} variant="secondary" className="hide-on-print" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Printer size={20} />
      GERAR PDF
    </BrutalistButton>
  );
}