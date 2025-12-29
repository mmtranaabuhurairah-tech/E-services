// import React from 'react';

// export default function CompanyView({ company, onEdit, onBack }) {
//   if (!company) return null;

//   return (
//     <div className="container py-4" style={{ maxWidth: '1200px' }}>
//       <div className="card shadow-lg border-0 rounded-4">
//         <div className="card-body p-3 p-md-4">
//           <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 mb-md-4 gap-2">
//             <h1 className="h4 h-md-3 fw-bold text-primary mb-0">
//               <i className="bi bi-eye me-2"></i>Company Details
//             </h1>
//             <div className="d-flex gap-2">
//               <button onClick={onEdit} className="btn btn-primary">
//                 <i className="bi bi-pencil me-2"></i>Edit
//               </button>
//               <button onClick={onBack} className="btn btn-secondary">
//                 <i className="bi bi-arrow-left me-2"></i>Back
//               </button>
//             </div>
//           </div>

//           <div className="row g-4">
//             {/* Logo and Basic Info */}
//             <div className="col-12">
//               <div className="text-center mb-4">
//                 {company.logo ? (
//                   <img
//                     src={company.logo}
//                     alt={company.companyName}
//                     className="rounded shadow"
//                     style={{ width: '150px', height: '150px', objectFit: 'cover', border: '4px solid #0d6efd' }}
//                   />
//                 ) : (
//                   <div
//                     className="bg-primary bg-opacity-10 text-primary rounded d-inline-flex align-items-center justify-content-center shadow"
//                     style={{ width: '150px', height: '150px', border: '3px solid #0d6efd' }}
//                   >
//                     <i className="bi bi-building" style={{ fontSize: '4rem' }}></i>
//                   </div>
//                 )}
//                 <h2 className="mt-3 mb-1 fw-bold">{company.companyName}</h2>
//                 {company.tradeName && (
//                   <p className="text-muted mb-0">Trading as: <strong>{company.tradeName}</strong></p>
//                 )}
//                 {company.businessAlias && (
//                   <p className="text-muted">Alias: {company.businessAlias}</p>
//                 )}
//               </div>
//             </div>

