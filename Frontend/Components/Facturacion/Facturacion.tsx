"use client";

import React, { useState, useMemo } from 'react';
import TabControl, { Tab } from '../Layout/tabControl';
import InvoiceSearchBar from './Widgets/InvoiceSearchBar';
import InvoiceFilters, { InvoiceFilterValues } from './Widgets/InvoiceFilters';
import InvoicesTable, { Invoice } from './Widgets/InvoicesTable';
import BulkActions, { ExportFormat } from './Widgets/BulkActions';
import EmisorData, { EmisorDataData } from './Widgets/EmisorData';
import ReceptorData, { ReceptorDataData } from './Widgets/ReceptorData';
import Conceptos, { Concepto } from './Widgets/Conceptos';
import Impuestos, { ImpuestoData } from './Widgets/Impuestos';
import Totales, { TotalesData } from './Widgets/Totales';
import TimbradoOptions, { TimbradoType } from './Widgets/TimbradoOptions';
import CreditNotesList, { CreditNote } from './Widgets/CreditNotesList';
import CreateCreditNote, { CreditNoteFormData } from './Widgets/CreateCreditNote';
import LinkInvoice, { LinkedInvoice } from './Widgets/LinkInvoice';
import Pagination from '../Productos/Widgets/Pagination';
import styles from './Facturacion.module.css';

// Sample data - replace with actual API call
const sampleInvoices: Invoice[] = [
  {
    id: '1',
    folio: 'FAC-001',
    cliente: 'Juan Pérez',
    rfc: 'PERJ800101ABC',
    fecha: '2024-01-15',
    monto: 15000.00,
    estado: 'pagada',
    uuid: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    id: '2',
    folio: 'FAC-002',
    cliente: 'María García',
    rfc: 'GARM850205DEF',
    fecha: '2024-01-16',
    monto: 8500.50,
    estado: 'pendiente',
  },
  {
    id: '3',
    folio: 'FAC-003',
    cliente: 'Carlos López',
    rfc: 'LOCC900310GHI',
    fecha: '2024-01-17',
    monto: 22000.00,
    estado: 'vencida',
  },
];

const sampleCreditNotes: CreditNote[] = [
  {
    id: '1',
    folio: 'NC-001',
    facturaOriginal: 'FAC-001',
    cliente: 'Juan Pérez',
    fecha: '2024-01-20',
    monto: 1500.00,
    motivo: 'Devolución de mercancía',
    estado: 'aplicada',
  },
  {
    id: '2',
    folio: 'NC-002',
    facturaOriginal: 'FAC-002',
    cliente: 'María García',
    fecha: '2024-01-21',
    monto: 500.00,
    motivo: 'Anulación parcial',
    estado: 'pendiente',
  },
];

// Tab 7.A — Listado de Facturas
const ListadoFacturas = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<InvoiceFilterValues>({ status: 'all' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  // Filter and search invoices
  const filteredInvoices = useMemo(() => {
    let result = [...sampleInvoices];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (invoice) =>
          invoice.folio.toLowerCase().includes(query) ||
          invoice.cliente.toLowerCase().includes(query) ||
          invoice.rfc.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.status && filters.status !== 'all') {
      result = result.filter((invoice) => invoice.estado === filters.status);
    }

    if (filters.startDate && filters.endDate) {
      result = result.filter((invoice) => {
        const invoiceDate = new Date(invoice.fecha);
        const start = new Date(filters.startDate!);
        const end = new Date(filters.endDate!);
        return invoiceDate >= start && invoiceDate <= end;
      });
    }

    if (filters.minAmount !== undefined) {
      result = result.filter((invoice) => invoice.monto >= filters.minAmount!);
    }

    if (filters.maxAmount !== undefined) {
      result = result.filter((invoice) => invoice.monto <= filters.maxAmount!);
    }

    return result;
  }, [searchQuery, filters]);

  // Paginate invoices
  const paginatedInvoices = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredInvoices.slice(startIndex, endIndex);
  }, [filteredInvoices, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: InvoiceFilterValues) => {
    setFilters(newFilters);
  };

  const handleView = (invoice: Invoice) => {
    console.log('View invoice:', invoice);
  };

  const handleDownload = (invoice: Invoice) => {
    console.log('Download invoice:', invoice);
  };

  const handleResend = (invoice: Invoice) => {
    console.log('Resend invoice:', invoice);
  };

  const handleExport = (format: ExportFormat) => {
    console.log('Export invoices:', format, selectedInvoices);
  };

  const handleBulkResend = () => {
    console.log('Bulk resend invoices:', selectedInvoices);
  };

  return (
    <div className={styles.tabContent}>
      <div className={styles.searchSection}>
        <InvoiceSearchBar onSearch={handleSearch} />
        <InvoiceFilters onFilterChange={handleFilterChange} />
      </div>
      <BulkActions
        selectedCount={selectedInvoices.length}
        onExport={handleExport}
        onResend={handleBulkResend}
      />
      <InvoicesTable
        invoices={paginatedInvoices}
        onView={handleView}
        onDownload={handleDownload}
        onResend={handleResend}
      />
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      )}
    </div>
  );
};

// Tab 7.B — Generar Factura
const GenerarFactura = () => {
  const [emisorData, setEmisorData] = useState<EmisorDataData>({
    razonSocial: 'Mi Empresa S.A. de C.V.',
    rfc: 'ABC123456789',
    regimenFiscal: '601',
    direccion: 'Calle Principal 123',
    codigoPostal: '12345',
    ciudad: 'Ciudad de México',
    estado: 'CDMX',
    pais: 'México',
  });

  const [receptorData, setReceptorData] = useState<ReceptorDataData>({
    razonSocial: '',
    rfc: '',
    usoCFDI: '',
    direccion: '',
    codigoPostal: '',
    ciudad: '',
    estado: '',
    pais: 'México',
    email: '',
  });

  const [conceptos, setConceptos] = useState<Concepto[]>([]);
  const [impuestos, setImpuestos] = useState<ImpuestoData[]>([]);
  const [timbradoType, setTimbradoType] = useState<TimbradoType>('cfdi');

  // Calculate totals
  const subtotal = useMemo(() => {
    return conceptos.reduce((sum, c) => sum + c.importe, 0);
  }, [conceptos]);

  const totalImpuestos = useMemo(() => {
    return impuestos.reduce((sum, i) => sum + i.importe, 0);
  }, [impuestos]);

  const totalDescuentos = useMemo(() => {
    return conceptos.reduce((sum, c) => sum + (c.descuento || 0), 0);
  }, [conceptos]);

  const total = subtotal - totalDescuentos + totalImpuestos;

  const totalesData: TotalesData = {
    subtotal,
    descuento: totalDescuentos,
    impuestos: totalImpuestos,
    total,
  };

  return (
    <div className={styles.tabContent}>
      <EmisorData data={emisorData} onChange={setEmisorData} />
      <ReceptorData data={receptorData} onChange={setReceptorData} />
      <Conceptos conceptos={conceptos} onChange={setConceptos} />
      <Impuestos
        impuestos={impuestos}
        subtotal={subtotal - totalDescuentos}
        onChange={setImpuestos}
      />
      <Totales data={totalesData} />
      <TimbradoOptions
        selectedType={timbradoType}
        onTypeChange={setTimbradoType}
      />
      <div className={styles.generateActions}>
        <button className={styles.generateButton}>Generar Factura</button>
        <button className={styles.saveDraftButton}>Guardar Borrador</button>
      </div>
    </div>
  );
};

// Tab 7.C — Notas de Crédito
const NotasCredito = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [linkedInvoice, setLinkedInvoice] = useState<LinkedInvoice | undefined>();

  const handleCreateCreditNote = (data: CreditNoteFormData) => {
    console.log('Create credit note:', data);
    setShowCreateForm(false);
  };

  const handleLinkInvoice = (folio: string) => {
    // TODO: Fetch invoice data
    setLinkedInvoice({
      folio,
      fecha: new Date().toISOString(),
      monto: 10000,
      saldo: 10000,
    });
  };

  const handleUnlinkInvoice = () => {
    setLinkedInvoice(undefined);
  };

  return (
    <div className={styles.tabContent}>
      {!showCreateForm ? (
        <>
          <div className={styles.headerActions}>
            <button
              className={styles.createButton}
              onClick={() => setShowCreateForm(true)}
            >
              + Crear Nota de Crédito
            </button>
          </div>
          <CreditNotesList
            creditNotes={sampleCreditNotes}
            onView={(note) => console.log('View credit note:', note)}
            onDownload={(note) => console.log('Download credit note:', note)}
          />
        </>
      ) : (
        <>
          <CreateCreditNote
            onSubmit={handleCreateCreditNote}
            onCancel={() => setShowCreateForm(false)}
          />
          <LinkInvoice
            linkedInvoice={linkedInvoice}
            onLink={handleLinkInvoice}
            onUnlink={handleUnlinkInvoice}
          />
        </>
      )}
    </div>
  );
};

// Export tabs configuration
export const facturacionTabs: Tab[] = [
  {
    id: 'listado',
    label: 'Tab 7.A — Listado de Facturas',
    component: <ListadoFacturas />,
  },
  {
    id: 'generar',
    label: 'Tab 7.B — Generar Factura',
    component: <GenerarFactura />,
  },
  {
    id: 'notas',
    label: 'Tab 7.C — Notas de Crédito',
    component: <NotasCredito />,
  },
];

// Main Facturacion Component
const Facturacion: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'listado' }) => {
  return (
    <div className={styles.facturacionContainer}>
      {/* Tabs are handled by Homepage component */}
    </div>
  );
};

export default Facturacion;

