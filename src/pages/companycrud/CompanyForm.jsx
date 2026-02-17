import React, { useState } from 'react';

export default function CompanyForm({ formData, setFormData, onSubmit, onCancel, isEditMode }) {
  const [logoPreview, setLogoPreview] = useState(formData.logo);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setFormData({ ...formData, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    setFormData({ ...formData, logo: null });
  };

  const copyBillingToShipping = () => {
    setFormData({
      ...formData,
      shippingName: formData.companyName,
      shippingCountry: formData.country,
      shippingState: formData.state,
      shippingCity: formData.city,
      shippingAddress: formData.streetAddress,
      shippingPostalCode: formData.postalCode
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-3 p-md-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 mb-md-4 gap-2">
          <h1 className="h4 h-md-3 fw-bold text-primary mb-0">
            <i className="bi bi-pencil-square me-2"></i>
            {isEditMode ? 'Edit Company' : 'Add New Company'}
          </h1>
          <button onClick={onCancel} className="btn btn-secondary btn-sm btn-md-md">
            <i className="bi bi-arrow-left me-2"></i>Back to List
          </button>
        </div>

        <div>
          <div className="row g-3">
            {/* Company Logo Section */}
            <div className="col-12">
              <div className="card border-primary">
                <div className="card-body text-center py-3 py-md-4">
                  <h6 className="text-primary mb-3 fs-6 fs-md-5">
                    <i className="bi bi-image me-2"></i>Company Logo
                  </h6>
                  <div className="mb-3">
                    {logoPreview ? (
                      <div className="position-relative d-inline-block">
                        <img
                          src={logoPreview}
                          alt="Logo Preview"
                          className="rounded"
                          style={{
                            width: '120px',
                            height: '120px',
                            objectFit: 'cover',
                            border: '4px solid #000'
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="btn btn-danger btn-sm rounded-circle position-absolute"
                          style={{ top: '-5px', right: '-5px', width: '28px', height: '28px', padding: '0', fontSize: '0.75rem' }}
                        >
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </div>
                    ) : (
                      <div
                        className="bg-primary bg-opacity-10 text-primary rounded d-inline-flex align-items-center justify-content-center"
                        style={{ width: '120px', height: '120px', border: '3px dashed #000' }}
                      >
                        <i className="bi bi-building" style={{ fontSize: '2.5rem' }}></i>
                      </div>
                    )}
                  </div>

                  <label htmlFor="companyLogo" className="btn btn-primary btn-sm">
                    <i className="bi bi-upload me-2"></i>
                    {logoPreview ? 'Change Logo' : 'Upload Logo'}
                  </label>
                  <input
                    id="companyLogo"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="d-none"
                  />
                  <p className="text-muted mt-2 mb-0">
                    <small>JPG, PNG or GIF (Max 2MB)</small>
                  </p>
                </div>
              </div>
            </div>

            {/* Basic Information b */}
            <div className="col-12">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-info-circle me-2"></i>Basic Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-building me-1"></i>Company Name *
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="Enter company name"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-file-text me-1"></i>Registration Number
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.registrationNumber}
                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                placeholder="Enter registration number"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-shop me-1"></i>Trade Name
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.tradeName || ''}
                onChange={(e) => setFormData({ ...formData, tradeName: e.target.value })}
                placeholder="Trading Name"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person-badge me-1"></i>Business Alias
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.businessAlias || ''}
                onChange={(e) => setFormData({ ...formData, businessAlias: e.target.value })}
                placeholder="Business Alias"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-briefcase me-1"></i>Industry
              </label>
              <select
                className="form-select"
                value={formData.industry || ''}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              >
                <option value="">- Select an Industry -</option>
                <option value="Technology">Technology</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance</option>
                <option value="Retail">Retail</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Education">Education</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Construction">Construction</option>
                <option value="Transportation">Transportation</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-building-check me-1"></i>Company Type
              </label>
              <select
                className="form-select"
                value={formData.companyType || ''}
                onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
              >
                <option value="">Select Type</option>
                <option value="Private Limited">Private Limited</option>
                <option value="Public Limited">Public Limited</option>
                <option value="Partnership">Partnership</option>
                <option value="Sole Proprietorship">Sole Proprietorship</option>
                <option value="LLC">LLC</option>
              </select>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-key me-1"></i>Unique Key
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.uniqueKey || ''}
                onChange={(e) => setFormData({ ...formData, uniqueKey: e.target.value })}
                placeholder="Auto-generated ID"
                disabled
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-check-circle me-1"></i>Company Status
              </label>
              <select
                className="form-select"
                value={formData.companyStatus}
                onChange={(e) => setFormData({ ...formData, companyStatus: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold small">
                <i className="bi bi-chat-left-text me-1"></i>Business Description
              </label>
              <textarea
                className="form-control"
                rows="2"
                value={formData.businessDescription || ''}
                onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                placeholder="Describe your business..."
              ></textarea>
            </div>

            {/* Contact Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-telephone me-2"></i>Contact Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-envelope me-1"></i>Email Address *
              </label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="company@example.com"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-phone me-1"></i>Phone Number *
              </label>
              <input
                type="tel"
                className="form-control"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+92 300 1234567"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-envelope-plus me-1"></i>Secondary Email
              </label>
              <input
                type="email"
                className="form-control"
                value={formData.secondaryEmail || ''}
                onChange={(e) => setFormData({ ...formData, secondaryEmail: e.target.value })}
                placeholder="secondary@example.com"
              />
              <div className="form-check mt-1">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showEmailInvoice"
                  checked={formData.showEmailInvoice || false}
                  onChange={(e) => setFormData({ ...formData, showEmailInvoice: e.target.checked })}
                />
                <label className="form-check-label small text-muted" htmlFor="showEmailInvoice">
                  Show in Invoice
                </label>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-telephone-forward me-1"></i>Fax
              </label>
              <input
                type="tel"
                className="form-control"
                value={formData.fax || ''}
                onChange={(e) => setFormData({ ...formData, fax: e.target.value })}
                placeholder="Fax Number"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-whatsapp me-1"></i>WhatsApp
              </label>
              <div className="input-group">
                <span className="input-group-text">+92</span>
                <input
                  type="tel"
                  className="form-control"
                  value={formData.whatsapp || ''}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="3001234567"
                />
              </div>
              <div className="form-check mt-1">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showPhoneInvoice"
                  checked={formData.showPhoneInvoice || false}
                  onChange={(e) => setFormData({ ...formData, showPhoneInvoice: e.target.checked })}
                />
                <label className="form-check-label small text-muted" htmlFor="showPhoneInvoice">
                  Show in Invoice
                </label>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-globe me-1"></i>Website
              </label>
              <input
                type="url"
                className="form-control"
                value={formData.website || ''}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.com"
              />
            </div>

            {/* Address Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-geo-alt me-2"></i>Address Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-flag me-1"></i>Country
              </label>
              <select
                className="form-select"
                value={formData.country || 'Pakistan'}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              >
                <option value="Pakistan">Pakistan</option>
                <option value="India">India</option>
                <option value="UAE">UAE</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-pin-map me-1"></i>State / Province
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.state || ''}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="State / Province"
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-map me-1"></i>City / Town
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.city || ''}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="City/Town Name"
              />
            </div>

            <div className="col-12 col-md-8">
              <label className="form-label fw-semibold small">
                <i className="bi bi-house me-1"></i>Street Address
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.streetAddress || ''}
                onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                placeholder="Street Address"
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-mailbox me-1"></i>Postal Code
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.postalCode || ''}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                placeholder="Postal Code"
              />
            </div>

            {/* Tax & Legal Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-file-text me-2"></i>Tax & Legal Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-calculator me-1"></i>Tax ID / NTN
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.taxId || ''}
                onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                placeholder="Tax Identification Number"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-percent me-1"></i>Tax Rate (%)
              </label>
              <input
                type="number"
                className="form-control"
                value={formData.taxRate || ''}
                onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                placeholder="e.g., 17"
                min="0"
                max="100"
                step="0.01"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-file-earmark-text me-1"></i>VAT Number
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.vatNumber || ''}
                onChange={(e) => setFormData({ ...formData, vatNumber: e.target.value })}
                placeholder="VAT Number"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-shield-check me-1"></i>Legal Status
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.legalStatus || ''}
                onChange={(e) => setFormData({ ...formData, legalStatus: e.target.value })}
                placeholder="Legal Status"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-calendar-range me-1"></i>Fiscal Year End
              </label>
              <input
                type="date"
                className="form-control"
                value={formData.fiscalYearEnd || ''}
                onChange={(e) => setFormData({ ...formData, fiscalYearEnd: e.target.value })}
              />
            </div>

            {/* Banking Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded d-flex justify-content-between align-items-center">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-bank me-2"></i>Banking Information
                </h6>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => {
                    const newAccounts = [
                      ...(formData.bankAccounts || []),
                      { bankName: '', accountName: '', accountNumber: '', iban: '', swiftCode: '', routingNumber: '', bankBranch: '' }
                    ];
                    setFormData({ ...formData, bankAccounts: newAccounts });
                  }}
                >
                  <i className="bi bi-plus-circle me-1"></i>Add Account
                </button>
              </div>
            </div>

            {(!formData.bankAccounts || formData.bankAccounts.length === 0) && (
              <div className="col-12 text-center text-muted py-3">
                <small>No bank accounts added yet.</small>
              </div>
            )}

            {(formData.bankAccounts || []).map((account, index) => (
              <div key={index} className="col-12">
                <div className="card border-0 shadow-sm bg-light mb-3">
                  <div className="card-body position-relative">
                    <button
                      type="button"
                      className="btn btn-link text-danger p-0 position-absolute top-0 end-0 mt-2 me-3"
                      onClick={() => {
                        const newAccounts = formData.bankAccounts.filter((_, i) => i !== index);
                        setFormData({ ...formData, bankAccounts: newAccounts });
                      }}
                      title="Remove Account"
                    >
                      <i className="bi bi-trash"></i>
                    </button>

                    <h6 className="card-subtitle mb-3 text-muted small">Account #{index + 1}</h6>

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">Bank Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.bankName}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].bankName = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="Bank Name"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">Account Number</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.accountNumber}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].accountNumber = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="Account Number"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">IBAN</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.iban}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].iban = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="IBAN"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">SWIFT Code</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.swiftCode}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].swiftCode = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="SWIFT Code"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">Routing Number</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.routingNumber}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].routingNumber = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="Routing Number"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small">Branch</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={account.bankBranch}
                          onChange={(e) => {
                            const newAccounts = [...formData.bankAccounts];
                            newAccounts[index].bankBranch = e.target.value;
                            setFormData({ ...formData, bankAccounts: newAccounts });
                          }}
                          placeholder="Branch Name/Code"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Management & Employees */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-people me-2"></i>Management & Employees
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person-badge me-1"></i>CEO / Managing Director
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.ceo || ''}
                onChange={(e) => setFormData({ ...formData, ceo: e.target.value })}
                placeholder="Full Name"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person-check me-1"></i>Chairman / President
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.chairman || ''}
                onChange={(e) => setFormData({ ...formData, chairman: e.target.value })}
                placeholder="Full Name"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-calculator me-1"></i>CFO
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.cfo || ''}
                onChange={(e) => setFormData({ ...formData, cfo: e.target.value })}
                placeholder="Chief Financial Officer"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-gear me-1"></i>COO
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.coo || ''}
                onChange={(e) => setFormData({ ...formData, coo: e.target.value })}
                placeholder="Chief Operating Officer"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-currency-dollar me-1"></i>Annual Revenue
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.annualRevenue || ''}
                onChange={(e) => setFormData({ ...formData, annualRevenue: e.target.value })}
                placeholder="Annual Revenue"
              />
            </div>

            {/* Shipping Details */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-truck me-2"></i>Shipping Details <small className="text-muted">(optional)</small>
                </h6>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={copyBillingToShipping}
                >
                  <i className="bi bi-copy me-1"></i>Copy From Billing
                </button>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person me-1"></i>Shipping Name
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.shippingName || ''}
                onChange={(e) => setFormData({ ...formData, shippingName: e.target.value })}
                placeholder="Name"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-flag me-1"></i>Shipping Country
              </label>
              <select
                className="form-select"
                value={formData.shippingCountry || ''}
                onChange={(e) => setFormData({ ...formData, shippingCountry: e.target.value })}
              >
                <option value="">Select Shipping Country</option>
                <option value="Pakistan">Pakistan</option>
                <option value="India">India</option>
                <option value="UAE">UAE</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>

            <div className="col-12 col-sm-6 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-pin-map me-1"></i>Shipping State
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.shippingState || ''}
                onChange={(e) => setFormData({ ...formData, shippingState: e.target.value })}
                placeholder="State"
              />
            </div>

            <div className="col-12 col-sm-6 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-map me-1"></i>Shipping City/Town
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.shippingCity || ''}
                onChange={(e) => setFormData({ ...formData, shippingCity: e.target.value })}
                placeholder="City/Town Name"
              />
            </div>

            <div className="col-12 col-md-8">
              <label className="form-label fw-semibold small">
                <i className="bi bi-house me-1"></i>Shipping Street Address
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.shippingAddress || ''}
                onChange={(e) => setFormData({ ...formData, shippingAddress: e.target.value })}
                placeholder="Street Address"
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-mailbox me-1"></i>Shipping Postal Code
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.shippingPostalCode || ''}
                onChange={(e) => setFormData({ ...formData, shippingPostalCode: e.target.value })}
                placeholder="Postal Code"
              />
            </div>



            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded d-flex justify-content-between align-items-center">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-pen me-2"></i>Authorized Signatures
                </h6>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => {
                    const newSigs = [
                      ...(formData.signatures || []),
                      { label: '', url: null }
                    ];
                    setFormData({ ...formData, signatures: newSigs });
                  }}
                >
                  <i className="bi bi-plus-circle me-1"></i>Add Signature
                </button>
              </div>
            </div>

            {(!formData.signatures || formData.signatures.length === 0) && (
              <div className="col-12 text-center text-muted py-3">
                <small>No signatures added.</small>
              </div>
            )}

            {(formData.signatures || []).map((sig, index) => (
              <div key={index} className="col-12 col-md-6">
                <div className="card border-0 shadow-sm bg-light h-100">
                  <div className="card-body position-relative">
                    <button
                      type="button"
                      className="btn btn-link text-danger p-0 position-absolute top-0 end-0 mt-2 me-3"
                      onClick={() => {
                        const newSigs = formData.signatures.filter((_, i) => i !== index);
                        setFormData({ ...formData, signatures: newSigs });
                      }}
                    >
                      <i className="bi bi-trash"></i>
                    </button>

                    <h6 className="card-subtitle mb-3 text-muted small">Signature #{index + 1}</h6>

                    <div className="mb-3">
                      <label className="form-label fw-semibold small">Label / Name</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={sig.label}
                        onChange={(e) => {
                          const newSigs = [...formData.signatures];
                          newSigs[index].label = e.target.value;
                          setFormData({ ...formData, signatures: newSigs });
                        }}
                        placeholder="e.g. CEO Signature"
                      />
                    </div>

                    <div>
                      <label className="form-label fw-semibold small">Signature Image</label>
                      {sig.url ? (
                        <div className="mb-2 position-relative">
                          <img
                            src={sig.url}
                            alt="Signature"
                            className="img-fluid border rounded bg-white"
                            style={{ maxHeight: '60px', width: 'auto' }}
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-danger position-absolute top-0 start-100 translate-middle badge rounded-pill"
                            onClick={() => {
                              const newSigs = [...formData.signatures];
                              newSigs[index].url = null;
                              setFormData({ ...formData, signatures: newSigs });
                            }}
                          >
                            X
                          </button>
                        </div>
                      ) : (
                        <input
                          type="file"
                          className="form-control form-control-sm"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const newSigs = [...formData.signatures];
                                newSigs[index].url = reader.result;
                                setFormData({ ...formData, signatures: newSigs });
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-sticky me-2"></i>Additional Notes
                </h6>
              </div>
            </div>

            <div className="col-12">
              <textarea
                className="form-control"
                rows="3"
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Add any additional notes about this company..."
              ></textarea>
            </div>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-3 mt-4 pt-4 border-top">
            <button
              type="button"
              onClick={handleSubmit}
              className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
              style={{
                border: '2px solid #000000',
                color: '#000000',
                backgroundColor: 'transparent',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#000000';
              }}
            >
              <i className="bi bi-bookmark-check-fill me-2"></i>
              {isEditMode ? 'Update Company' : 'Save Company'}
            </button>


            <button
              type="button"
              onClick={onCancel}
              className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
              style={{
                border: '2px solid #000000',
                color: '#000000',
                backgroundColor: 'transparent',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#000000';
              }}
            >
              <i className="bi bi-x-circle me-2"></i>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}