import React from 'react';

export default function CustomerView({ customer, onEdit, onDelete, onBack }) {
  if (!customer) return null;

  return (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-4">
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold text-primary mb-0">
            <i className="bi bi-person-badge me-2"></i>
            Customer Details
          </h1>
          <div className="d-flex gap-2">
            {onEdit && (
              <button onClick={() => onEdit(customer)} className="btn btn-warning">
                <i className="bi bi-pencil-fill me-2"></i>Edit
              </button>
            )}
            {onDelete && (
              <button onClick={() => onDelete(customer._id || customer.id)} className="btn btn-danger">
                <i className="bi bi-trash-fill me-2"></i>Delete
              </button>
            )}
            <button onClick={onBack} className="btn btn-secondary">
              <i className="bi bi-arrow-left me-2"></i>Back
            </button>
          </div>
        </div>

        <div className="row g-4">
          {/* Profile Header Card */}
          <div className="col-12">
            <div className="card bg-primary bg-opacity-10 border-primary">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  {customer.profilePicture ? (
                    <img
                      src={customer.profilePicture}
                      alt={customer.name}
                      className="rounded-circle me-4"
                      style={{
                        width: '120px',
                        height: '120px',
                        objectFit: 'cover',
                        border: '4px solid #0d6efd'
                      }}
                    />
                  ) : (
                    <div className="bg-primary text-white rounded-circle me-4 d-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px' }}>
                      <i className="bi bi-person-fill" style={{ fontSize: '3rem' }}></i>
                    </div>
                  )}
                  <div>
                    <h2 className="h3 mb-2">{customer.name}</h2>
                    <span className={`badge ${customer.status === 'Active' ? 'bg-success' :
                        customer.status === 'Inactive' ? 'bg-danger' :
                          'bg-warning'
                      } fs-6 mb-2`}>
                      {customer.status}
                    </span>
                    {customer.uniqueKey && (
                      <div className="mt-2">
                        <small className="text-muted">Unique Key: </small>
                        <span className="badge bg-secondary">{customer.uniqueKey}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-info-circle me-2"></i>Basic Information
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-envelope-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Email</small>
                        <strong>{customer.email}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-phone-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Phone</small>
                        <strong>{customer.phone}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-building text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Company</small>
                        <strong>{customer.company || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-briefcase text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Industry</small>
                        <strong>{customer.industry || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-person-badge text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Business Alias</small>
                        <strong>{customer.businessAlias || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-hash text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Customer ID</small>
                        <strong>{customer.id}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-geo-alt me-2"></i>Billing Address
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-flag-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Country</small>
                        <strong>{customer.country || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-pin-map-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">State/Province</small>
                        <strong>{customer.state || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-map-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">City/Town</small>
                        <strong>{customer.city || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-house-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Street Address</small>
                        <strong>{customer.address || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-mailbox text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Postal Code</small>
                        <strong>{customer.postalCode || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tax Information */}
          {(customer.taxId || customer.taxRate) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-file-text me-2"></i>Tax Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {customer.taxId && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-calculator text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Tax ID / NTN</small>
                            <strong>{customer.taxId}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.taxRate && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-percent text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Tax Rate</small>
                            <strong>{customer.taxRate}%</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Shipping Details */}
          {(customer.shippingName || customer.shippingAddress || customer.shippingCity) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-truck me-2"></i>Shipping Address
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {customer.shippingName && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-fill text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Shipping Name</small>
                            <strong>{customer.shippingName}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.shippingCountry && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-flag-fill text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Country</small>
                            <strong>{customer.shippingCountry}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.shippingState && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-pin-map-fill text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">State</small>
                            <strong>{customer.shippingState}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.shippingCity && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-map-fill text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">City/Town</small>
                            <strong>{customer.shippingCity}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.shippingPostalCode && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-mailbox text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Postal Code</small>
                            <strong>{customer.shippingPostalCode}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {customer.shippingAddress && (
                      <div className="col-12">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-house-fill text-primary fs-4 me-3"></i>
                          <div>
                            <small className="text-muted d-block">Street Address</small>
                            <strong>{customer.shippingAddress}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Additional Details */}
          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-info-square me-2"></i>Additional Details
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  {customer.secondaryEmail && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-envelope-at-fill text-primary fs-4 me-3"></i>
                        <div>
                          <small className="text-muted d-block">Secondary Email</small>
                          <strong>{customer.secondaryEmail}</strong>
                          {customer.showEmailInvoice && (
                            <span className="badge bg-info ms-2">Show in Invoice</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {customer.whatsapp && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-whatsapp text-success fs-4 me-3"></i>
                        <div>
                          <small className="text-muted d-block">WhatsApp</small>
                          <strong>+92 {customer.whatsapp}</strong>
                          {customer.showPhoneInvoice && (
                            <span className="badge bg-info ms-2">Show in Invoice</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {customer.dueDateDays && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-calendar-event text-primary fs-4 me-3"></i>
                        <div>
                          <small className="text-muted d-block">Default Due Date</small>
                          <strong>{customer.dueDateDays} Days</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {customer.website && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-globe text-primary fs-4 me-3"></i>
                        <div>
                          <small className="text-muted d-block">Website</small>
                          <strong>
                            <a href={customer.website} target="_blank" rel="noopener noreferrer">
                              {customer.website}
                            </a>
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {customer.notes && (
                    <div className="col-12">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-chat-left-text-fill text-primary fs-4 me-3"></i>
                        <div className="flex-grow-1">
                          <small className="text-muted d-block">Notes</small>
                          <div className="bg-light p-3 rounded mt-1">
                            <p className="mb-0">{customer.notes}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}