//             {/* Basic Information */}
//             <div className="col-12">
//               <div className="bg-light p-3 rounded mb-3">
//                 <h5 className="text-primary mb-3">
//                   <i className="bi bi-info-circle me-2"></i>Basic Information
//                 </h5>
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <strong><i className="bi bi-file-text me-1"></i>Registration Number:</strong>
//                     <p className="mb-0 ms-3">{company.registrationNumber}</p>
//                   </div>
//                   {company.uniqueKey && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-key me-1"></i>Unique Key:</strong>
//                       <p className="mb-0 ms-3"><code>{company.uniqueKey}</code></p>
//                     </div>
//                   )}
//                   {company.industry && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-briefcase me-1"></i>Industry:</strong>
//                       <p className="mb-0 ms-3">{company.industry}</p>
//                     </div>
//                   )}
//                   {company.companyType && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-building-check me-1"></i>Company Type:</strong>
//                       <p className="mb-0 ms-3">{company.companyType}</p>
//                     </div>
//                   )}
//                   <div className="col-md-6">
//                     <strong><i className="bi bi-check-circle me-1"></i>Status:</strong>
//                     <p className="mb-0 ms-3">
//                       <span className={`badge ${company.companyStatus === 'Active' ? 'bg-success' : company.companyStatus === 'Inactive' ? 'bg-danger' : 'bg-warning'}`}>
//                         {company.companyStatus}
//                       </span>
//                     </p>
//                   </div>
//                   {company.incorporationDate && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-calendar-event me-1"></i>Incorporation Date:</strong>
//                       <p className="mb-0 ms-3">{new Date(company.incorporationDate).toLocaleDateString('en-GB')}</p>
//                     </div>
//                   )}
//                   {company.established && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-calendar-check me-1"></i>Established Year:</strong>
//                       <p className="mb-0 ms-3">{company.established}</p>
//                     </div>
//                   )}
//                   {company.fiscalYearEnd && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-calendar-range me-1"></i>Fiscal Year End:</strong>
//                       <p className="mb-0 ms-3">{new Date(company.fiscalYearEnd).toLocaleDateString('en-GB')}</p>
//                     </div>
//                   )}
//                   {company.numberOfEmployees && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-people me-1"></i>Number of Employees:</strong>
//                       <p className="mb-0 ms-3">{company.numberOfEmployees}</p>
//                     </div>
//                   )}
//                   {company.annualRevenue && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-currency-dollar me-1"></i>Annual Revenue:</strong>
//                       <p className="mb-0 ms-3">{company.annualRevenue}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Contact Information */}
//             <div className="col-12">
//               <div className="bg-light p-3 rounded mb-3">
//                 <h5 className="text-primary mb-3">
//                   <i className="bi bi-telephone me-2"></i>Contact Information
//                 </h5>
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <strong><i className="bi bi-envelope me-1"></i>Email:</strong>
//                     <p className="mb-0 ms-3">
//                       <a href={`mailto:${company.email}`}>{company.email}</a>
//                     </p>
//                   </div>
//                   {company.secondaryEmail && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-envelope-at me-1"></i>Secondary Email:</strong>
//                       <p className="mb-0 ms-3">
//                         <a href={`mailto:${company.secondaryEmail}`}>{company.secondaryEmail}</a>
//                       </p>
//                     </div>
//                   )}
//                   <div className="col-md-6">
//                     <strong><i className="bi bi-phone me-1"></i>Phone:</strong>
//                     <p className="mb-0 ms-3">
//                       <a href={`tel:${company.phone}`}>{company.phone}</a>
//                     </p>
//                   </div>
//                   {company.whatsapp && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-whatsapp me-1"></i>WhatsApp:</strong>
//                       <p className="mb-0 ms-3">+92 {company.whatsapp}</p>
//                     </div>
//                   )}
//                   {company.fax && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-telephone-forward me-1"></i>Fax:</strong>
//                       <p className="mb-0 ms-3">{company.fax}</p>
//                     </div>
//                   )}
//                   {company.website && (
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-globe me-1"></i>Website:</strong>
//                       <p className="mb-0 ms-3">
//                         <a href={company.website} target="_blank" rel="noopener noreferrer">
//                           {company.website}
//                         </a>
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Address Information */}
//             <div className="col-12">
//               <div className="bg-light p-3 rounded mb-3">
//                 <h5 className="text-primary mb-3">
//                   <i className="bi bi-geo-alt me-2"></i>Billing Address
//                 </h5>
//                 <div className="ms-2">
//                   <p className="mb-1"><i className="bi bi-house me-2"></i>{company.streetAddress}</p>
//                   <p className="mb-0">
//                     <i className="bi bi-map me-2"></i>
//                     {company.city}{company.state && `, ${company.state}`}
//                     {company.postalCode && ` - ${company.postalCode}`}
//                   </p>
//                   <p className="mb-0 mt-1">
//                     <i className="bi bi-flag me-2"></i>{company.country}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Shipping Address */}
//             {(company.shippingName || company.shippingAddress || company.shippingCity) && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded mb-3">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-truck me-2"></i>Shipping Address
//                   </h5>
//                   <div className="ms-2">
//                     {company.shippingName && <p className="mb-1"><strong>{company.shippingName}</strong></p>}
//                     {company.shippingAddress && <p className="mb-1"><i className="bi bi-house me-2"></i>{company.shippingAddress}</p>}
//                     {company.shippingCity && (
//                       <p className="mb-0">
//                         <i className="bi bi-map me-2"></i>
//                         {company.shippingCity}{company.shippingState && `, ${company.shippingState}`}
//                         {company.shippingPostalCode && ` - ${company.shippingPostalCode}`}
//                       </p>
//                     )}
//                     {company.shippingCountry && (
//                       <p className="mb-0 mt-1">
//                         <i className="bi bi-flag me-2"></i>{company.shippingCountry}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Tax & Legal Information */}
//             {(company.taxId || company.vatNumber || company.taxRate || company.chamberOfCommerceNumber || company.legalStatus) && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded mb-3">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-file-text me-2"></i>Tax & Legal Information
//                   </h5>
//                   <div className="row g-3">
//                     {company.taxId && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-calculator me-1"></i>Tax ID / NTN:</strong>
//                         <p className="mb-0 ms-3">{company.taxId}</p>
//                       </div>
//                     )}
//                     {company.vatNumber && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-file-earmark-text me-1"></i>VAT Number:</strong>
//                         <p className="mb-0 ms-3">{company.vatNumber}</p>
//                       </div>
//                     )}
//                     {company.taxRate && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-percent me-1"></i>Tax Rate:</strong>
//                         <p className="mb-0 ms-3">{company.taxRate}%</p>
//                       </div>
//                     )}
//                     {company.chamberOfCommerceNumber && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-building-check me-1"></i>Chamber of Commerce:</strong>
//                         <p className="mb-0 ms-3">{company.chamberOfCommerceNumber}</p>
//                       </div>
//                     )}
//                     {company.legalStatus && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-shield-check me-1"></i>Legal Status:</strong>
//                         <p className="mb-0 ms-3">{company.legalStatus}</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Banking Information */}
//             {(company.bankName || company.accountNumber || company.iban || company.swiftCode) && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded mb-3">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-bank me-2"></i>Banking Information
//                   </h5>
//                   <div className="row g-3">
//                     {company.bankName && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-bank2 me-1"></i>Bank Name:</strong>
//                         <p className="mb-0 ms-3">{company.bankName}</p>
//                       </div>
//                     )}
//                     {company.bankBranch && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-building me-1"></i>Bank Branch:</strong>
//                         <p className="mb-0 ms-3">{company.bankBranch}</p>
//                       </div>
//                     )}
//                     {company.accountNumber && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-credit-card me-1"></i>Account Number:</strong>
//                         <p className="mb-0 ms-3">{company.accountNumber}</p>
//                       </div>
//                     )}
//                     {company.iban && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-credit-card-2-front me-1"></i>IBAN:</strong>
//                         <p className="mb-0 ms-3">{company.iban}</p>
//                       </div>
//                     )}
//                     {company.swiftCode && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-globe me-1"></i>SWIFT Code:</strong>
//                         <p className="mb-0 ms-3">{company.swiftCode}</p>
//                       </div>
//                     )}
//                     {company.routingNumber && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-hash me-1"></i>Routing Number:</strong>
//                         <p className="mb-0 ms-3">{company.routingNumber}</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Management Information */}
//             {(company.ceo || company.chairman || company.cfo || company.coo) && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded mb-3">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-people me-2"></i>Management Information
//                   </h5>
//                   <div className="row g-3">
//                     {company.ceo && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-person-badge me-1"></i>CEO / Managing Director:</strong>
//                         <p className="mb-0 ms-3">{company.ceo}</p>
//                       </div>
//                     )}
//                     {company.chairman && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-person-check me-1"></i>Chairman / President:</strong>
//                         <p className="mb-0 ms-3">{company.chairman}</p>
//                       </div>
//                     )}
//                     {company.cfo && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-calculator me-1"></i>CFO:</strong>
//                         <p className="mb-0 ms-3">{company.cfo}</p>
//                       </div>
//                     )}
//                     {company.coo && (
//                       <div className="col-md-6">
//                         <strong><i className="bi bi-gear me-1"></i>COO:</strong>
//                         <p className="mb-0 ms-3">{company.coo}</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Business Description */}
//             {company.businessDescription && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded mb-3">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-chat-left-text me-2"></i>Business Description
//                   </h5>
//                   <p className="mb-0 ms-2">{company.businessDescription}</p>
//                 </div>
//               </div>
//             )}

//             {/* Notes */}
//             {company.notes && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-sticky me-2"></i>Notes
//                   </h5>
//                   <p className="mb-0 ms-2" style={{ whiteSpace: 'pre-wrap' }}>{company.notes}</p>
//                 </div>
//               </div>
//             )}

//             {/* Additional Settings */}
//             {company.dueDateDays && (
//               <div className="col-12">
//                 <div className="bg-light p-3 rounded">
//                   <h5 className="text-primary mb-3">
//                     <i className="bi bi-gear me-2"></i>Additional Settings
//                   </h5>
//                   <div className="row g-3">
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-calendar-event me-1"></i>Default Due Date:</strong>
//                       <p className="mb-0 ms-3">{company.dueDateDays} days</p>
//                     </div>
//                     <div className="col-md-6">
//                       <strong><i className="bi bi-check-square me-1"></i>Invoice Display:</strong>
//                       <p className="mb-0 ms-3">
//                         {company.showEmailInvoice && <span className="badge bg-info me-1">Email</span>}
//                         {company.showPhoneInvoice && <span className="badge bg-info">Phone</span>}
//                         {!company.showEmailInvoice && !company.showPhoneInvoice && '-'}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }