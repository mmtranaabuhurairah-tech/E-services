import React, { useState } from 'react';

export default function CompanyList({ companies = [], onAddNew, onEdit, onView, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Safe guard: companies hamesha array rahega
  const safeCompanies = Array.isArray(companies) ? companies : [];

  // Filter companies
  const filteredCompanies = safeCompanies.filter(company => {
    const matchesSearch =
      (company.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (company.registrationNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (company.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (company.city || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'All' || company.companyStatus === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCompanies = filteredCompanies.slice(indexOfFirstItem, indexOfLastItem);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterStatus]);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const generateSingleCompanyPDF = (company) => {
    const printWindow = window.open('', '_blank');
    const logoHTML = company.logo 
      ? `<img src="${company.logo}" alt="Company Logo" style="width: 120px; height: 120px; object-fit: cover; border-radius: 8px; border: 3px solid #387569;" />`
      : `<div style="width: 120px; height: 120px; border: 3px dashed #387569; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #e7f1ff; color: #387569; font-size: 48px;">
          <i class="bi bi-building"></i>
        </div>`;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${company.companyName} - Company Details</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/font/bootstrap-icons.min.css" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; color: #333; }
          .header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 3px solid #387569; }
          .header h1 { color: #387569; margin: 15px 0 5px; font-size: 28px; }
          .header p { color: #666; font-size: 14px; }
          .section { margin: 25px 0; }
          .section-title { background: #387569; color: white; padding: 10px 15px; font-size: 16px; font-weight: bold; margin-bottom: 15px; border-radius: 5px; }
          .section-title i { margin-right: 8px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
          .info-item { padding: 8px; }
          .info-label { font-weight: bold; color: #555; font-size: 13px; margin-bottom: 3px; }
          .info-label i { margin-right: 5px; color: #387569; }
          .info-value { color: #333; font-size: 14px; padding-left: 5px; }
          .full-width { grid-column: 1 / -1; }
          .badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: bold; }
          .badge-success { background: #198754; color: white; }
          .badge-danger { background: #dc3545; color: white; }
          .badge-warning { background: #ffc107; color: #000; }
          @media print {
            body { padding: 20px; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          ${logoHTML}
          <h1>${company.companyName}</h1>
          ${company.tradeName ? `<p>Trading as: <strong>${company.tradeName}</strong></p>` : ''}
          ${company.businessAlias ? `<p>Alias: ${company.businessAlias}</p>` : ''}
        </div>

        <div class="section">
          <div class="section-title"><i class="bi bi-info-circle"></i>Basic Information</div>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label"><i class="bi bi-file-text"></i>Registration Number</div>
              <div class="info-value">${company.registrationNumber}</div>
            </div>
            ${company.uniqueKey ? `
            <div class="info-item">
              <div class="info-label"><i class="bi bi-key"></i>Unique Key</div>
              <div class="info-value">${company.uniqueKey}</div>
            </div>` : ''}
            ${company.industry ? `
            <div class="info-item">
              <div class="info-label"><i class="bi bi-briefcase"></i>Industry</div>
              <div class="info-value">${company.industry}</div>
            </div>` : ''}
            ${company.companyType ? `
            <div class="info-item">
              <div class="info-label"><i class="bi bi-building-check"></i>Company Type</div>
              <div class="info-value">${company.companyType}</div>
            </div>` : ''}
            <div class="info-item">
              <div class="info-label"><i class="bi bi-check-circle"></i>Status</div>
              <div class="info-value">
                <span class="badge ${company.companyStatus === 'Active' ? 'badge-success' : company.companyStatus === 'Inactive' ? 'badge-danger' : 'badge-warning'}">
                  ${company.companyStatus}
                </span>
              </div>
            </div>
            ${company.incorporationDate ? `
            <div class="info-item">
              <div class="info-label"><i class="bi bi-calendar-event"></i>Incorporation Date</div>
              <div class="info-value">${new Date(company.incorporationDate).toLocaleDateString('en-GB')}</div>
            </div>` : ''}
          </div>
        </div>

        <div class="section">
          <div class="section-title"><i class="bi bi-telephone"></i>Contact Information</div>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label"><i class="bi bi-envelope"></i>Email</div>
              <div class="info-value">${company.email}</div>
            </div>
            <div class="info-item">
              <div class="info-label"><i class="bi bi-phone"></i>Phone</div>
              <div class="info-value">${company.phone}</div>
            </div>
            ${company.website ? `
            <div class="info-item">
              <div class="info-label"><i class="bi bi-globe"></i>Website</div>
              <div class="info-value">${company.website}</div>
            </div>` : ''}
          </div>
        </div>

        <div class="section">
          <div class="section-title"><i class="bi bi-geo-alt"></i>Address Information</div>
          <div class="info-grid">
            <div class="info-item full-width">
              <div class="info-label"><i class="bi bi-house"></i>Address</div>
              <div class="info-value">
                ${company.streetAddress}<br/>
                ${company.city}${company.state ? `, ${company.state}` : ''} ${company.postalCode || ''}<br/>
                ${company.country}
              </div>
            </div>
          </div>
        </div>

        ${company.businessDescription ? `
        <div class="section">
          <div class="section-title"><i class="bi bi-chat-left-text"></i>Business Description</div>
          <div class="info-item full-width">
            <div class="info-value">${company.businessDescription}</div>
          </div>
        </div>` : ''}

        <div class="no-print" style="margin-top: 40px; text-align: center; padding: 20px; border-top: 2px dashed #ccc;">
          <button onclick="window.print()" style="padding: 12px 30px; background: #387569; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer; margin-right: 10px;">
            <i class="bi bi-printer"></i> Print PDF
          </button>
          <button onclick="window.close()" style="padding: 12px 30px; background: #6c757d; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer;">
            <i class="bi bi-x-circle"></i> Close
          </button>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const generateAllCompaniesPDF = () => {
    if (safeCompanies.length === 0) {
      alert('Abhi tak koi company register nahi hui!');
      return;
    }

    const printWindow = window.open('', '_blank');
    
    const companiesHTML = safeCompanies.map((company, index) => `
      <tr>
        <td style="text-align: center; border: 1px solid #ddd; padding: 10px;">${index + 1}</td>
        <td style="border: 1px solid #ddd; padding: 10px; font-weight: bold;">${company.companyName}</td>
        <td style="border: 1px solid #ddd; padding: 10px;">${company.registrationNumber}</td>
        <td style="border: 1px solid #ddd; padding: 10px;">${company.email}</td>
        <td style="border: 1px solid #ddd; padding: 10px;">${company.phone}</td>
        <td style="border: 1px solid #ddd; padding: 10px;">${company.city || '-'}</td>
        <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">
          <span class="badge ${company.companyStatus === 'Active' ? 'badge-success' : company.companyStatus === 'Inactive' ? 'badge-danger' : 'badge-warning'}">
            ${company.companyStatus}
          </span>
        </td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>All Companies Report</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/font/bootstrap-icons.min.css" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
          .header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 3px solid #387569; }
          .header h1 { color: #387569; font-size: 32px; margin-bottom: 10px; }
          .header p { color: #666; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #387569; color: white; padding: 12px; text-align: left; border: 1px solid #387569; font-size: 14px; }
          td { font-size: 13px; }
          .badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; }
          .badge-success { background: #198754; color: white; }
          .badge-danger { background: #dc3545; color: white; }
          .badge-warning { background: #ffc107; color: #000; }
          .footer { margin-top: 30px; text-align: center; padding-top: 20px; border-top: 2px solid #ddd; color: #666; font-size: 12px; }
          @media print {
            body { padding: 20px; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1><i class="bi bi-building"></i> All Companies Report</h1>
          <p>Total Companies: <strong>${safeCompanies.length}</strong> | Generated on: <strong>${new Date().toLocaleDateString('en-GB')} ${new Date().toLocaleTimeString('en-GB')}</strong></p>
        </div>

        <table>
          <thead>
            <tr>
              <th style="text-align: center; width: 50px;">#</th>
              <th>Company Name</th>
              <th>Registration #</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th style="text-align: center;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${companiesHTML}
          </tbody>
        </table>

        <div class="footer">
          <p><i class="bi bi-info-circle"></i> This report contains ${safeCompanies.length} registered companies</p>
        </div>

        <div class="no-print" style="margin-top: 40px; text-align: center; padding: 20px; border-top: 2px dashed #ccc;">
          <button onclick="window.print()" style="padding: 12px 30px; background: #387569; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer; margin-right: 10px;">
            <i class="bi bi-printer"></i> Print PDF
          </button>
          <button onclick="window.close()" style="padding: 12px 30px; background: #6c757d; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer;">
            <i class="bi bi-x-circle"></i> Close
          </button>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <>
      <style>{`
        .company-logo {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          object-fit: cover;
        }
        
        .logo-placeholder {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          background: #438A7A;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 1.25rem;
        }
      `}</style>

      <div className="container-fluid py-4">
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h2 fw-bold text-dark mb-1">
              <i className="bi bi-building-fill me-2" style={{color: '#438A7A'}}></i>
              Company List
            </h1>
            <p className="text-muted mb-0">Total: {safeCompanies.length} companies</p>
          </div>
          <div className="d-flex gap-2">
            {safeCompanies.length > 0 && (
              <button onClick={generateAllCompaniesPDF} className="btn btn-success">
                <i className="bi bi-file-pdf-fill me-2"></i>
                Download PDF
              </button>
            )}
            <button onClick={onAddNew} className="btn" style={{backgroundColor: '#438A7A', color: 'white'}}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Company
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Total</p>
                <h2 className="display-5 fw-bold mb-0">{safeCompanies.length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Active</p>
                <h2 className="display-5 fw-bold mb-0 text-success">{safeCompanies.filter(c => c.companyStatus === 'Active').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Inactive</p>
                <h2 className="display-5 fw-bold mb-0 text-danger">{safeCompanies.filter(c => c.companyStatus === 'Inactive').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Pending</p>
                <h2 className="display-5 fw-bold mb-0 text-warning">{safeCompanies.filter(c => c.companyStatus === 'Pending').length}</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-8">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <i className="bi bi-search text-muted"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0 ps-0"
                    placeholder="Search by company name, registration, email, or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-light d-flex justify-content-between align-items-center py-3">
            <span className="text-muted small">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredCompanies.length)} of {filteredCompanies.length} entries
            </span>
            <div className="d-flex align-items-center gap-2">
              <label className="mb-0 text-muted small">Show:</label>
              <select 
                className="form-select form-select-sm" 
                style={{width: 'auto'}}
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="text-uppercase small fw-semibold" style={{width: '60px'}}>#</th>
                  <th className="text-uppercase small fw-semibold" style={{width: '70px'}}>Logo</th>
                  <th className="text-uppercase small fw-semibold">Company</th>
                  <th className="text-uppercase small fw-semibold">Contact</th>
                  <th className="text-uppercase small fw-semibold">Industry</th>
                  <th className="text-uppercase small fw-semibold">Location</th>
                  <th className="text-uppercase small fw-semibold" style={{width: '100px'}}>Status</th>
                  <th className="text-uppercase small fw-semibold" style={{width: '180px'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentCompanies.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-5">
                      <i className="bi bi-inbox display-4 text-muted d-block mb-3"></i>
                      <h5 className="text-muted">No companies found</h5>
                      <p className="text-muted">Pehli company add karain!</p>
                    </td>
                  </tr>
                ) : (
                  currentCompanies.map((company, index) => (
                    <tr key={company.id || index}>
                      <td>
                        <span className="fw-semibold">{indexOfFirstItem + index + 1}</span>
                      </td>
                      <td>
                        {company.logo ? (
                          <img 
                            src={company.logo} 
                            alt={company.companyName}
                            className="company-logo border"
                          />
                        ) : (
                          <div className="logo-placeholder">
                            <i className="bi bi-building"></i>
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="fw-semibold">{company.companyName || 'N/A'}</div>
                        {company.tradeName && (
                          <div className="text-muted small">{company.tradeName}</div>
                        )}
                        <div className="text-muted small">Reg: {company.registrationNumber || '-'}</div>
                      </td>
                      <td>
                        <div className="small">
                          <div>{company.email || '-'}</div>
                          <div className="text-muted">{company.phone || '-'}</div>
                        </div>
                      </td>
                      <td>
                        <div className="fw-medium">{company.industry || '-'}</div>
                        <div className="text-muted small">{company.companyType || 'N/A'}</div>
                      </td>
                      <td>
                        <div>{company.city || '-'}</div>
                        <div className="text-muted small">{company.country || '-'}</div>
                      </td>
                      <td>
                        <span className={`badge ${
                          company.companyStatus === 'Active' ? 'bg-success' : 
                          company.companyStatus === 'Inactive' ? 'bg-danger' : 
                          company.companyStatus === 'Pending' ? 'bg-warning' : 
                          company.companyStatus === 'Suspended' ? 'bg-secondary' :
                          'bg-secondary'
                        }`}>
                          {company.companyStatus || 'Unknown'}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => generateSingleCompanyPDF(company)}
                            title="Download PDF"
                            className="btn btn-sm btn-outline-success rounded-circle"
                            style={{width: '36px', height: '36px'}}
                          >
                            <i className="bi bi-file-pdf-fill"></i>
                          </button>
                          <button
                            onClick={() => onView?.(company)}
                            title="View"
                            className="btn btn-sm btn-outline-info rounded-circle"
                            style={{width: '36px', height: '36px'}}
                          >
                            <i className="bi bi-eye-fill"></i>
                          </button>
                          <button
                            onClick={() => onEdit?.(company)}
                            title="Edit"
                            className="btn btn-sm btn-outline-primary rounded-circle"
                            style={{width: '36px', height: '36px'}}
                          >
                            <i className="bi bi-pencil-fill"></i>
                          </button>
                          <button
                            onClick={() => onDelete?.(company.id)}
                            title="Delete"
                            className="btn btn-sm btn-outline-danger rounded-circle"
                            style={{width: '36px', height: '36px'}}
                          >
                            <i className="bi bi-trash-fill"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {filteredCompanies.length > 0 && (
            <div className="card-footer bg-white border-top">
              <nav>
                <ul className="pagination justify-content-center mb-0">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <i className="bi bi-chevron-left"></i>
                    </button>
                  </li>
                  
                  {getPageNumbers().map((page, index) => (
                    page === '...' ? (
                      <li key={`ellipsis-${index}`} className="page-item disabled">
                        <span className="page-link">...</span>
                      </li>
                    ) : (
                      <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                        <button 
                          className="page-link" 
                          onClick={() => goToPage(page)}
                          style={currentPage === page ? {backgroundColor: '#438A7A', borderColor: '#438A7A'} : {}}
                        >
                          {page}
                        </button>
                      </li>
                    )
                  ))}
                  
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <i className="bi bi-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>
    </>
  );
}