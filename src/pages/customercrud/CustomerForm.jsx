import React, { useState } from 'react';

export default function CustomerForm({ formData, setFormData, onSubmit, onCancel, isEditMode, companies }) {
  const [imagePreview, setImagePreview] = useState(formData.profilePicture);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, profilePicture: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData({ ...formData, profilePicture: null });
  };

  const copyBillingToShipping = () => {
    setFormData({
      ...formData,
      shippingName: formData.name,
      shippingCountry: formData.country,
      shippingState: formData.state,
      shippingCity: formData.city,
      shippingAddress: formData.address,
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
            {isEditMode ? 'Edit Customer' : 'Add New Customer'}
          </h1>
          <button onClick={onCancel} className="btn btn-secondary btn-sm btn-md-md">
            <i className="bi bi-arrow-left me-2"></i>Back to List
          </button>
        </div>

        <div>
          <div className="row g-3">
            {/* Profile Picture Section */}
            <div className="col-12">
              <div className="card border-primary">
                <div className="card-body text-center py-3 py-md-4">
                  <h6 className="text-primary mb-3 fs-6 fs-md-5">
                    <i className="bi bi-camera-fill me-2"></i>Customer Profile Picture
                  </h6>
                  <div className="mb-3">
                    {imagePreview ? (
                      <div className="position-relative d-inline-block">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="rounded-circle"
                          style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'cover',
                            border: '4px solid #000'
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="btn btn-danger btn-sm rounded-circle position-absolute"
                          style={{ top: '-5px', right: '-5px', width: '28px', height: '28px', padding: '0', fontSize: '0.75rem' }}
                        >
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </div>
                    ) : (
                      <div
                        className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center"
                        style={{ width: '100px', height: '100px', border: '3px dashed #000' }}
                      >
                        <i className="bi bi-person-fill" style={{ fontSize: '2.5rem' }}></i>
                      </div>
                    )}
                  </div>

                  <label htmlFor="customerPicture" className="btn btn-primary btn-sm">
                    <i className="bi bi-upload me-2"></i>
                    {imagePreview ? 'Change Picture' : 'Upload Picture'}
                  </label>
                  <input
                    id="customerPicture"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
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
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-info-circle me-2"></i>Basic Information
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person me-1"></i>Full Name *
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter customer name"
                required
              />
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
                placeholder="email@example.com"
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
                placeholder="0300-1234567"
                required
              />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-building me-1"></i>Company
              </label>
              <select
                className="form-select"
                value={formData.companyId || ''}
                onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
              >
                <option value="">Select a Company</option>
                {companies && companies.map(company => (
                  <option key={company.id} value={company.id}>
                    {company.companyName}
                  </option>
                ))}
              </select>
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
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-person-badge me-1"></i>Business Alias (Nick Name)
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
                <i className="bi bi-check-circle me-1"></i>Customer Status
              </label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
              </select>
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
                placeholder="Select State / Province"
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
                value={formData.address || ''}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Street Address"
              />
            </div>

            <div className="col-12 col-sm-6 col-md-4">
              <label className="form-label fw-semibold small">
                <i className="bi bi-mailbox me-1"></i>Postal Code / Zip Code
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.postalCode || ''}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                placeholder="Postal Code"
              />
            </div>
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-file-text me-2"></i>Tax Information <small className="text-muted">(optional)</small>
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
                placeholder="Postal Code / Zip Code"
              />
            </div>

            {/* Additional Details Section */}
            <div className="col-12 mt-3 mt-md-4">
              <div className="bg-light p-2 p-md-3 rounded">
                <h6 className="text-primary mb-0 fs-6">
                  <i className="bi bi-info-square me-2"></i>Additional Details <small className="text-muted">(optional)</small>
                </h6>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-envelope-at me-1"></i>Secondary Email
              </label>
              <input
                type="email"
                className="form-control"
                value={formData.secondaryEmail || ''}
                onChange={(e) => setFormData({ ...formData, secondaryEmail: e.target.value })}
                placeholder="secondary@example.com"
              />
              <div className="form-check mt-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showEmailInvoice"
                  checked={formData.showEmailInvoice || false}
                  onChange={(e) => setFormData({ ...formData, showEmailInvoice: e.target.checked })}
                />
                <label className="form-check-label small" htmlFor="showEmailInvoice">
                  Show Email in Invoice
                </label>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-whatsapp me-1"></i>WhatsApp Number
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
              <div className="form-check mt-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showPhoneInvoice"
                  checked={formData.showPhoneInvoice || false}
                  onChange={(e) => setFormData({ ...formData, showPhoneInvoice: e.target.checked })}
                />
                <label className="form-check-label small" htmlFor="showPhoneInvoice">
                  Show Phone in Invoice
                </label>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label fw-semibold small">
                <i className="bi bi-calendar-event me-1"></i>Default Due Date (Days)
              </label>
              <input
                type="number"
                className="form-control"
                value={formData.dueDateDays || 30}
                onChange={(e) => setFormData({ ...formData, dueDateDays: e.target.value })}
                placeholder="e.g., 30"
                min="0"
              />
              <small className="text-muted d-block mt-1">Documents for this client/vendor will default to this due date unless manually changed</small>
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

            <div className="col-12">
              <label className="form-label fw-semibold small">
                <i className="bi bi-chat-left-text me-1"></i>Notes
              </label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Add any additional notes about this customer..."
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
              {isEditMode ? 'Update Customer' : 'Save Customer'}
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