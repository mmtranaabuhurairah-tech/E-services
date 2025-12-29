// import React, { useState } from 'react';

// export default function CompanyForm({ company, isEditing, onSave, onCancel }) {
//   const [formData, setFormData] = useState(company || {
//     companyName: '',
//     tradeName: '',
//     registrationNumber: '',
//     taxId: '',
//     incorporationDate: '',
//     companyType: '',
//     industry: '',
//     email: '',
//     secondaryEmail: '',
//     phone: '',
//     fax: '',
//     whatsapp: '',
//     website: '',
//     streetAddress: '',
//     city: '',
//     state: '',
//     postalCode: '',
//     country: 'Pakistan',
//     numberOfEmployees: '',
//     annualRevenue: '',
//     businessDescription: '',
//     legalStatus: '',
//     vatNumber: '',
//     taxRate: '',
//     chamberOfCommerceNumber: '',
//     bankName: '',
//     accountNumber: '',
//     iban: '',
//     swiftCode: '',
//     routingNumber: '',
//     bankBranch: '',
//     established: '',
//     ceo: '',
//     chairman: '',
//     cfo: '',
//     coo: '',
//     businessAlias: '',
//     companyStatus: 'Active',
//     fiscalYearEnd: '',
//     dueDateDays: '30',
//     notes: '',
//     logo: null,
//     shippingName: '',
//     shippingCountry: '',
//     shippingState: '',
//     shippingCity: '',
//     shippingAddress: '',
//     shippingPostalCode: '',
//     showEmailInvoice: false,
//     showPhoneInvoice: false
//   });

//   const [logoPreview, setLogoPreview] = useState(company?.logo || null);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleLogoChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setLogoPreview(reader.result);
//         setFormData(prev => ({ ...prev, logo: reader.result }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleRemoveLogo = () => {
//     setLogoPreview(null);
//     setFormData(prev => ({ ...prev, logo: null }));
//   };

//   const copyBillingToShipping = () => {
//     setFormData(prev => ({
//       ...prev,
//       shippingName: formData.companyName,
//       shippingCountry: formData.country,
//       shippingState: formData.state,
//       shippingCity: formData.city,
//       shippingAddress: formData.streetAddress,
//       shippingPostalCode: formData.postalCode
//     }));
//   };

//   const handleSubmit = () => {
//     if (!formData.companyName || !formData.registrationNumber || !formData.email || !formData.phone || !formData.streetAddress || !formData.city || !formData.country) {
//       alert('Required fields bhar dain!');
//       return;
//     }
//     onSave(formData);
//   };

//   return (
//     <div className="container py-4" style={{ maxWidth: '1200px' }}>
//       <div className="card shadow-lg border-0 rounded-4">
//         <div className="card-body p-3 p-md-4">
//           <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 mb-md-4 gap-2">
//             <h1 className="h4 h-md-3 fw-bold text-primary mb-0">
//               <i className="bi bi-pencil-square me-2"></i>
//               {isEditing ? 'Edit Company' : 'Add New Company'}
//             </h1>
//             <button onClick={onCancel} className="btn btn-secondary">
//               <i className="bi bi-arrow-left me-2"></i>Back to List
//             </button>
//           </div>

//           <div className="row g-3">
//             {/* Company Logo Section */}
//             <div className="col-12">
//               <div className="card border-primary">
//                 <div className="card-body text-center py-3 py-md-4">
//                   <h6 className="text-primary mb-3 fs-6 fs-md-5">
//                     <i className="bi bi-image me-2"></i>Company Logo
//                   </h6>
//                   <div className="mb-3">
//                     {logoPreview ? (
//                       <div className="position-relative d-inline-block">
//                         <img
//                           src={logoPreview}
//                           alt="Logo Preview"
//                           className="rounded"
//                           style={{
//                             width: '120px',
//                             height: '120px',
//                             objectFit: 'cover',
//                             border: '4px solid #0d6efd'
//                           }}
//                         />
//                         <button
//                           type="button"
//                           onClick={handleRemoveLogo}
//                           className="btn btn-danger btn-sm rounded-circle position-absolute"
//                           style={{ top: '-5px', right: '-5px', width: '28px', height: '28px', padding: '0' }}
//                         >
//                           <i className="bi bi-x-lg"></i>
//                         </button>
//                       </div>
//                     ) : (
//                       <div
//                         className="bg-primary bg-opacity-10 text-primary rounded d-inline-flex align-items-center justify-content-center"
//                         style={{ width: '120px', height: '120px', border: '3px dashed #0d6efd' }}
//                       >
//                         <i className="bi bi-building" style={{ fontSize: '3rem' }}></i>
//                       </div>
//                     )}
//                   </div>
//                   <label htmlFor="companyLogo" className="btn btn-primary btn-sm">
//                     <i className="bi bi-upload me-2"></i>
//                     {logoPreview ? 'Change Logo' : 'Upload Logo'}
//                   </label>
//                   <input
//                     id="companyLogo"
//                     type="file"
//                     accept="image/*"
//                     onChange={handleLogoChange}
//                     className="d-none"
//                   />
//                   <p className="text-muted mt-2 mb-0">
//                     <small>JPG, PNG or GIF (Max 2MB)</small>
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Basic Information */}
//             <div className="col-12">
//               <div className="bg-light p-2 p-md-3 rounded">
//                 <h6 className="text-primary mb-0 fs-6">
//                   <i className="bi bi-info-circle me-2"></i>Basic Information
//                 </h6>
//               </div>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-building me-1"></i>Company Name *
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="companyName"
//                 value={formData.companyName}
//                 onChange={handleChange}
//                 placeholder="Enter company name"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-shop me-1"></i>Trade Name
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="tradeName"
//                 value={formData.tradeName}
//                 onChange={handleChange}
//                 placeholder="Enter trade name"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-file-text me-1"></i>Registration Number *
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="registrationNumber"
//                 value={formData.registrationNumber}
//                 onChange={handleChange}
//                 placeholder="Enter registration number"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-person-badge me-1"></i>Business Alias
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="businessAlias"
//                 value={formData.businessAlias}
//                 onChange={handleChange}
//                 placeholder="Business Alias"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-briefcase me-1"></i>Industry
//               </label>
//               <select
//                 className="form-select"
//                 name="industry"
//                 value={formData.industry}
//                 onChange={handleChange}
//               >
//                 <option value="">- Select an Industry -</option>
//                 <option value="Technology">Technology</option>
//                 <option value="Healthcare">Healthcare</option>
//                 <option value="Finance">Finance</option>
//                 <option value="Retail">Retail</option>
//                 <option value="Manufacturing">Manufacturing</option>
//                 <option value="Education">Education</option>
//                 <option value="Real Estate">Real Estate</option>
//                 <option value="Construction">Construction</option>
//                 <option value="Transportation">Transportation</option>
//                 <option value="Hospitality">Hospitality</option>
//                 <option value="Other">Other</option>
//               </select>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-building-check me-1"></i>Company Type
//               </label>
//               <select
//                 className="form-select"
//                 name="companyType"
//                 value={formData.companyType}
//                 onChange={handleChange}
//               >
//                 <option value="">Select Type</option>
//                 <option value="private">Private Limited</option>
//                 <option value="public">Public Limited</option>
//                 <option value="partnership">Partnership</option>
//                 <option value="sole">Sole Proprietorship</option>
//                 <option value="llc">LLC</option>
//               </select>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-calendar-event me-1"></i>Incorporation Date
//               </label>
//               <input
//                 type="date"
//                 className="form-control"
//                 name="incorporationDate"
//                 value={formData.incorporationDate}
//                 onChange={handleChange}
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-check-circle me-1"></i>Company Status
//               </label>
//               <select
//                 className="form-select"
//                 name="companyStatus"
//                 value={formData.companyStatus}
//                 onChange={handleChange}
//               >
//                 <option value="Active">Active</option>
//                 <option value="Inactive">Inactive</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Suspended">Suspended</option>
//               </select>
//             </div>

//             <div className="col-12">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-chat-left-text me-1"></i>Business Description
//               </label>
//               <textarea
//                 className="form-control"
//                 rows="3"
//                 name="businessDescription"
//                 value={formData.businessDescription}
//                 onChange={handleChange}
//                 placeholder="Describe your business..."
//               ></textarea>
//             </div>

//             {/* Contact Information */}
//             <div className="col-12 mt-3 mt-md-4">
//               <div className="bg-light p-2 p-md-3 rounded">
//                 <h6 className="text-primary mb-0 fs-6">
//                   <i className="bi bi-telephone me-2"></i>Contact Information
//                 </h6>
//               </div>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-envelope me-1"></i>Email Address *
//               </label>
//               <input
//                 type="email"
//                 className="form-control"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="company@example.com"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-phone me-1"></i>Phone Number *
//               </label>
//               <input
//                 type="tel"
//                 className="form-control"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 placeholder="+92 300 1234567"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-whatsapp me-1"></i>WhatsApp Number
//               </label>
//               <div className="input-group">
//                 <span className="input-group-text">+92</span>
//                 <input
//                   type="tel"
//                   className="form-control"
//                   name="whatsapp"
//                   value={formData.whatsapp}
//                   onChange={handleChange}
//                   placeholder="3001234567"
//                 />
//               </div>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-globe me-1"></i>Website
//               </label>
//               <input
//                 type="url"
//                 className="form-control"
//                 name="website"
//                 value={formData.website}
//                 onChange={handleChange}
//                 placeholder="https://www.example.com"
//               />
//             </div>

//             {/* Address Information */}
//             <div className="col-12 mt-3 mt-md-4">
//               <div className="bg-light p-2 p-md-3 rounded">
//                 <h6 className="text-primary mb-0 fs-6">
//                   <i className="bi bi-geo-alt me-2"></i>Address Information
//                 </h6>
//               </div>
//             </div>

//             <div className="col-12 col-sm-6 col-md-4">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-flag me-1"></i>Country *
//               </label>
//               <select
//                 className="form-select"
//                 name="country"
//                 value={formData.country}
//                 onChange={handleChange}
//               >
//                 <option value="Pakistan">Pakistan</option>
//                 <option value="India">India</option>
//                 <option value="UAE">UAE</option>
//                 <option value="Saudi Arabia">Saudi Arabia</option>
//                 <option value="USA">USA</option>
//                 <option value="UK">UK</option>
//               </select>
//             </div>

//             <div className="col-12 col-sm-6 col-md-4">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-pin-map me-1"></i>State / Province
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="state"
//                 value={formData.state}
//                 onChange={handleChange}
//                 placeholder="State / Province"
//               />
//             </div>

//             <div className="col-12 col-sm-6 col-md-4">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-map me-1"></i>City / Town *
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="city"
//                 value={formData.city}
//                 onChange={handleChange}
//                 placeholder="City/Town Name"
//               />
//             </div>

//             <div className="col-12 col-md-8">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-house me-1"></i>Street Address *
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="streetAddress"
//                 value={formData.streetAddress}
//                 onChange={handleChange}
//                 placeholder="Street Address"
//               />
//             </div>

//             <div className="col-12 col-sm-6 col-md-4">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-mailbox me-1"></i>Postal Code
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="postalCode"
//                 value={formData.postalCode}
//                 onChange={handleChange}
//                 placeholder="Postal Code"
//               />
//             </div>

//             {/* Shipping Details */}
//             <div className="col-12 mt-3 mt-md-4">
//               <div className="bg-light p-2 p-md-3 rounded d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
//                 <h6 className="text-primary mb-0 fs-6">
//                   <i className="bi bi-truck me-2"></i>Shipping Details <small className="text-muted">(optional)</small>
//                 </h6>
//                 <button
//                   type="button"
//                   className="btn btn-sm btn-outline-primary"
//                   onClick={copyBillingToShipping}
//                 >
//                   <i className="bi bi-copy me-1"></i>Copy From Billing
//                 </button>
//               </div>
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-building me-1"></i>Shipping Name
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="shippingName"
//                 value={formData.shippingName}
//                 onChange={handleChange}
//                 placeholder="Name"
//               />
//             </div>

//             <div className="col-12 col-md-6">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-map me-1"></i>Shipping City/Town
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="shippingCity"
//                 value={formData.shippingCity}
//                 onChange={handleChange}
//                 placeholder="City/Town Name"
//               />
//             </div>

//             <div className="col-12">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-house me-1"></i>Shipping Address
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="shippingAddress"
//                 value={formData.shippingAddress}
//                 onChange={handleChange}
//                 placeholder="Street Address"
//               />
//             </div>

//             {/* Additional Details */}
//             <div className="col-12 mt-3 mt-md-4">
//               <div className="bg-light p-2 p-md-3 rounded">
//                 <h6 className="text-primary mb-0 fs-6">
//                   <i className="bi bi-info-square me-2"></i>Additional Details
//                 </h6>
//               </div>
//             </div>

//             <div className="col-12">
//               <label className="form-label fw-semibold small">
//                 <i className="bi bi-chat-left-text me-1"></i>Notes
//               </label>
//               <textarea
//                 className="form-control"
//                 rows="3"
//                 name="notes"
//                 value={formData.notes}
//                 onChange={handleChange}
//                 placeholder="Add any additional notes..."
//               ></textarea>
//             </div>
//           </div>

//           <div className="d-flex flex-column flex-sm-row gap-3 mt-4 pt-4 border-top">
//             <button
//               type="button"
//               onClick={handleSubmit}
//               className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
//               style={{
//                 border: '2px solid #387569',
//                 color: '#387569',
//                 backgroundColor: 'transparent',
//                 transition: 'all 0.3s ease'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.backgroundColor = '#387569';
//                 e.currentTarget.style.color = '#ffffff';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.backgroundColor = 'transparent';
//                 e.currentTarget.style.color = '#387569';
//               }}
//             >
//               <i className="bi bi-bookmark-check-fill me-2"></i>
//               {isEditing ? 'Update Company' : 'Save Company'}
//             </button>

//             <button
//               type="button"
//               onClick={onCancel}
//               className="btn btn-sm w-100 pt-2 pb-2 fs-5 fw-bold"
//               style={{
//                 border: '2px solid #387569',
//                 color: '#387569',
//                 backgroundColor: 'transparent',
//                 transition: 'all 0.3s ease'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.backgroundColor = '#387569';
//                 e.currentTarget.style.color = '#ffffff';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.backgroundColor = 'transparent';
//                 e.currentTarget.style.color = '#387569';
//               }}
//             >
//               <i className="bi bi-x-circle me-2"></i>
//               Cancel
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }