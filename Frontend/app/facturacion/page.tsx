"use client";

import Homepage from '../../Components/Home/homepage';
import { facturacionTabs } from '../../Components/Facturacion/Facturacion';

export default function FacturacionPage() {
  return (
    <Homepage
      menuTitle="Facturación"
      subtabs={facturacionTabs}
      defaultTab="listado"
    />
  );
}

