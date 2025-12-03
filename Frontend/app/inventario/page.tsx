"use client";

import Homepage from '../../Components/Home/homepage';
import { inventarioTabs } from '../../Components/Inventario/Inventario';

export default function InventarioPage() {
  return (
    <Homepage
      menuTitle="Gestión de Inventario"
      subtabs={inventarioTabs}
      defaultTab="stock-actual"
    />
  );
}

