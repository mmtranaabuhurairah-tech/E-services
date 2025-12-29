// import React, { useState } from 'react';
// import CompanyList from './CompanyList';
// import CompanyForm from './CompanyForm';
// import CompanyView from './CompanyView';

// export default function CompanyCRUD() {
//   const [companies, setCompanies] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [currentView, setCurrentView] = useState('list'); // 'list', 'form', 'view'
//   const [selectedCompany, setSelectedCompany] = useState(null);

//   const handleAddNew = () => {
//     setEditingId(null);
//     setSelectedCompany(null);
//     setCurrentView('form');
//   };

//   const handleEdit = (company) => {
//     setEditingId(company.id);
//     setSelectedCompany(company);
//     setCurrentView('form');
//   };

//   const handleView = (company) => {
//     setSelectedCompany(company);
//     setCurrentView('view');
//   };

//   const handleDelete = (id) => {
//     if (window.confirm('Kya aap is company ko delete karna chahte hain?')) {
//       setCompanies(companies.filter(company => company.id !== id));
//     }
//   };

//   const handleSave = (companyData) => {
//     if (editingId !== null) {
//       setCompanies(companies.map(company => 
//         company.id === editingId ? { ...companyData, id: editingId } : company
//       ));
//     } else {
//       const newCompany = {
//         ...companyData,
//         id: Date.now(),
//         uniqueKey: `COMP-${Date.now()}`
//       };
//       setCompanies([...companies, newCompany]);
//     }
//     setCurrentView('list');
//     setEditingId(null);
//     setSelectedCompany(null);
//   };

//   const handleCancel = () => {
//     setCurrentView('list');
//     setEditingId(null);
//     setSelectedCompany(null);
//   };

//   return (
//     <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
//       <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet" />
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/font/bootstrap-icons.min.css" />

//       {currentView === 'list' && (
//         <CompanyList 
//           companies={companies}
//           onAddNew={handleAddNew}
//           onEdit={handleEdit}
//           onView={handleView}
//           onDelete={handleDelete}
//         />
//       )}

//       {currentView === 'form' && (
//         <CompanyForm
//           company={selectedCompany}
//           isEditing={editingId !== null}
//           onSave={handleSave}
//           onCancel={handleCancel}
//         />
//       )}

//       {currentView === 'view' && (
//         <CompanyView
//           company={selectedCompany}
//           onEdit={() => handleEdit(selectedCompany)}
//           onBack={handleCancel}
//         />
//       )}
//     </div>
//   );
// }