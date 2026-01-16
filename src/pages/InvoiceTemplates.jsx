import React, { useState, useEffect } from 'react';
import { Eye, Star, Upload, X, Check } from 'lucide-react';

// Yahan apne saare invoice template components import karein
// import GeneralInvoice1 from './GeneralInvoice1';
// import GeneralInvoice2 from './GeneralInvoice2';
// import BusBooking from './BusBooking';
// ... aur baki sab

// Demo ke liye temporary component
const TemplateComponents = {
  1: () => <div className="p-4"><h4>General Invoice 1 Component</h4><p>Yahan GeneralInvoice1 component render hoga</p></div>,
  2: () => <div className="p-4"><h4>General Invoice 2 Component</h4><p>Yahan GeneralInvoice2 component render hoga</p></div>,
  3: () => <div className="p-4"><h4>General Invoice 3 Component</h4><p>Yahan GeneralInvoice3 component render hoga</p></div>,
  11: () => <div className="p-4"><h4>Bus Booking Component</h4><p>Yahan BusBooking component render hoga</p></div>,
  12: () => <div className="p-4"><h4>Car Booking Component</h4><p>Yahan CarBooking component render hoga</p></div>,
  // Baaki templates ke liye bhi aise hi add karein
};

const InvoiceTemplates = () => {
  const [activeTab, setActiveTab] = useState('invoice');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [userTemplates, setUserTemplates] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateImage, setNewTemplateImage] = useState(null);
  const [newTemplateComponent, setNewTemplateComponent] = useState(null);
  const [selectedForUse, setSelectedForUse] = useState(null);
  const [showSelectionModal, setShowSelectionModal] = useState(false);

  // Initialize with some demo user templates
  useEffect(() => {
    // Demo user templates - isko baad mein localStorage se load karein
    const demoUserTemplates = [
      { 
        id: 1001, 
        name: 'My Custom Invoice 1', 
        image: 'assets/img/custom/my-invoice-1.png', 
        component: () => <div className="p-4 border rounded"><h4>My Custom Invoice 1</h4><p>Yeh mera custom design hai</p></div>,
        date: '2024-01-15',
        type: 'invoice'
      },
      { 
        id: 1002, 
        name: 'Business Template', 
        image: 'assets/img/custom/business-template.png', 
        component: () => <div className="p-4 border rounded"><h4>Business Template</h4><p>Professional business design</p></div>,
        date: '2024-01-20',
        type: 'invoice'
      }
    ];
    setUserTemplates(demoUserTemplates);
  }, []);

  const invoiceTemplates = [
    { id: 1, name: 'General Invoice 1', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'general-invoice-1.html' },
    { id: 2, name: 'General Invoice 2', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'general-invoice-2.html' },
  ];

  const purchaseTemplates = [
    { id: 11, name: 'Bus Booking', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'bus-booking-invoice.html' },
    { id: 12, name: 'Car Booking', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'car-booking-invoice.html' },
  ];

  const receiptTemplates = [
    { id: 26, name: 'Receipt Invoice 1', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'receipt-invoice-1.html' },
    { id: 29, name: 'Receipt Invoice 4', image: 'https://cdn.venngage.com/template/thumbnail/small/5b650276-1deb-4fa5-adee-a0b8b935cb37.webp', link: 'receipt-invoice-4.html' }
  ];

  const getCurrentTemplates = () => {
    const baseTemplates = {
      'invoice': invoiceTemplates,
      'purchases': purchaseTemplates,
      'receipt': receiptTemplates,
      'my-templates': userTemplates
    }[activeTab] || invoiceTemplates;

    return baseTemplates;
  };

  const toggleFavorite = (templateId) => {
    if (favorites.includes(templateId)) {
      setFavorites(favorites.filter(id => id !== templateId));
    } else {
      setFavorites([...favorites, templateId]);
    }
  };

  const handleViewTemplate = (template) => {
    setSelectedTemplate(template);
    setShowModal(true);
  };

  const handleSelectTemplate = (template) => {
    setSelectedForUse(template);
    setShowSelectionModal(true);
  };

  const handleUploadTemplate = () => {
   
    if (newTemplateName && newTemplateComponent) {
      const newTemplate = {
        id: Date.now(),
        name: newTemplateName,
        image: newTemplateImage || 'https://via.placeholder.com/300x400?text=' + newTemplateName,
        component: newTemplateComponent,
        date: new Date().toISOString().split('T')[0],
        type: activeTab
      };
      
      setUserTemplates([...userTemplates, newTemplate]);
      setNewTemplateName('');
      setNewTemplateImage(null);
      setNewTemplateComponent(null);
      setShowUploadModal(false);
      
      alert('Template successfully added!');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewTemplateImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleComponentUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.name.endsWith('.jsx') || file.name.endsWith('.js')) {
      const reader = new FileReader();
      reader.onload = (event) => {
       
        const componentCode = event.target.result;
        const newComponent = () => (
          <div className="p-4 border rounded">
            <h4>{newTemplateName}</h4>
            <p>Uploaded Component</p>
            <pre className="bg-light p-2 mt-2" style={{ fontSize: '12px' }}>
              {componentCode.substring(0, 200)}...
            </pre>
          </div>
        );
        setNewTemplateComponent(() => newComponent);
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a .js or .jsx file');
    }
  };

 const confirmTemplateSelection = () => {
  if (selectedForUse) {
    // منتخب ٹیمپلیٹ کو محفوظ کر لو
    localStorage.setItem('selectedTemplateForInvoice', JSON.stringify({
      id: selectedForUse.id,
      name: selectedForUse.name,
      type: selectedForUse.type || activeTab,
      image: selectedForUse.image || ''
    }));

    console.log("Template selected and saved:", selectedForUse.name);

    // اب create invoice page پر چلے جاؤ
    window.location.href = "/invoices/create";
  }

  // modal بند کر دو
  setShowSelectionModal(false);
  setSelectedForUse(null);
};

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div className="min-vh-100 bg-light">
        <div className="container-fluid p-4">
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center pb-3 border-bottom mb-3">
              <div>
                <h3 className="mb-0 fw-bold">Invoice Templates</h3>
                <p className="text-muted mb-0 small">Choose from our collection of professional invoice templates</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => setShowUploadModal(true)}
              >
                <Upload size={18} className="me-2" />
                Upload My Template
              </button>
            </div>

            <ul className="nav nav-tabs mb-4" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'invoice' ? 'active' : ''}`}
                  onClick={() => setActiveTab('invoice')}
                  type="button"
                >
                  Invoice
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'purchases' ? 'active' : ''}`}
                  onClick={() => setActiveTab('purchases')}
                  type="button"
                >
                  Purchases
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'receipt' ? 'active' : ''}`}
                  onClick={() => setActiveTab('receipt')}
                  type="button"
                >
                  Receipt
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'my-templates' ? 'active' : ''}`}
                  onClick={() => setActiveTab('my-templates')}
                  type="button"
                >
                  <Star size={16} className="me-1" />
                  My Templates ({userTemplates.length})
                </button>
              </li>
            </ul>

            <div className="row g-3">
              {getCurrentTemplates().map((template) => (
                <div key={template.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body p-2">
                      <div className="position-relative" style={{ overflow: 'hidden', borderRadius: '8px' }}>
                        <img
                          className="w-100"
                          src={template.image}
                          alt={template.name}
                          style={{ 
                            aspectRatio: '3/4', 
                            objectFit: 'cover',
                            cursor: 'pointer',
                            transition: 'transform 0.3s'
                          }}
                          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x400?text=' + encodeURIComponent(template.name);
                          }}
                        />
                        
                        <div className="position-absolute d-flex gap-2" style={{ top: '10px', right: '10px' }}>
                          <button
                            className="btn btn-primary btn-sm"
                            style={{
                              borderRadius: '50%',
                              width: '36px',
                              height: '36px',
                              padding: '0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                            onClick={() => handleViewTemplate(template)}
                            title="Preview Template"
                          >
                            <Eye size={18} />
                          </button>
                          
                          <button
                            className="btn btn-success btn-sm"
                            style={{
                              borderRadius: '50%',
                              width: '36px',
                              height: '36px',
                              padding: '0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                            onClick={() => handleSelectTemplate(template)}
                            title="Use This Template"
                          >
                            <Check size={18} />
                          </button>
                        </div>

                        {template.id >= 1000 && (
                          <span className="position-absolute bg-warning text-dark px-2 py-1 rounded"
                            style={{ bottom: '10px', left: '10px', fontSize: '12px', fontWeight: 'bold' }}>
                            My Design
                          </span>
                        )}
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-2 px-2 pb-1">
                        <div style={{ flex: 1 }}>
                          <div className="fw-semibold small text-dark">
                            {template.name}
                          </div>
                          {template.date && (
                            <div className="text-muted" style={{ fontSize: '11px' }}>
                              Created: {template.date}
                            </div>
                          )}
                        </div>
                        <button
                          className="btn btn-sm p-0"
                          onClick={() => toggleFavorite(template.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '50%',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <Star
                            size={18}
                            fill={favorites.includes(template.id) ? '#ffc107' : 'none'}
                            color={favorites.includes(template.id) ? '#ffc107' : '#6c757d'}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
          onClick={() => setShowModal(false)}
        >
          <div 
            className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '90vw' }}
          >
            <div className="modal-content">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">
                  {selectedTemplate?.name}
                  {selectedTemplate?.id >= 1000 && (
                    <span className="badge bg-warning ms-2">My Template</span>
                  )}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body p-0" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
                {selectedTemplate ? (
                  selectedTemplate.component ? (
                    React.createElement(selectedTemplate.component)
                  ) : TemplateComponents[selectedTemplate.id] ? (
                    React.createElement(TemplateComponents[selectedTemplate.id])
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-muted">Template component not found for ID: {selectedTemplate?.id}</p>
                      <img
                        src={selectedTemplate?.image}
                        alt={selectedTemplate?.name}
                        className="img-fluid mt-3"
                        style={{ maxHeight: '60vh' }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/600x800?text=' + encodeURIComponent(selectedTemplate?.name);
                        }}
                      />
                    </div>
                  )
                ) : null}
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowModal(false);
                    handleSelectTemplate(selectedTemplate);
                  }}
                >
                  Use This Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Template Modal */}
      {showUploadModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}
          onClick={() => setShowUploadModal(false)}
        >
          <div 
            className="modal-dialog modal-lg modal-dialog-centered" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Upload Your Template</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowUploadModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Template Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newTemplateName}
                    onChange={(e) => setNewTemplateName(e.target.value)}
                    placeholder="Enter template name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Template Image (Preview)</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  {newTemplateImage && (
                    <img
                      src={newTemplateImage}
                      alt="Preview"
                      className="img-fluid mt-2 rounded"
                      style={{ maxHeight: '200px' }}
                    />
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Template Component File (.jsx/.js)</label>
                  <input
                    type="file"
                    className="form-control"
                    accept=".js,.jsx"
                    onChange={handleComponentUpload}
                  />
                  <small className="text-muted">
                    Upload your React component file
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">Template Type</label>
                  <select 
                    className="form-select"
                    value={activeTab}
                    onChange={(e) => setActiveTab(e.target.value)}
                  >
                    <option value="invoice">Invoice</option>
                    <option value="purchases">Purchases</option>
                    <option value="receipt">Receipt</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowUploadModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUploadTemplate}
                  disabled={!newTemplateName || !newTemplateComponent}
                >
                  Upload Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Selection Confirmation Modal */}
      {showSelectionModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1070 }}
          onClick={() => setShowSelectionModal(false)}
        >
          <div 
            className="modal-dialog modal-dialog-centered" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Confirm Template Selection</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowSelectionModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Are you sure you want to use <strong>"{selectedForUse?.name}"</strong> template?
                </p>
                <div className="alert alert-info">
                  <small>
                    This template will be loaded in the editor. You can then customize it further.
                  </small>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowSelectionModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={confirmTemplateSelection}
                >
                  Yes, Use This Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .nav-tabs .nav-link {
          border: none;
          color: #6c757d;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s;
        }

        .nav-tabs .nav-link:hover {
          color: #0d6efd;
          border-bottom: 2px solid #0d6efd;
        }

        .nav-tabs .nav-link.active {
          color: #0d6efd;
          background-color: transparent;
          border-bottom: 2px solid #0d6efd;
        }

        .card {
          transition: all 0.3s;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }

        .badge {
          font-size: 0.7em;
          padding: 0.25em 0.6em;
        }
      `}</style>
    </>
  );
};

export default InvoiceTemplates;