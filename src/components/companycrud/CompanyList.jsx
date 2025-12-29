// import React from 'react';

// export default function CompanyList({ companies, onAddNew, onEdit, onView, onDelete }) {
//   return (
//     <div className="container py-4" style={{ maxWidth: '1200px' }}>
//       <div className="card shadow-lg border-0 rounded-4">
//         <div className="card-body p-3 p-md-4">
//           <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 mb-md-4 gap-2">
//             <h1 className="h4 h-md-3 fw-bold text-primary mb-0">
//               <i className="bi bi-building me-2"></i>
//               Company Management
//             </h1>
//             <button onClick={onAddNew} className="btn btn-primary">
//               <i className="bi bi-plus-circle me-2"></i>Add New Company
//             </button>
//           </div>

//           <div className="table-responsive">
//             {companies.length === 0 ? (
//               <div className="text-center py-5">
//                 <i className="bi bi-building text-muted" style={{ fontSize: '4rem', opacity: 0.3 }}></i>
//                 <p className="text-muted mt-3">Abhi tak koi company register nahi hui. Pehli company add karain!</p>
//               </div>
//             ) : (
//               <table className="table table-hover">
//                 <thead className="table-light">
//                   <tr>
//                     <th>Logo</th>
//                     <th>Company Name</th>
//                     <th>Registration #</th>
//                     <th>Email</th>
//                     <th>Phone</th>
//                     <th>City</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companies.map((company) => (
//                     <tr key={company.id}>
//                       <td>
//                         {company.logo ? (
//                           <img 
//                             src={company.logo} 
//                             alt="Logo" 
//                             style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '5px' }}
//                           />
//                         ) : (
//                           <div 
//                             className="bg-primary bg-opacity-10 text-primary d-inline-flex align-items-center justify-content-center rounded"
//                             style={{ width: '40px', height: '40px' }}
//                           >
//                             <i className="bi bi-building"></i>
//                           </div>
//                         )}
//                       </td>
//                       <td className="fw-semibold">{company.companyName}</td>
//                       <td>{company.registrationNumber}</td>
//                       <td>{company.email}</td>
//                       <td>{company.phone}</td>
//                       <td>{company.city}</td>
//                       <td>
//                         <button 
//                           onClick={() => onView(company)}
//                           className="btn btn-sm btn-outline-info me-1"
//                           title="View Details"
//                         >
//                           <i className="bi bi-eye"></i>
//                         </button>
//                         <button 
//                           onClick={() => onEdit(company)}
//                           className="btn btn-sm btn-outline-primary me-1"
//                           title="Edit"
//                         >
//                           <i className="bi bi-pencil"></i>
//                         </button>
//                         <button 
//                           onClick={() => onDelete(company.id)}
//                           className="btn btn-sm btn-outline-danger"
//                           title="Delete"
//                         >
//                           <i className="bi bi-trash"></i>
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }