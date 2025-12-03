"use client";

import Homepage from '../../Components/Home/homepage';
import { clientesTabs } from '../../Components/Clientes/Clientes';

export default function ClientesPage() {
  return (
    <Homepage
      menuTitle="Gestión de Clientes"
      subtabs={clientesTabs}
      defaultTab="listado"
    />
  );
}

