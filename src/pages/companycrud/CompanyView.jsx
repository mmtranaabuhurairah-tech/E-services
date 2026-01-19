import React from 'react';

export default function CompanyView({ company, onEdit, onBack }) {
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
            <button onClick={onEdit} className="btn btn-warning">
              <i className="bi bi-pencil-fill me-2"></i>Edit
            </button>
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
                    <span className={`badge ${
                      company.companyStatus === 'Active' ? 'bg-success' : 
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
                    {company.tradeName && (
                      <div className="mt-1">
                        <small className="text-muted">Trading as: </small>
                        <strong>{company.tradeName}</strong>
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
                        <strong>{company.registrationNumber}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-briefcase fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Industry</small>
                        <strong>{company.industry || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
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
                  {company.companyType && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-building-check fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Company Type</small>
                          <strong>{company.companyType}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.incorporationDate && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-calendar-event fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Incorporation Date</small>
                          <strong>{new Date(company.incorporationDate).toLocaleDateString('en-GB')}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.established && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-calendar-check fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Established Year</small>
                          <strong>{company.established}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.fiscalYearEnd && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-calendar-range fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Fiscal Year End</small>
                          <strong>{new Date(company.fiscalYearEnd).toLocaleDateString('en-GB')}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.numberOfEmployees && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-people fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Number of Employees</small>
                          <strong>{company.numberOfEmployees}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.annualRevenue && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-currency-dollar fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Annual Revenue</small>
                          <strong>{company.annualRevenue}</strong>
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
                  <i className="bi bi-geo-alt me-2"></i>Billing Address
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-flag-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Country</small>
                        <strong>{company.country || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-pin-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">State/Province</small>
                        <strong>{company.state || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">City/Town</small>
                        <strong>{company.city || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-house-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Street Address</small>
                        <strong>{company.streetAddress || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-mailbox fs-4 me-3" style={{ color: primaryColor }}></i>
                      <div>
                        <small className="text-muted d-block">Postal Code</small>
                        <strong>{company.postalCode || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tax Information */}
          {(company.taxId || company.taxRate || company.vatNumber || company.chamberOfCommerceNumber || company.legalStatus) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-file-text me-2"></i>Tax & Legal Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {company.taxId && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-calculator fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Tax ID / NTN</small>
                            <strong>{company.taxId}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.taxRate && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-percent fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Tax Rate</small>
                            <strong>{company.taxRate}%</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.vatNumber && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-file-earmark-text fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">VAT Number</small>
                            <strong>{company.vatNumber}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.chamberOfCommerceNumber && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-building-check fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Chamber of Commerce</small>
                            <strong>{company.chamberOfCommerceNumber}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.legalStatus && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-shield-check fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Legal Status</small>
                            <strong>{company.legalStatus}</strong>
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
          {(company.shippingName || company.shippingAddress || company.shippingCity) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-truck me-2"></i>Shipping Address
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {company.shippingName && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Shipping Name</small>
                            <strong>{company.shippingName}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.shippingCountry && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-flag-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Country</small>
                            <strong>{company.shippingCountry}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.shippingState && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-pin-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">State</small>
                            <strong>{company.shippingState}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.shippingCity && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-map-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">City/Town</small>
                            <strong>{company.shippingCity}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.shippingPostalCode && (
                      <div className="col-md-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-mailbox fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Postal Code</small>
                            <strong>{company.shippingPostalCode}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.shippingAddress && (
                      <div className="col-12">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-house-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Street Address</small>
                            <strong>{company.shippingAddress}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Banking Information */}
          {(company.bankName || company.accountNumber || company.iban || company.swiftCode) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-bank me-2"></i>Banking Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {company.bankName && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-bank2 fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Bank Name</small>
                            <strong>{company.bankName}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.bankBranch && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-building fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Bank Branch</small>
                            <strong>{company.bankBranch}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.accountNumber && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-credit-card fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Account Number</small>
                            <strong>{company.accountNumber}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.iban && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-credit-card-2-front fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">IBAN</small>
                            <strong>{company.iban}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.swiftCode && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-globe fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">SWIFT Code</small>
                            <strong>{company.swiftCode}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.routingNumber && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-hash fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">Routing Number</small>
                            <strong>{company.routingNumber}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Management Information */}
          {(company.ceo || company.chairman || company.cfo || company.coo) && (
            <div className="col-12">
              <div className="card border">
                <div className="card-header bg-light">
                  <h5 className="mb-0">
                    <i className="bi bi-people me-2"></i>Management Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    {company.ceo && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-person-badge fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">CEO / Managing Director</small>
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
                            <small className="text-muted d-block">Chairman / President</small>
                            <strong>{company.chairman}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.cfo && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-calculator fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">CFO</small>
                            <strong>{company.cfo}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    {company.coo && (
                      <div className="col-md-6">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-gear fs-4 me-3" style={{ color: primaryColor }}></i>
                          <div>
                            <small className="text-muted d-block">COO</small>
                            <strong>{company.coo}</strong>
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
                  {company.secondaryEmail && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-envelope-at-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Secondary Email</small>
                          <strong>{company.secondaryEmail}</strong>
                          {company.showEmailInvoice && (
                            <span className="badge bg-info ms-2">Show in Invoice</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {company.whatsapp && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-whatsapp text-success fs-4 me-3"></i>
                        <div>
                          <small className="text-muted d-block">WhatsApp</small>
                          <strong>+92 {company.whatsapp}</strong>
                          {company.showPhoneInvoice && (
                            <span className="badge bg-info ms-2">Show in Invoice</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {company.fax && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-telephone-forward fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Fax</small>
                          <strong>{company.fax}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.dueDateDays && (
                    <div className="col-md-6">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-calendar-event fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div>
                          <small className="text-muted d-block">Default Due Date</small>
                          <strong>{company.dueDateDays} Days</strong>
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
                          <strong>
                            <a href={company.website} target="_blank" rel="noopener noreferrer">
                              {company.website}
                            </a>
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.businessDescription && (
                    <div className="col-12">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-chat-left-text-fill fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div className="flex-grow-1">
                          <small className="text-muted d-block">Business Description</small>
                          <div className="bg-light p-3 rounded mt-1">
                            <p className="mb-0">{company.businessDescription}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {company.notes && (
                    <div className="col-12">
                      <div className="d-flex align-items-start">
                        <i className="bi bi-sticky fs-4 me-3" style={{ color: primaryColor }}></i>
                        <div className="flex-grow-1">
                          <small className="text-muted d-block">Notes</small>
                          <div className="bg-light p-3 rounded mt-1">
                            <p className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>{company.notes}</p>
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