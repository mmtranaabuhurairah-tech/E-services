import React, { useState, useEffect } from 'react';
import CompanyList from './CompanyList';
import CompanyForm from './CompanyForm';
import CompanyView from './CompanyView';
import { hasPermission } from '../../utils/permissions';
import { fetchCompanies, createCompany, updateCompany, deleteCompany } from '../../services/api';

export default function CompanyCRUD({ initialView = 'list' }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    setLoading(true);
    try {
      const { data } = await fetchCompanies();
      setCompanies(data);
    } catch (err) {
      console.error("Error loading companies:", err);
      setError("Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  const [currentScreen, setCurrentScreen] = useState(initialView);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    tradeName: '',
    registrationNumber: '',
    email: '',
    phone: '',
    companyType: '',
    industry: '',
    businessAlias: '',
    uniqueKey: '',
    companyStatus: 'Active',
    logo: null,

    // Address
    country: 'Pakistan',
    state: '',
    city: '',
    streetAddress: '',
    postalCode: '',

    // Shipping
    shippingName: '',
    shippingCountry: '',
    shippingState: '',
    shippingCity: '',
    shippingAddress: '',
    shippingPostalCode: '',

    // Tax & Legal
    taxId: '',
    taxRate: '',
    vatNumber: '',
    chamberOfCommerceNumber: '',
    legalStatus: '',
    incorporationDate: '',
    established: '',
    fiscalYearEnd: '',

    // Banking
    bankAccounts: [],

    // Management
    ceo: '',
    chairman: '',
    cfo: '',
    coo: '',
    numberOfEmployees: '',
    annualRevenue: '',

    // Additional
    secondaryEmail: '',
    showEmailInvoice: false,
    whatsapp: '',
    showPhoneInvoice: false,
    fax: '',
    website: '',
    signatures: [],
    businessDescription: '',
    notes: ''
  });

  const [pdfLoaded, setPdfLoaded] = useState(false);

  useEffect(() => {
    const loadScripts = async () => {
      if (window.jspdf) {
        setPdfLoaded(true);
        return;
      }

      const jsPDFScript = document.createElement('script');
      jsPDFScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      jsPDFScript.async = true;

      const autoTableScript = document.createElement('script');
      autoTableScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js';
      autoTableScript.async = true;

      jsPDFScript.onload = () => {
        document.body.appendChild(autoTableScript);
      };

      autoTableScript.onload = () => {
        setPdfLoaded(true);
      };

      document.body.appendChild(jsPDFScript);
    };

    loadScripts();
  }, []);

  const handleAdd = () => {
    setFormData({
      companyName: '',
      tradeName: '',
      registrationNumber: '',
      email: '',
      phone: '',
      companyType: '',
      industry: '',
      businessAlias: '',
      uniqueKey: '',
      companyStatus: 'Active',
      logo: null,
      country: 'Pakistan',
      state: '',
      city: '',
      streetAddress: '',
      postalCode: '',
      shippingName: '',
      shippingCountry: '',
      shippingState: '',
      shippingCity: '',
      shippingAddress: '',
      shippingPostalCode: '',
      taxId: '',
      taxRate: '',
      vatNumber: '',
      chamberOfCommerceNumber: '',
      legalStatus: '',
      incorporationDate: '',
      established: '',
      fiscalYearEnd: '',
      bankAccounts: [],
      ceo: '',
      chairman: '',
      cfo: '',
      coo: '',
      numberOfEmployees: '',
      annualRevenue: '',
      secondaryEmail: '',
      showEmailInvoice: false,
      whatsapp: '',
      showPhoneInvoice: false,
      fax: '',
      website: '',
      signatures: [],
      businessDescription: '',
      notes: ''
    });
    setCurrentScreen('add');
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    // Map backend 'banks' to frontend 'bankAccounts' for the form
    setFormData({
      ...company,
      bankAccounts: company.banks || company.bankAccounts || []
    });
    setCurrentScreen('edit');
  };

  const handleView = (company) => {
    setSelectedCompany(company);
    setCurrentScreen('view');
  };

  // generateCompanyID removed as backend handles IDs

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.companyName || !formData.email || !formData.phone) {
      alert('Company Name, Email aur Phone zaruri hain!');
      return;
    }

    try {
      if (currentScreen === 'edit') {
        // ID handling: MongoDB uses _id, but frontend might expect 'id' or '_id'. 
        // We'll trust the API response to handle it.
        // If formData comes from MongoDB, it will have _id. 
        // If the table uses .id, we might need to map it.
        // For now, let's assume the component prop passing is consistent.
        const id = selectedCompany._id || selectedCompany.id;
        const { data } = await updateCompany(id, formData);

        setCompanies(companies.map(c =>
          (c._id === id || c.id === id) ? data : c
        ));
        alert('Company updated successfully!');
      } else {
        const { data } = await createCompany(formData);
        setCompanies([data, ...companies]);
        alert('Company created successfully!');
      }

      setCurrentScreen('list');
      setSelectedCompany(null);
    } catch (err) {
      console.error("Error saving company:", err);
      const serverError = err.response?.data?.message || err.message || 'Unknown error';
      alert(`Error saving company: ${serverError}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await deleteCompany(id);
        setCompanies(companies.filter(c => c._id !== id && c.id !== id)); // Handle both ID types
        if (currentScreen === 'view') {
          const currentId = selectedCompany._id || selectedCompany.id;
          if (currentId === id) setCurrentScreen('list');
        }
      } catch (err) {
        console.error("Error deleting company:", err);
        alert('Error deleting company.');
      }
    }
  };

  const handleCancel = () => {
    setCurrentScreen('list');
    setSelectedCompany(null);
  };

  const handleDownloadPDF = () => {
    if (!pdfLoaded || !window.jspdf) {
      alert('The PDF library is loading. Please wait a few seconds!');
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF('landscape');

      const primaryColor = [57, 117, 104];
      const secondaryColor = [67, 138, 122];

      doc.setFillColor(...primaryColor);
      doc.rect(0, 0, 297, 40, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.text('Company List Report', 148.5, 20, { align: 'center' });

      doc.setFontSize(12);
      doc.text(`Generated on: ${new Date().toLocaleDateString('en-GB')}`, 148.5, 30, { align: 'center' });

      doc.setTextColor(0, 0, 0);
      doc.setFontSize(11);
      doc.text(`Total Companies: ${companies.length}`, 14, 50);
      doc.text(`Active: ${companies.filter(c => c.companyStatus === 'Active').length}`, 14, 57);

      const tableData = companies.map(company => [
        company.id,
        company.companyName,
        company.registrationNumber || '-',
        company.email,
        company.phone,
        company.industry || '-',
        company.city || '-',
        company.country || '-',
        company.companyStatus
      ]);

      doc.autoTable({
        startY: 75,
        head: [['ID', 'Name', 'Registration', 'Email', 'Phone', 'Industry', 'City', 'Country', 'Status']],
        body: tableData,
        theme: 'grid',
        headStyles: {
          fillColor: secondaryColor,
          textColor: [255, 255, 255],
          fontSize: 9,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: { fontSize: 8, cellPadding: 2 },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        columnStyles: {
          0: { cellWidth: 15, halign: 'center' },
          1: { cellWidth: 40 },
          8: { cellWidth: 20, halign: 'center' }
        }
      });

      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(140, 142, 145);
        doc.text(
          `Page ${i} of ${pageCount}`,
          148.5,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }

      doc.save(`Company_List_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error(error);
      alert('An error occurred while downloading the PDF.');
    }
  };

  const handleDownloadSingleCompanyPDF = (company) => {
    if (!pdfLoaded || !window.jspdf) {
      alert('The PDF library is currently loading. Please wait a few seconds!');
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const primaryColor = [57, 117, 104];

      doc.setFillColor(...primaryColor);
      doc.rect(0, 0, 210, 40, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text('Company Profile', 105, 25, { align: 'center' });

      let yPos = 60;

      // Basic Info
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(18);
      doc.text(company.companyName, 14, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Status: ${company.companyStatus} | Reg: ${company.registrationNumber || 'N/A'}`, 14, yPos);
      if (company.uniqueKey) {
        doc.text(`| Key: ${company.uniqueKey}`, 90, yPos);
      }
      yPos += 10;

      const addSection = (title, items) => {
        if (yPos > 240) { doc.addPage(); yPos = 20; }

        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text(title, 16, yPos + 5);
        yPos += 12;

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);

        items.forEach(item => {
          if (item.value) {
            doc.text(`${item.label}: ${item.value}`, 16, yPos);
            yPos += 6;
          }
        });
        yPos += 4;
      };

      addSection('Contact Information', [
        { label: 'Email', value: company.email },
        { label: 'Phone', value: company.phone },
        { label: 'Website', value: company.website },
        { label: 'WhatsApp', value: company.whatsapp ? `+92 ${company.whatsapp}` : '' }
      ]);

      addSection('Address', [
        { label: 'Street', value: company.streetAddress },
        { label: 'City', value: company.city },
        { label: 'State', value: company.state },
        { label: 'Country', value: company.country },
        { label: 'Postal Code', value: company.postalCode }
      ]);

      if (company.taxId || company.vatNumber) {
        addSection('Tax Information', [
          { label: 'Tax ID', value: company.taxId },
          { label: 'VAT Number', value: company.vatNumber },
          { label: 'Tax Rate', value: company.taxRate ? `${company.taxRate}%` : '' }
        ]);
      }

      const displayBanks = company.banks || company.bankAccounts || [];
      if (displayBanks.length > 0) {
        if (yPos > 240) { doc.addPage(); yPos = 20; }

        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text('Banking Information', 16, yPos + 5);
        yPos += 12;

        displayBanks.forEach((account, index) => {
          if (yPos > 270) { doc.addPage(); yPos = 20; }

          doc.setTextColor(0, 0, 0);
          doc.setFontSize(10);
          if (displayBanks.length > 1) {
            doc.setFont(undefined, 'bold');
            doc.text(`Account #${index + 1}`, 16, yPos);
            doc.setFont(undefined, 'normal');
            yPos += 6;
          }

          doc.setFontSize(9);
          const bankItems = [
            { label: 'Bank Name', value: account.bankName },
            { label: 'Account #', value: account.accountNumber },
            { label: 'IBAN', value: account.iban },
            { label: 'SWIFT', value: account.swiftCode },
            { label: 'Routing', value: account.routingNumber },
            { label: 'Branch', value: account.bankBranch }
          ];

          bankItems.forEach(item => {
            if (item.value) {
              doc.text(`${item.label}: ${item.value}`, 16, yPos);
              yPos += 5;
            }
          });
          yPos += 4; // Spacing between accounts
        });
      }

      if (company.signatures && company.signatures.length > 0) {
        if (yPos > 240) { doc.addPage(); yPos = 20; }

        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text('Authorized Signatures', 16, yPos + 5);
        yPos += 20;

        company.signatures.forEach((sig) => {
          if (yPos > 250) { doc.addPage(); yPos = 20; }

          if (sig.url) {
            try {
              const imgProps = doc.getImageProperties(sig.url);
              const width = 40;
              const height = (imgProps.height * width) / imgProps.width;
              doc.addImage(sig.url, 'JPEG', 16, yPos, width, height);

              doc.setTextColor(0, 0, 0);
              doc.setFontSize(9);
              doc.text(sig.label || 'Signature', 16, yPos + height + 5);

              yPos += height + 15;
            } catch (err) {
              console.warn("Could not add signature image to PDF", err);
            }
          }
        });
      }

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(140, 142, 145);
      doc.text(
        `Generated on ${new Date().toLocaleDateString('en-GB')}`,
        105,
        280,
        { align: 'center' }
      );

      doc.save(`Company_${company.companyName.replace(/\s+/g, '_')}_Profile.pdf`);
    } catch (error) {
      console.error(error);
      alert('An error occurred while downloading the PDF.');
    }
  };

  return (
    <>
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" rel="stylesheet" />

      <style>{`
        :root {
          --primary-color: #000000;
          --secondary-color: #333333;
          --light-bg: #F8F9FA;
          --text-gray: #6C757D;
        }
        body { background-color: var(--light-bg) !important; }
        .btn-primary { background-color: var(--primary-color) !important; border-color: var(--primary-color) !important; color: #fff !important; }
        .btn-primary:hover { background-color: var(--secondary-color) !important; border-color: var(--secondary-color) !important; }
        .text-primary { color: var(--primary-color) !important; }
        .bg-primary { background-color: var(--primary-color) !important; }
        .border-primary { border-color: var(--primary-color) !important; }
        .table-primary { background-color: #000 !important; color: white !important; }
        .bg-primary.bg-opacity-10 { background-color: rgba(0, 0, 0, 0.05) !important; }
        .text-muted { color: var(--text-gray) !important; }
      `}</style>

      <div className="d-flex min-vh-100">
        <div className="flex-grow-1 py-4 px-4">
          <div className="container-fluid">
            {currentScreen === 'list' && (
              <CompanyList
                companies={companies}
                onAdd={hasPermission('companies', 'create') ? handleAdd : null}
                onEdit={hasPermission('companies', 'update') ? handleEdit : null}
                onView={hasPermission('companies', 'read') ? handleView : null}
                onDelete={hasPermission('companies', 'delete') ? handleDelete : null}
                onDownloadPDF={hasPermission('companies', 'read') ? handleDownloadPDF : null}
                onDownloadSinglePDF={hasPermission('companies', 'read') ? handleDownloadSingleCompanyPDF : null}
              />
            )}

            {(currentScreen === 'add' || currentScreen === 'edit') && (
              <CompanyForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isEditMode={currentScreen === 'edit'}
              />
            )}

            {currentScreen === 'view' && (
              <CompanyView
                company={selectedCompany}
                onEdit={hasPermission('companies', 'update') ? handleEdit : null}
                onDelete={hasPermission('companies', 'delete') ? handleDelete : null}
                onBack={handleCancel}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}