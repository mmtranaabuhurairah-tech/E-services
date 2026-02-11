import React from 'react';

export default function CompanyView({ company, onEdit, onDelete, onBack }) {
  if (!company) return null;

  const primaryColor = '#438A7A';

  return (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-4">
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold mb-0" style={{ color: primaryColor }}>
            <i className="bi bi-building me-2"></i>
            Company Details
          </h1>
          <div className="d-flex gap-2">
            {onEdit && (
              <button onClick={() => onEdit(company)} className="btn btn-warning">
                <i className="bi bi-pencil-fill me-2"></i>Edit
              </button>
            )}
            {onDelete && (
              <button onClick={() => onDelete(company._id || company.id)} className="btn btn-danger">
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
            <div className="card border" style={{ borderColor: primaryColor, backgroundColor: 'rgba(67, 138, 122, 0.1)' }}>
              <div className="card-body">
                <div className="d-flex align-items-center">
                  {company.logo ? (
                    <img
                      src={company.logo}
                      alt={company.companyName}
                      className="rounded-circle me-4"
                      style={{
                        width: '120px',
                        height: '120px',
                        objectFit: 'cover',
                        border: `4px solid ${primaryColor}`
                      }}
                    />
                  ) : (
                    <div className="text-white rounded-circle me-4 d-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px', backgroundColor: primaryColor }}>
                      <i className="bi bi-building" style={{ fontSize: '3rem' }}></i>
                    </div>
                  )}
                  <div>
                    <h2 className="h3 mb-2">{company.companyName}</h2>
                    <span className={`badge ${company.companyStatus === 'Active' ? 'bg-success' :
                      company.companyStatus === 'Inactive' ? 'bg-danger' :
                        'bg-warning'
                      } fs-6 mb-2`}>
                      {company.companyStatus}
                    </span>
                    {company.uniqueKey && (
                      <div className="mt-2">
                        <small className="text-muted">Unique Key: </small>
                        <span className="badge bg-secondary">{company.uniqueKey}</span>
                      </div>
                    )}
                    {company.industry && (
                      <div className="mt-1 text-muted">
                        <i className="bi bi-briefcase me-1"></i> {company.industry}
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
                      <i className="bi bi-envelope-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Email</small>
                        <strong>{company.email}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-phone-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Phone</small>
                        <strong>{company.phone}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-file-text fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Registration Number</small>
                        <strong>{company.registrationNumber || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-building-check fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Company Type</small>
                        <strong>{company.companyType || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  {company.tradeName && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-shop fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Trade Name</small>
                          <strong>{company.tradeName}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.businessAlias && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-person-badge fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Business Alias</small>
                          <strong>{company.businessAlias}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.website && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-globe fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Website</small>
                          <strong><a href={company.website} target="_blank" rel="noreferrer">{company.website}</a></strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.whatsapp && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-whatsapp fs-4 me-3" style={{ color: '#25D366' }}></i>
                        <div>
                          <small className="text-muted d-block">WhatsApp</small>
                          <strong>+92 {company.whatsapp}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-geo-alt me-2"></i>Address Information
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-12">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-house-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Street Address</small>
                        <strong>{company.streetAddress}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">City</small>
                        <strong>{company.city}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-pin-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">State</small>
                        <strong>{company.state}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-flag-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Country</small>
                        <strong>{company.country}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tax & Banking Information */}
          <div className="col-12">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card border h-100">
                  <div className="card-header bg-light">
                    <h5 className="mb-0">
                      <i className="bi bi-file-text me-2"></i>Tax & Legal
                    </h5>
                  </div>
                  <div className="card-body">
                    <div className="d-flex flex-column gap-3">
                      <div>
                        <small className="text-muted d-block">Tax ID / NTN</small>
                        <strong>{company.taxId || 'N/A'}</strong>
                      </div>
                      <div>
                        <small className="text-muted d-block">VAT Number</small>
                        <strong>{company.vatNumber || 'N/A'}</strong>
                      </div>
                      <div>
                        <small className="text-muted d-block">Chamber of Commerce</small>
                        <strong>{company.chamberOfCommerceNumber || 'N/A'}</strong>
                      </div>
                      <div>
                        <small className="text-muted d-block">Tax Rate</small>
                        <span className="badge bg-secondary">{company.taxRate ? `${company.taxRate}%` : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card border h-100">
                  <div className="card-header bg-light">
                    <h5 className="mb-0">
                      <i className="bi bi-bank me-2"></i>Banking
                    </h5>
                  </div>
                  <div className="card-body">
                    {(() => {
                      const banks = company.banks || (typeof company.bankAccounts === 'string' ? JSON.parse(company.bankAccounts || '[]') : (company.bankAccounts || []));

                      if (banks.length === 0) {
                        return <p className="text-muted mb-0">No bank accounts added.</p>;
                      }

                      return (
                        <div className="d-flex flex-column gap-4">
                          {banks.map((account, index) => (
                            <div key={index} className={index > 0 ? "pt-3 border-top" : ""}>
                              {banks.length > 1 && (
                                <h6 className="text-primary mb-3 small fw-bold">Account #{index + 1}</h6>
                              )}
                              <div className="d-flex flex-column gap-2">
                                <div>
                                  <small className="text-muted d-block">Bank Name</small>
                                  <strong>{account.bankName || 'N/A'}</strong>
                                </div>
                                <div>
                                  <small className="text-muted d-block">Account Number</small>
                                  <strong>{account.accountNumber || 'N/A'}</strong>
                                </div>
                                {account.iban && (
                                  <div>
                                    <small className="text-muted d-block">IBAN</small>
                                    <strong>{account.iban}</strong>
                                  </div>
                                )}
                                {account.swiftCode && (
                                  <div>
                                    <small className="text-muted d-block">SWIFT Code</small>
                                    <strong>{account.swiftCode}</strong>
                                  </div>
                                )}
                                {account.routingNumber && (
                                  <div>
                                    <small className="text-muted d-block">Routing Number</small>
                                    <strong>{account.routingNumber}</strong>
                                  </div>
                                )}
                                {account.bankBranch && (
                                  <div>
                                    <small className="text-muted d-block">Branch</small>
                                    <strong>{account.bankBranch}</strong>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Management */}
          {(company.ceo || company.chairman) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-people me-2"></i>Management
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {company.ceo && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-badge fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">CEO</small>
                            <strong>{company.ceo}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.chairman && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-check fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Chairman</small>
                            <strong>{company.chairman}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.numberOfEmployees && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-people-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Employees</small>
                            <strong>{company.numberOfEmployees}</strong>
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
          {company.shippingAddress && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-truck me-2"></i>Shipping Address
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-12">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-geo-alt-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Address</small>
                          <strong>{company.shippingAddress}</strong>
                          <br />
                          <span>
                            {company.shippingCity ? `${company.shippingCity}, ` : ''}
                            {company.shippingState ? `${company.shippingState}, ` : ''}
                            {company.shippingCountry}
                            {company.shippingPostalCode ? ` - ${company.shippingPostalCode}` : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Additional Details */}
          {company.businessDescription && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-chat-left-text me-2"></i>Description
                  </h5>
                </div>
                <div className="card-body">
                  <p className="mb-0">{company.businessDescription}</p>
                </div>
              </div>
            </div>
          )}

          {company.signatures && company.signatures.some(s => s.url) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-pen me-2"></i>Authorized Signatures
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-4">
                    {company.signatures.map((sig, index) =>
                      sig.url && (
                        <div key={index} className="col-auto text-center">
                          <div className="border rounded p-2 bg-white mb-2 d-inline-block">
                            <img
                              src={sig.url}
                              alt={sig.label || "Signature"}
                              style={{ height: '80px', width: 'auto' }}
                            />
                          </div>
                          <div className="small fw-semibold text-muted">{sig.label || `Signature #${index + 1}`}</div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {company.notes && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-sticky me-2"></i>Notes
                  </h5>
                </div>
                <div className="card-body">
                  <p className="mb-0 text-muted">{company.notes}</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}