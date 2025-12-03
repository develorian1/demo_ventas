"use client";

import Homepage from '../../Components/Home/homepage';
import { serviciosTabs } from '../../Components/Servicios/Servicios';

export default function ServiciosPage() {
  return (
    <Homepage
      menuTitle="Catálogo de Servicios"
      subtabs={serviciosTabs}
      defaultTab="listado"
    />
  );
}

