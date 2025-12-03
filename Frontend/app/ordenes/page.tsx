"use client";

import Homepage from '../../Components/Home/homepage';
import { ordenesTabs } from '../../Components/Ordenes/Ordenes';

export default function OrdenesPage() {
  return (
    <Homepage
      menuTitle="Órdenes de Venta"
      subtabs={ordenesTabs}
      defaultTab="listado"
    />
  );
}

