"use client";

import Homepage from '../../Components/Home/homepage';
import { productosTabs } from '../../Components/Productos/Productos';

export default function ProductosPage() {
  return (
    <Homepage
      menuTitle="Catálogo de Productos"
      subtabs={productosTabs}
      defaultTab="listado"
    />
  );
}

