import React, { useState } from 'react';

export default function CustomerList({ customers, onAdd, onEdit, onView, onDelete, onDownloadPDF, onDownloadSinglePDF }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter customers
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      (customer.Company?.companyName && customer.Company.companyName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'All' || customer.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCustomers = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterStatus]);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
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

  return (
    <>
      <style>{`
        .profile-img {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          object-fit: cover;
        }
        
        .profile-placeholder {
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
              <i className="bi bi-people-fill me-2" style={{ color: '#438A7A' }}></i>
              Customer List
            </h1>
            <p className="text-muted mb-0">Total: {customers.length} customers</p>
          </div>
          <div className="d-flex gap-2">
            {onDownloadPDF && (
              <button onClick={onDownloadPDF} className="btn btn-success">
                <i className="bi bi-download me-2"></i>
                Export PDF
              </button>
            )}
            {onAdd && (
              <button onClick={onAdd} className="btn" style={{ backgroundColor: '#438A7A', color: 'white' }}>
                <i className="bi bi-plus-circle me-2"></i>
                Add Customer
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Total</p>
                <h2 className="display-5 fw-bold mb-0">{customers.length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Active</p>
                <h2 className="display-5 fw-bold mb-0 text-success">{customers.filter(c => c.status === 'Active').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Inactive</p>
                <h2 className="display-5 fw-bold mb-0 text-danger">{customers.filter(c => c.status === 'Inactive').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-uppercase text-muted small fw-semibold mb-2">Pending</p>
                <h2 className="display-5 fw-bold mb-0 text-warning">{customers.filter(c => c.status === 'Pending').length}</h2>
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
                    placeholder="Search by name, email, phone, or company..."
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
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-light d-flex justify-content-between align-items-center py-3">
            <span className="text-muted small">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredCustomers.length)} of {filteredCustomers.length} entries
            </span>
            <div className="d-flex align-items-center gap-2">
              <label className="mb-0 text-muted small">Show:</label>
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto' }}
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
                  <th className="text-uppercase small fw-semibold" style={{ width: '60px' }}>#</th>
                  <th className="text-uppercase small fw-semibold" style={{ width: '70px' }}>Profile</th>
                  <th className="text-uppercase small fw-semibold">Customer</th>
                  <th className="text-uppercase small fw-semibold">Contact</th>
                  <th className="text-uppercase small fw-semibold">Company</th>
                  <th className="text-uppercase small fw-semibold">Location</th>
                  <th className="text-uppercase small fw-semibold" style={{ width: '100px' }}>Status</th>
                  <th className="text-uppercase small fw-semibold" style={{ width: '180px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-5">
                      <i className="bi bi-inbox display-4 text-muted d-block mb-3"></i>
                      <h5 className="text-muted">No customers found</h5>
                    </td>
                  </tr>
                ) : (
                  currentCustomers.map((customer, index) => (
                    <tr key={customer.id}>
                      <td>
                        <span className="fw-semibold">{indexOfFirstItem + index + 1}</span>
                      </td>
                      <td>
                        {customer.profilePicture ? (
                          <img
                            src={customer.profilePicture}
                            alt={customer.name}
                            className="profile-img border"
                          />
                        ) : (
                          <div className="profile-placeholder">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="fw-semibold">{customer.name}</div>
                        {customer.businessAlias && (
                          <div className="text-muted small">{customer.businessAlias}</div>
                        )}
                        <div className="text-muted small">ID: #{customer.id}</div>
                      </td>
                      <td>
                        <div className="small">
                          <div>{customer.email}</div>
                          <div className="text-muted">{customer.phone}</div>
                        </div>
                      </td>
                      <td>
                        {/* CHANGED: Use customer.Company?.companyName */}
                        <div className="fw-medium">{customer.Company?.companyName || '-'}</div>
                        <div className="text-muted small">{customer.industry || 'N/A'}</div>
                      </td>
                      <td>
                        <div>{customer.city || '-'}</div>
                        <div className="text-muted small">{customer.country || '-'}</div>
                      </td>
                      <td>
                        <span className={`badge ${customer.status === 'Active' ? 'bg-success' :
                          customer.status === 'Inactive' ? 'bg-danger' :
                            'bg-warning'
                          }`}>
                          {customer.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          {onDownloadSinglePDF && (
                            <button
                              onClick={() => onDownloadSinglePDF(customer)}
                              title="Download PDF"
                              className="btn btn-sm btn-outline-success rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                            >
                              <i className="bi bi-file-pdf-fill"></i>
                            </button>
                          )}
                          <button
                            onClick={() => onView(customer)}
                            title="View"
                            className="btn btn-sm btn-outline-info rounded-circle"
                            style={{ width: '36px', height: '36px' }}
                          >
                            <i className="bi bi-eye-fill"></i>
                          </button>
                          {onEdit && (
                            <button
                              onClick={() => onEdit(customer)}
                              title="Edit"
                              className="btn btn-sm btn-outline-primary rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                            >
                              <i className="bi bi-pencil-fill"></i>
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => onDelete(customer.id)}
                              title="Delete"
                              className="btn btn-sm btn-outline-danger rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                            >
                              <i className="bi bi-trash-fill"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {filteredCustomers.length > 0 && (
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
                          style={currentPage === page ? { backgroundColor: '#438A7A', borderColor: '#438A7A' } : {}}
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