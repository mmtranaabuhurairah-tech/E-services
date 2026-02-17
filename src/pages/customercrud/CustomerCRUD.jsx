import React, { useState, useEffect } from 'react';
import CustomerList from './CustomerList';
import CustomerForm from './CustomerForm';
import CustomerView from './CustomerView';
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer, fetchCompanies } from '../../services/api'; // Added fetchCompanies
import { hasPermission } from '../../utils/permissions';

export default function CustomerCRUD({ initialView = 'list' }) {
  const [customers, setCustomers] = useState([]);
  const [companies, setCompanies] = useState([]); // Added state for companies

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCustomers();
    loadCompanies(); // Load companies
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const { data } = await fetchCustomers();
      setCustomers(data);
    } catch (err) {
      console.error("Error loading customers:", err);
      setError("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  // Function to fetch companies
  const loadCompanies = async () => {
    try {
      const { data } = await fetchCompanies();
      setCompanies(data);
    } catch (err) {
      console.error("Error loading companies:", err);
    }
  };

  const [currentScreen, setCurrentScreen] = useState(initialView);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    companyId: '', // Changed to companyId for relationship
    companyName: '', // Kept for text input if needed, but primarily using ID
    status: 'Active',
    profilePicture: null,
    // New fields added
    industry: '',
    businessAlias: '',
    uniqueKey: '',
    country: 'Pakistan',
    state: '',
    postalCode: '',
    taxId: '',
    taxRate: '',
    shippingName: '',
    shippingCountry: '',
    shippingState: '',
    shippingCity: '',
    shippingAddress: '',
    shippingPostalCode: '',
    secondaryEmail: '',
    showEmailInvoice: false,
    whatsapp: '',
    showPhoneInvoice: false,
    dueDateDays: 30,
    website: '',
    notes: ''
  });

  const [pdfLoaded, setPdfLoaded] = useState(false);

  useEffect(() => {
    const loadScripts = async () => {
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
      name: '',
      email: '',
      phone: '',
      city: '',
      address: '',
      companyId: '', // Reset companyId
      companyName: '',
      status: 'Active',
      profilePicture: null,
      industry: '',
      businessAlias: '',
      uniqueKey: '',
      country: 'Pakistan',
      state: '',
      postalCode: '',
      taxId: '',
      taxRate: '',
      shippingName: '',
      shippingCountry: '',
      shippingState: '',
      shippingCity: '',
      shippingAddress: '',
      shippingPostalCode: '',
      secondaryEmail: '',
      showEmailInvoice: false,
      whatsapp: '',
      showPhoneInvoice: false,
      dueDateDays: 30,
      website: '',
      notes: ''
    });
    setCurrentScreen('add');
  };

  const handleEdit = (customer) => {
    setSelectedCustomer(customer);
    setFormData({
      ...customer,
      // Ensure all fields are present to avoid uncontrolled input warnings
      companyId: customer.companyId || '', // Map existing companyId
      companyName: customer.companyName || '',
      businessAlias: customer.businessAlias || '',
      industry: customer.industry || '',
      city: customer.city || '',
      address: customer.address || '',
      state: customer.state || '',
      postalCode: customer.postalCode || '',
      taxId: customer.taxId || '',
      taxRate: customer.taxRate || '',
      shippingName: customer.shippingName || '',
      shippingCountry: customer.shippingCountry || '',
      shippingState: customer.shippingState || '',
      shippingCity: customer.shippingCity || '',
      shippingAddress: customer.shippingAddress || '',
      shippingPostalCode: customer.shippingPostalCode || '',
      secondaryEmail: customer.secondaryEmail || '',
      whatsapp: customer.whatsapp || '',
      website: customer.website || '',
      notes: customer.notes || '',
    });
    setCurrentScreen('edit');
  };

  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setCurrentScreen('view');
  };

  // generateCustomerID removed as backend handles it

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert('Naam, Email aur Phone zaruri hain!');
      return;
    }

    try {
      if (currentScreen === 'edit') {
        const id = selectedCustomer._id || selectedCustomer.id;
        const { data } = await updateCustomer(id, formData);
        setCustomers(customers.map(c =>
          (c._id === id || c.id === id) ? data : c
        ));
        alert('Customer updated successfully!');
      } else {
        const { data } = await createCustomer(formData);
        setCustomers([data, ...customers]);
        alert('Customer created successfully!');
      }

      setCurrentScreen('list');
      setSelectedCustomer(null);
    } catch (err) {
      console.error("Error saving customer:", err);
      alert('Error saving customer. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await deleteCustomer(id);
        setCustomers(customers.filter(c => c._id !== id && c.id !== id));
        if (currentScreen === 'view') {
          const currentId = selectedCustomer._id || selectedCustomer.id;
          if (currentId === id) setCurrentScreen('list');
        }
      } catch (err) {
        console.error("Error deleting customer:", err);
        alert('Error deleting customer.');
      }
    }
  };

  const handleCancel = () => {
    setCurrentScreen('list');
    setSelectedCustomer(null);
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
      doc.text('Customer List Report', 148.5, 20, { align: 'center' });

      doc.setFontSize(12);
      doc.text(`Generated on: ${new Date().toLocaleDateString('en-GB')}`, 148.5, 30, { align: 'center' });

      doc.setTextColor(0, 0, 0);
      doc.setFontSize(11);
      doc.text(`Total Customers: ${customers.length}`, 14, 50);
      doc.text(`Active: ${customers.filter(c => c.status === 'Active').length}`, 14, 57);
      doc.text(`Inactive: ${customers.filter(c => c.status === 'Inactive').length}`, 14, 64);

      const tableData = customers.map(customer => [
        customer.id,
        customer.name,
        customer.email,
        customer.phone,
        customer.Company?.companyName || '-', // Updated to use Company.companyName
        customer.industry || '-',
        customer.city || '-',
        customer.country || '-',
        customer.status
      ]);

      doc.autoTable({
        startY: 75,
        head: [['ID', 'Name', 'Email', 'Phone', 'Company', 'Industry', 'City', 'Country', 'Status']],
        body: tableData,
        theme: 'grid',
        headStyles: {
          fillColor: secondaryColor,
          textColor: [255, 255, 255],
          fontSize: 9,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: {
          fontSize: 8,
          cellPadding: 2
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        columnStyles: {
          0: { cellWidth: 20, halign: 'center' },
          1: { cellWidth: 35 },
          2: { cellWidth: 45 },
          3: { cellWidth: 30 },
          4: { cellWidth: 30 },
          5: { cellWidth: 25 },
          6: { cellWidth: 25 },
          7: { cellWidth: 25 },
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

      doc.save(`Customer_List_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      alert('An error occurred while downloading the PDF. Please try again.');
    }
  };

  const handleDownloadSingleCustomerPDF = (customer) => {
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
      doc.text('Customer Profile', 105, 25, { align: 'center' });

      let yPos = 60;

      // Customer Name & Basic Info
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(18);
      doc.text(customer.name, 14, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Status: ${customer.status} | ID: ${customer.id}`, 14, yPos);
      if (customer.uniqueKey) {
        doc.text(`| Key: ${customer.uniqueKey}`, 70, yPos);
      }
      yPos += 10;

      // Contact Information
      doc.setFillColor(245, 245, 245);
      doc.rect(14, yPos, 182, 8, 'F');
      doc.setTextColor(...primaryColor);
      doc.setFontSize(12);
      doc.text('Contact Information', 16, yPos + 5);
      yPos += 12;

      doc.setTextColor(0, 0, 0);
      doc.setFontSize(9);
      doc.text(`Email: ${customer.email}`, 16, yPos);
      yPos += 6;
      doc.text(`Phone: ${customer.phone}`, 16, yPos);
      yPos += 6;
      if (customer.secondaryEmail) {
        doc.text(`Secondary Email: ${customer.secondaryEmail}`, 16, yPos);
        yPos += 6;
      }
      if (customer.whatsapp) {
        doc.text(`WhatsApp: +92 ${customer.whatsapp}`, 16, yPos);
        yPos += 6;
      }
      if (customer.website) {
        doc.text(`Website: ${customer.website}`, 16, yPos);
        yPos += 6;
      }
      yPos += 4;

      // Company Information
      doc.setFillColor(245, 245, 245);
      doc.rect(14, yPos, 182, 8, 'F');
      doc.setTextColor(...primaryColor);
      doc.setFontSize(12);
      doc.text('Company Information', 16, yPos + 5);
      yPos += 12;

      doc.setTextColor(0, 0, 0);
      doc.setFontSize(9);
      doc.text(`Company: ${customer.Company?.companyName || customer.companyName || 'N/A'}`, 16, yPos); // Using relationship name first
      yPos += 6;
      doc.text(`Industry: ${customer.industry || 'N/A'}`, 16, yPos);
      yPos += 6;
      doc.text(`Business Alias: ${customer.businessAlias || 'N/A'}`, 16, yPos);
      yPos += 10;

      // Billing Address
      doc.setFillColor(245, 245, 245);
      doc.rect(14, yPos, 182, 8, 'F');
      doc.setTextColor(...primaryColor);
      doc.setFontSize(12);
      doc.text('Billing Address', 16, yPos + 5);
      yPos += 12;

      doc.setTextColor(0, 0, 0);
      doc.setFontSize(9);
      doc.text(`Country: ${customer.country || 'N/A'}`, 16, yPos);
      yPos += 6;
      doc.text(`State: ${customer.state || 'N/A'}`, 16, yPos);
      yPos += 6;
      doc.text(`City: ${customer.city || 'N/A'}`, 16, yPos);
      yPos += 6;
      doc.text(`Address: ${customer.address || 'N/A'}`, 16, yPos);
      yPos += 6;
      doc.text(`Postal Code: ${customer.postalCode || 'N/A'}`, 16, yPos);
      yPos += 10;

      // Tax Information
      if (customer.taxId || customer.taxRate) {
        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text('Tax Information', 16, yPos + 5);
        yPos += 12;

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);
        if (customer.taxId) {
          doc.text(`Tax ID/NTN: ${customer.taxId}`, 16, yPos);
          yPos += 6;
        }
        if (customer.taxRate) {
          doc.text(`Tax Rate: ${customer.taxRate}%`, 16, yPos);
          yPos += 6;
        }
        yPos += 4;
      }

      // Shipping Address (if exists)
      if (customer.shippingName || customer.shippingAddress) {
        if (yPos > 240) {
          doc.addPage();
          yPos = 20;
        }

        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text('Shipping Address', 16, yPos + 5);
        yPos += 12;

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);
        if (customer.shippingName) {
          doc.text(`Name: ${customer.shippingName}`, 16, yPos);
          yPos += 6;
        }
        if (customer.shippingCountry) {
          doc.text(`Country: ${customer.shippingCountry}`, 16, yPos);
          yPos += 6;
        }
        if (customer.shippingState) {
          doc.text(`State: ${customer.shippingState}`, 16, yPos);
          yPos += 6;
        }
        if (customer.shippingCity) {
          doc.text(`City: ${customer.shippingCity}`, 16, yPos);
          yPos += 6;
        }
        if (customer.shippingAddress) {
          doc.text(`Address: ${customer.shippingAddress}`, 16, yPos);
          yPos += 6;
        }
        if (customer.shippingPostalCode) {
          doc.text(`Postal Code: ${customer.shippingPostalCode}`, 16, yPos);
          yPos += 6;
        }
      }

      // Notes
      if (customer.notes) {
        if (yPos > 240) {
          doc.addPage();
          yPos = 20;
        }
        yPos += 4;
        doc.setFillColor(245, 245, 245);
        doc.rect(14, yPos, 182, 8, 'F');
        doc.setTextColor(...primaryColor);
        doc.setFontSize(12);
        doc.text('Notes', 16, yPos + 5);
        yPos += 12;

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(9);
        const splitNotes = doc.splitTextToSize(customer.notes, 170);
        doc.text(splitNotes, 16, yPos);
      }

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(140, 142, 145);
      doc.text(
        `Generated on ${new Date().toLocaleDateString('en-GB')} at ${new Date().toLocaleTimeString('en-GB')}`,
        105,
        280,
        { align: 'center' }
      );

      doc.save(`Customer_${customer.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error(error);
      alert('An error occurred while downloading the PDF. Please try again.');
    }
  };

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />

      <style>{`
        :root {
          --primary-color: #000000;
          --secondary-color: #333333;
          --light-bg: #F8F9FA;
          --text-gray: #6C757D;
        }
        
        body {
          background-color: var(--light-bg) !important;
        }
        
        .btn-primary {
          background-color: var(--primary-color) !important;
          border-color: var(--primary-color) !important;
          color: #fff !important;
        }
        
        .btn-primary:hover {
          background-color: var(--secondary-color) !important;
          border-color: var(--secondary-color) !important;
        }
        
        .text-primary {
          color: var(--primary-color) !important;
        }
        
        .bg-primary {
          background-color: var(--primary-color) !important;
        }
        
        .border-primary {
          border-color: var(--primary-color) !important;
        }
        
        .table-primary {
          background-color: #000 !important;
          color: white !important;
        }
        
        .bg-primary.bg-opacity-10 {
          background-color: rgba(0, 0, 0, 0.05) !important;
        }
        
        .text-muted {
          color: var(--text-gray) !important;
        }
      `}</style>

      <div className="d-flex min-vh-100">
        <div className="flex-grow-1 py-4 px-4">
          <div className="container-fluid">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted">Loading customers...</p>
              </div>
            ) : error ? (
              <div className="alert alert-danger" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
                <button className="btn btn-sm btn-outline-danger ms-3" onClick={() => loadCustomers()}>Try Again</button>
              </div>
            ) : (
              <>
                {currentScreen === 'list' && (
                  <CustomerList
                    customers={customers}
                    onAdd={hasPermission('customers', 'create') ? handleAdd : null}
                    onEdit={hasPermission('customers', 'update') ? handleEdit : null}
                    onView={hasPermission('customers', 'read') ? handleView : null}
                    onDelete={hasPermission('customers', 'delete') ? handleDelete : null}
                    onDownloadPDF={hasPermission('customers', 'read') ? handleDownloadPDF : null}
                    onDownloadSinglePDF={hasPermission('customers', 'read') ? handleDownloadSingleCustomerPDF : null}
                  />
                )}

                {(currentScreen === 'add' || currentScreen === 'edit') && (
                  <CustomerForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                    isEditMode={currentScreen === 'edit'}
                    companies={companies} // Passing companies list
                  />
                )}

                {currentScreen === 'view' && (
                  <CustomerView
                    customer={selectedCustomer}
                    onEdit={hasPermission('customers', 'update') ? handleEdit : null}
                    onDelete={hasPermission('customers', 'delete') ? handleDelete : null}
                    onBack={handleCancel}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}