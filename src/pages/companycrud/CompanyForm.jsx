import React, { useState } from 'react';

export default function CompanyForm({ company, isEditing, onSave, onCancel }) {
  const [formData, setFormData] = useState(company || {
    companyName: '',
    tradeName: '',
    registrationNumber: '',
    taxId: '',
    incorporationDate: '',
    companyType: '',
    industry: '',
    email: '',
    secondaryEmail: '',
    phone: '',
    fax: '',
    whatsapp: '',
    website: '',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'Pakistan',
    numberOfEmployees: '',
    annualRevenue: '',
    businessDescription: '',
    legalStatus: '',
    vatNumber: '',
    taxRate: '',
    chamberOfCommerceNumber: '',
    bankName: '',
    accountNumber: '',
    iban: '',
    swiftCode: '',
    routingNumber: '',
    bankBranch: '',
    established: '',
    ceo: '',
    chairman: '',
    cfo: '',
    coo: '',
    businessAlias: '',
    companyStatus: 'Active',
    fiscalYearEnd: '',
    dueDateDays: '30',
    notes: '',
    logo: null,
    shippingName: '',
    shippingCountry: '',
    shippingState: '',
    shippingCity: '',
    shippingAddress: '',
    shippingPostalCode: '',
    showEmailInvoice: false,
    showPhoneInvoice: false,
    signatures: [],
    bankAccounts: []
  });

  const [logoPreview, setLogoPreview] = useState(company?.logo || null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setFormData(prev => ({ ...prev, logo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    setFormData(prev => ({ ...prev, logo: null }));
  };

  const addSignature = () => {
    setFormData(prev => ({
      ...prev,
      signatures: [...prev.signatures, {
        id: Date.now(),
        signerName: '',
        designation: '',
        signatureImage: null,
        signaturePreview: null
      }]
    }));
  };

  const removeSignature = (id) => {
    setFormData(prev => ({
      ...prev,
      signatures: prev.signatures.filter(sig => sig.id !== id)
    }));
  };

  const updateSignatureName = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      signatures: prev.signatures.map(sig =>
        sig.id === id ? { ...sig, [field]: value } : sig
      )
    }));
  };

  const handleSignatureImageChange = (id, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          signatures: prev.signatures.map(sig =>
            sig.id === id ? { 
              ...sig, 
              signatureImage: reader.result,
              signaturePreview: reader.result 
            } : sig
          )
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeSignatureImage = (id) => {
    setFormData(prev => ({
      ...prev,
      signatures: prev.signatures.map(sig =>
        sig.id === id ? { ...sig, signatureImage: null, signaturePreview: null } : sig
      )
    }));
  };

  const addBankAccount = () => {
    setFormData(prev => ({
      ...prev,
      bankAccounts: [...prev.bankAccounts, {
        id: Date.now(),
        bankName: '',
        accountTitle: '',
        accountNumber: '',
        iban: '',
        swiftCode: '',
        branchName: '',
        branchCode: ''
      }]
    }));
  };

  const removeBankAccount = (id) => {
    setFormData(prev => ({
      ...prev,
      bankAccounts: prev.bankAccounts.filter(acc => acc.id !== id)
    }));
  };

  const updateBankAccount = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      bankAccounts: prev.bankAccounts.map(acc =>
        acc.id === id ? { ...acc, [field]: value } : acc
      )
    }));
  };

  const copyBillingToShipping = () => {
    setFormData(prev => ({
      ...prev,
      shippingName: formData.companyName,
      shippingCountry: formData.country,
      shippingState: formData.state,
      shippingCity: formData.city,
      shippingAddress: formData.streetAddress,
      shippingPostalCode: formData.postalCode
    }));
  };

  const handleSubmit = () => {
    const errors = [];

    if (!formData.companyName?.trim()) errors.push("Company Name");
    if (!formData.registrationNumber?.trim()) errors.push("Registration Number");
    if (!formData.email?.trim()) errors.push("Email Address");
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.push("Valid Email Address");
    if (!formData.phone?.trim()) errors.push("Phone Number");
    if (!formData.streetAddress?.trim()) errors.push("Street Address");
    if (!formData.city?.trim()) errors.push("City");
    if (!formData.country?.trim()) errors.push("Country");

    // Signatures validation
    const hasInvalidSignature = formData.signatures.some(sig => !sig.signerName?.trim());
    if (hasInvalidSignature) errors.push("All signatures must have Signer Name");

    if (errors.length > 0) {
      alert(`Required fields bhar dain ya sahi format mein dalain!\n\n• ${errors.join('\n• ')}`);
      return;
    }

    onSave(formData);
  };

  return (
    <div className="container py-4" style={{ maxWidth: '1200px' }}>
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 mb-md-4 gap-2">
            <h1 className="h4 h-md-3 fw-bold mb-0" style={{ color: '#000' }}>
              <i className="bi bi-pencil-square me-2"></i>
              {isEditing ? 'Edit Company' : 'Add New Company'}
            </h1>
            <button onClick={onCancel} className="btn" style={{ 
              backgroundColor: '#6c757d', 
              color: '#fff',
              border: 'none'
            }}>
              <i className="bi bi-arrow-left me-2"></i>Back to List
            </button>
          </div>

          <div className="row g-3">
            {/* Company Logo Section */}
            <div className="col-12">
              <div className="card" style={{ border: '2px solid #000' }}>
                <div className="card-body text-center py-3 py-md-4">
                  <h6 className="mb-3 fs-6 fs-md-5" style={{ color: '#000' }}>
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
                          className="btn btn-sm rounded-circle position-absolute"
                          style={{ 
                            top: '-5px', 
                            right: '-5px', 
                            width: '28px', 
                            height: '28px', 
                            padding: '0',
                            backgroundColor: '#000',
                            color: '#fff',
                            border: 'none'
                          }}
                        >
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </div>
                    ) : (
                      <div
                        className="rounded d-inline-flex align-items-center justify-content-center"
                        style={{ 
                          width: '120px', 
                          height: '120px', 
                          border: '3px dashed #000',
                          backgroundColor: '#f8f9fa',
                          color: '#000'
                        }}
                      >
                        <i className="bi bi-building" style={{ fontSize: '3rem' }}></i>
                      </div>
                    )}
                  </div>
                  <label htmlFor="companyLogo" className="btn btn-sm" style={{
                    backgroundColor: '#000',
                    color: '#fff',
                    border: 'none'
                  }}>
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

            {/* Basic Information */}
            <div className="col-12">
              <div className="p-2 p-md-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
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
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-shop me-1"></i>Trade Name
              </label>
              <input
                type="text"
                className="form-control"
                name="tradeName"
                value={formData.tradeName}
                onChange={handleChange}
                placeholder="Enter trade name"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-file-text me-1"></i>Registration Number *
              </label>
              <input
                type="text"
                className="form-control"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="Enter registration number"
                pattern="[0-9A-Za-z-]{5,}"
                title="Minimum 5 characters (letters, numbers, hyphen allowed)"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person-badge me-1"></i>Business Alias
              </label>
              <input
                type="text"
                className="form-control"
                name="businessAlias"
                value={formData.businessAlias}
                onChange={handleChange}
                placeholder="Business Alias"
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-briefcase me-1"></i>Industry
              </label>
              <select
                className="form-select"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                style={{ borderColor: '#dee2e6' }}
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
                name="companyType"
                value={formData.companyType}
                onChange={handleChange}
                style={{ borderColor: '#dee2e6' }}
              >
                <option value="">Select Type</option>
                <option value="private">Private Limited</option>
                <option value="public">Public Limited</option>
                <option value="partnership">Partnership</option>
                <option value="sole">Sole Proprietorship</option>
                <option value="llc">LLC</option>
              </select>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-calendar-event me-1"></i>Incorporation Date
              </label>
              <input
                type="date"
                className="form-control"
                name="incorporationDate"
                value={formData.incorporationDate}
                onChange={handleChange}
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-check-circle me-1"></i>Company Status
              </label>
              <select
                className="form-select"
                name="companyStatus"
                value={formData.companyStatus}
                onChange={handleChange}
                style={{ borderColor: '#dee2e6' }}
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
                rows="3"
                name="businessDescription"
                value={formData.businessDescription}
                onChange={handleChange}
                placeholder="Describe your business..."
                style={{ borderColor: '#dee2e6' }}
              ></textarea>
            </div>

            {/* Contact Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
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
                name="email"
                value={formData.email}
                onChange={handleChange}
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
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                pattern="\+?\d{8,15}"
                title="8 to 15 digits with optional +"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-whatsapp me-1"></i>WhatsApp Number
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderColor: '#dee2e6' }}>+92</span>
                <input
                  type="tel"
                  className="form-control"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="3001234567"
                  pattern="\d{10}"
                  title="10 digits only (without +92)"
                />
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-globe me-1"></i>Website
              </label>
              <input
                type="url"
                className="form-control"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://www.example.com"
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            {/* Address Information */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
                  <i className="bi bi-geo-alt me-2"></i>Address Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-flag me-1"></i>Country *
              </label>
              <select
                className="form-select"
                name="country"
                value={formData.country}
                onChange={handleChange}
                style={{ borderColor: '#dee2e6' }}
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
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State / Province"
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-map me-1"></i>City / Town *
              </label>
              <input
                type="text"
                className="form-control"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City/Town Name"
                required
              />
            </div>

            <div className="col-12 col-md-8">
              <label className="form-label fw-semibold small">
                <i className="bi bi-house me-1"></i>Street Address *
              </label>
              <input
                type="text"
                className="form-control"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleChange}
                placeholder="Street Address"
                required
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-mailbox me-1"></i>Postal Code
              </label>
              <input
                type="text"
                className="form-control"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="Postal Code"
                pattern="[0-9A-Za-z\s-]{3,10}"
              />
            </div>

            {/* Shipping Details */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
                  <i className="bi bi-truck me-2"></i>Shipping Details <small className="text-muted">(optional)</small>
                </h6>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={copyBillingToShipping}
                  style={{
                    border: '2px solid #000',
                    color: '#000',
                    backgroundColor: 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#000';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#000';
                  }}
                >
                  <i className="bi bi-copy me-1"></i>Copy From Billing
                </button>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-building me-1"></i>Shipping Name
              </label>
              <input
                type="text"
                className="form-control"
                name="shippingName"
                value={formData.shippingName}
                onChange={handleChange}
                placeholder="Name"
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-map me-1"></i>Shipping City/Town
              </label>
              <input
                type="text"
                className="form-control"
                name="shippingCity"
                value={formData.shippingCity}
                onChange={handleChange}
                placeholder="City/Town Name"
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold small">
                <i className="bi bi-house me-1"></i>Shipping Address
              </label>
              <input
                type="text"
                className="form-control"
                name="shippingAddress"
                value={formData.shippingAddress}
                onChange={handleChange}
                placeholder="Street Address"
                style={{ borderColor: '#dee2e6' }}
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-mailbox me-1"></i>Shipping Postal Code
              </label>
              <input
                type="text"
                className="form-control"
                name="shippingPostalCode"
                value={formData.shippingPostalCode}
                onChange={handleChange}
                placeholder="Postal Code"
                pattern="[0-9A-Za-z\s-]{3,10}"
              />
            </div>

            {/* Additional Details */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
                  <i className="bi bi-info-square me-2"></i>Additional Details
                </h6>
              </div>
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold small">
                <i className="bi bi-chat-left-text me-1"></i>Notes
              </label>
              <textarea
                className="form-control"
                rows="3"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add any additional notes..."
                style={{ borderColor: '#dee2e6' }}
              ></textarea>
            </div>

            {/* Company Signature Section */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
                  <i className="bi bi-pen me-2"></i>Company Signatures
                </h6>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={addSignature}
                  style={{
                    backgroundColor: '#000',
                    color: '#fff',
                    border: 'none'
                  }}
                >
                  <i className="bi bi-plus-circle me-1"></i>Add Signature
                </button>
              </div>
            </div>

            {formData.signatures.length === 0 && (
              <div className="col-12">
                <div className="alert alert-light text-center" style={{ border: '1px dashed #dee2e6' }}>
                  <i className="bi bi-info-circle me-2"></i>
                  No signatures added yet. Click "Add Signature" to add one.
                </div>
              </div>
            )}

            {formData.signatures.map((signature, index) => (
              <div key={signature.id} className="col-12">
                <div className="card mb-3" style={{ border: '2px solid #dee2e6' }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0" style={{ color: '#000' }}>
                        <i className="bi bi-pen-fill me-2"></i>Signature #{index + 1}
                      </h6>
                      <button
                        type="button"
                        onClick={() => removeSignature(signature.id)}
                        className="btn btn-sm"
                        style={{
                          backgroundColor: '#dc3545',
                          color: '#fff',
                          border: 'none'
                        }}
                      >
                        <i className="bi bi-trash me-1"></i>Remove
                      </button>
                    </div>

                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-person me-1"></i>Signer Name *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={signature.signerName}
                          onChange={(e) => updateSignatureName(signature.id, 'signerName', e.target.value)}
                          placeholder="Enter signer name"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-award me-1"></i>Designation
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={signature.designation}
                          onChange={(e) => updateSignatureName(signature.id, 'designation', e.target.value)}
                          placeholder="e.g., CEO, Director, Manager"
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-image me-1"></i>Signature Image
                        </label>
                        <div className="text-center py-3" style={{ border: '2px solid #dee2e6', borderRadius: '8px', backgroundColor: '#f8f9fa' }}>
                          <div className="mb-3">
                            {signature.signaturePreview ? (
                              <div className="position-relative d-inline-block">
                                <img
                                  src={signature.signaturePreview}
                                  alt="Signature Preview"
                                  className="rounded"
                                  style={{
                                    maxWidth: '250px',
                                    maxHeight: '100px',
                                    objectFit: 'contain',
                                    border: '2px solid #000',
                                    padding: '8px',
                                    backgroundColor: '#fff'
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={() => removeSignatureImage(signature.id)}
                                  className="btn btn-sm rounded-circle position-absolute"
                                  style={{ 
                                    top: '-8px', 
                                    right: '-8px', 
                                    width: '24px', 
                                    height: '24px', 
                                    padding: '0',
                                    backgroundColor: '#dc3545',
                                    color: '#fff',
                                    border: 'none',
                                    fontSize: '12px'
                                  }}
                                >
                                  <i className="bi bi-x"></i>
                                </button>
                              </div>
                            ) : (
                              <div
                                className="rounded d-inline-flex align-items-center justify-content-center"
                                style={{ 
                                  width: '250px', 
                                  height: '100px', 
                                  border: '2px dashed #6c757d',
                                  backgroundColor: '#fff',
                                  color: '#6c757d'
                                }}
                              >
                                <div>
                                  <i className="bi bi-pen d-block" style={{ fontSize: '2rem' }}></i>
                                  <small>No signature uploaded</small>
                                </div>
                              </div>
                            )}
                          </div>
                          <label htmlFor={`signature-${signature.id}`} className="btn btn-sm" style={{
                            backgroundColor: '#000',
                            color: '#fff',
                            border: 'none'
                          }}>
                            <i className="bi bi-upload me-2"></i>
                            {signature.signaturePreview ? 'Change' : 'Upload'}
                          </label>
                          <input
                            id={`signature-${signature.id}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleSignatureImageChange(signature.id, e)}
                            className="d-none"
                          />
                          <p className="text-muted mt-2 mb-0">
                            <small>PNG recommended (Max 2MB)</small>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Bank Accounts Section */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="p-2 p-md-3 rounded d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
                <h6 className="mb-0 fs-6" style={{ color: '#000' }}>
                  <i className="bi bi-bank me-2"></i>Bank Accounts
                </h6>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={addBankAccount}
                  style={{
                    backgroundColor: '#000',
                    color: '#fff',
                    border: 'none'
                  }}
                >
                  <i className="bi bi-plus-circle me-1"></i>Add Bank Account
                </button>
              </div>
            </div>

            {formData.bankAccounts.length === 0 && (
              <div className="col-12">
                <div className="alert alert-light text-center" style={{ border: '1px dashed #dee2e6' }}>
                  <i className="bi bi-info-circle me-2"></i>
                  No bank accounts added yet. Click "Add Bank Account" to add one.
                </div>
              </div>
            )}

            {formData.bankAccounts.map((account, index) => (
              <div key={account.id} className="col-12">
                <div className="card mb-3" style={{ border: '2px solid #dee2e6' }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0" style={{ color: '#000' }}>
                        <i className="bi bi-bank2 me-2"></i>Bank Account #{index + 1}
                      </h6>
                      <button
                        type="button"
                        onClick={() => removeBankAccount(account.id)}
                        className="btn btn-sm"
                        style={{
                          backgroundColor: '#dc3545',
                          color: '#fff',
                          border: 'none'
                        }}
                      >
                        <i className="bi bi-trash me-1"></i>Remove
                      </button>
                    </div>

                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-bank me-1"></i>Bank Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.bankName}
                          onChange={(e) => updateBankAccount(account.id, 'bankName', e.target.value)}
                          placeholder="Bank Name"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-person me-1"></i>Account Title
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.accountTitle}
                          onChange={(e) => updateBankAccount(account.id, 'accountTitle', e.target.value)}
                          placeholder="Account Title"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-credit-card me-1"></i>Account Number
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{5,20}"
                          className="form-control"
                          value={account.accountNumber}
                          onChange={(e) => updateBankAccount(account.id, 'accountNumber', e.target.value)}
                          placeholder="Account Number"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-credit-card-2-front me-1"></i>IBAN
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.iban}
                          onChange={(e) => updateBankAccount(account.id, 'iban', e.target.value)}
                          placeholder="PK36ABCD0000001234567890"
                          pattern="[A-Za-z0-9]{5,34}"
                        />
                      </div>

                      <div className="col-12 col-md-4">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-globe me-1"></i>SWIFT Code
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.swiftCode}
                          onChange={(e) => updateBankAccount(account.id, 'swiftCode', e.target.value)}
                          placeholder="SWIFT/BIC Code"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>

                      <div className="col-12 col-md-4">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-building me-1"></i>Branch Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.branchName}
                          onChange={(e) => updateBankAccount(account.id, 'branchName', e.target.value)}
                          placeholder="Branch Name"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>

                      <div className="col-12 col-md-4">
                        <label className="form-label fw-semibold small">
                          <i className="bi bi-hash me-1"></i>Branch Code
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={account.branchCode}
                          onChange={(e) => updateBankAccount(account.id, 'branchCode', e.target.value)}
                          placeholder="Branch Code"
                          style={{ borderColor: '#dee2e6' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Submit Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 mt-4 pt-4 border-top">
              <button
                type="button"
                onClick={handleSubmit}
                className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
                style={{
                  border: '2px solid #000',
                  color: '#000',
                  backgroundColor: 'transparent',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#000';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#000';
                }}
              >
                <i className="bi bi-bookmark-check-fill me-2"></i>
                {isEditing ? 'Update Company' : 'Save Company'}
              </button>

              <button
                type="button"
                onClick={onCancel}
                className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
                style={{
                  border: '2px solid #6c757d',
                  color: '#6c757d',
                  backgroundColor: 'transparent',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#6c757d';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#6c757d';
                }}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}