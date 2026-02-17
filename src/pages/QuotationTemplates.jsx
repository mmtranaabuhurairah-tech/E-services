import React, { useState, useEffect } from "react";
import { Eye, Star, X, Check, Upload } from 'lucide-react';
import TemplateRegistry from '../components/TemplateRegistry';
import { hasPermission } from '../utils/permissions';

const dummyQuotation = {
    id: 'QUT-TEMP',
    type: 'quotation',
    createdOn: new Date().toLocaleDateString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    customer: {
        name: 'Ahmed Trading Co.',
        email: 'contact@ahmedtrading.com',
        phone: '+92 321 7788990',
        address: 'Shop #15, Liberty Market, Lahore'
    },
    company: {
        name: 'E-Services Hub',
        email: 'quotes@eservices-hub.com',
        phone: '+92 42 35566778',
        address: 'Office 12, Arfa Tower, Ferozepur Road, Lahore'
    },
    items: [
        { id: 1, product: 'Web Development Package', quantity: 1, rate: 150000, amount: 150000 },
        { id: 2, product: 'SEO Optimization', quantity: 1, rate: 25000, amount: 25000 },
        { id: 3, product: 'Annual Maintenance', quantity: 1, rate: 30000, amount: 30000 }
    ],
    amount: 205000,
    paid: 0,
    status: 'pending',
    notes: 'Quote valid for 30 days. Payment terms: 50% advance, 50% on completion.'
};

const dummyTotals = { subtotal: 205000, tax: 0, discount: 0 };

const QuotationTemplates = () => {
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showSelectionModal, setShowSelectionModal] = useState(false);
    const [activeTemplateId, setActiveTemplateId] = useState(null);
    const [selectedForUse, setSelectedForUse] = useState(null);

    // Upload Template States
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [userTemplates, setUserTemplates] = useState([]);
    const [newTemplateName, setNewTemplateName] = useState('');
    const [newTemplateImage, setNewTemplateImage] = useState(null);
    const [newTemplateComponent, setNewTemplateComponent] = useState('');

    useEffect(() => {
        const storedFavorites = localStorage.getItem('quotationTemplateFavorites');
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites));

        const selectedTemplateStr = localStorage.getItem('selectedTemplateForQuotation');
        if (selectedTemplateStr) {
            try {
                const selectedTemplate = JSON.parse(selectedTemplateStr);
                setActiveTemplateId(selectedTemplate.id);
            } catch (err) {
                console.error("Error loading active template ID:", err);
            }
        }

        const storedUserTemplates = localStorage.getItem('userQuotationTemplates');
        if (storedUserTemplates) {
            try {
                setUserTemplates(JSON.parse(storedUserTemplates));
            } catch (err) {
                console.error("Error loading user templates:", err);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('quotationTemplateFavorites', JSON.stringify(favorites));
    }, [favorites]);

    // Quotation-specific templates - Get from TemplateRegistry
    const quotationTemplates = TemplateRegistry.getTemplates('quotation');

    const getCurrentTemplates = () => {
        return [...quotationTemplates, ...userTemplates];
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewTemplateImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleComponentUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewTemplateComponent(reader.result);
            };
            reader.readAsText(file);
        }
    };

    const handleUploadTemplate = () => {
        if (!newTemplateName || !newTemplateComponent) return;

        const newTemplate = {
            id: Date.now(),
            name: newTemplateName,
            image: newTemplateImage || 'https://placehold.jp/300x400.png?text=Custom+Quote',
            componentCode: newTemplateComponent,
            isUserUploaded: true,
            date: new Date().toLocaleDateString()
        };

        const updatedUserTemplates = [...userTemplates, newTemplate];
        setUserTemplates(updatedUserTemplates);
        localStorage.setItem('userQuotationTemplates', JSON.stringify(updatedUserTemplates));

        setNewTemplateName('');
        setNewTemplateImage(null);
        setNewTemplateComponent('');
        setShowUploadModal(false);
    };

    const deleteUserTemplate = (id) => {
        const updated = userTemplates.filter(t => t.id !== id);
        setUserTemplates(updated);
        localStorage.setItem('userQuotationTemplates', JSON.stringify(updated));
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

    const confirmTemplateSelection = () => {
        if (selectedForUse) {
            localStorage.setItem('selectedTemplateForQuotation', JSON.stringify({
                id: selectedForUse.id,
                name: selectedForUse.name,
                type: 'quotation',
                image: selectedForUse.image || ''
            }));

            setActiveTemplateId(selectedForUse.id);
            console.log("Template selected and saved:", selectedForUse.name);
            window.location.href = "/quotations/create";
        }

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
                        <div className="pb-3 border-bottom mb-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h3 className="mb-0 fw-bold">Quotation Templates</h3>
                                    <p className="text-muted mb-0 small">Choose from our collection of professional quotation templates</p>
                                </div>
                                {hasPermission('quotations', 'update') && (
                                    <button
                                        className="btn btn-dark d-flex align-items-center gap-2 px-4 shadow-sm"
                                        style={{ borderRadius: '10px' }}
                                        onClick={() => setShowUploadModal(true)}
                                    >
                                        <Upload size={18} />
                                        <span>Upload Design</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="row g-3">
                            {getCurrentTemplates().map((template) => (
                                <div key={template.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                    <div className={`card h-100 border-0 shadow-sm position-relative ${activeTemplateId === template.id ? 'active-template-card' : ''}`} style={{ overflow: 'visible' }}>
                                        {activeTemplateId === template.id && (
                                            <div className="position-absolute" style={{ top: '10px', right: '10px', zIndex: 100 }}>
                                                <span className="badge bg-success shadow-sm px-2 py-1 d-flex align-items-center gap-1" style={{ fontSize: '10px' }}>
                                                    <Check size={10} strokeWidth={4} />
                                                    ACTIVE
                                                </span>
                                            </div>
                                        )}
                                        <div className="card-body p-0">
                                            <div className="position-relative bg-white" style={{
                                                height: '320px',
                                                overflow: 'hidden',
                                                borderRadius: '8px 8px 0 0',
                                                borderBottom: '1px solid #eee'
                                            }}>
                                                <div style={{
                                                    width: '900px',
                                                    transform: 'scale(0.25)',
                                                    transformOrigin: 'top left',
                                                    pointerEvents: 'none',
                                                    position: 'absolute',
                                                    top: '15px',
                                                    left: '15px'
                                                }}>
                                                    {template.isUserUploaded ? (
                                                        <div className="p-4 bg-light text-center" style={{ width: '900px', height: '1200px' }}>
                                                            <h4>{template.name}</h4>
                                                            <p>User Uploaded Quotation Design</p>
                                                            <div className="mt-5 border p-3 bg-white">
                                                                <p className="text-muted small italic">Live preview for uploaded code is limited in gallery view.</p>
                                                                <hr />
                                                                <div className="text-start">
                                                                    <strong>Customer:</strong> {dummyQuotation.customer.name}<br />
                                                                    <strong>Total:</strong> ${dummyQuotation.amount}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        TemplateRegistry.render(template.id, { invoice: dummyQuotation, totals: dummyTotals })
                                                    )}
                                                </div>

                                                <div className="template-overlay position-absolute w-100 h-100 d-flex gap-2 justify-content-center align-items-center" style={{
                                                    background: 'rgba(255,255,255,0.7)',
                                                    opacity: 0,
                                                    transition: 'opacity 0.3s',
                                                    top: 0,
                                                    left: 0,
                                                    zIndex: 10
                                                }}>
                                                    {hasPermission('quotations', 'read') && (
                                                        <button
                                                            className="btn btn-primary shadow-sm"
                                                            style={{ borderRadius: '50%', width: '45px', height: '45px' }}
                                                            onClick={() => handleViewTemplate(template)}
                                                            title="Preview Full Screen"
                                                        >
                                                            <Eye size={20} />
                                                        </button>
                                                    )}

                                                    {hasPermission('quotations', 'create') && (
                                                        <button
                                                            className="btn btn-success shadow-sm"
                                                            style={{ borderRadius: '50%', width: '45px', height: '45px' }}
                                                            onClick={() => handleSelectTemplate(template)}
                                                            title="Use This Template"
                                                        >
                                                            <Check size={20} />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center mt-3 px-3 pb-3">
                                                <div style={{ flex: 1 }}>
                                                    <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                                                        {template.name}
                                                    </div>
                                                    {template.date && (
                                                        <div className="text-muted" style={{ fontSize: '11px' }}>
                                                            Created: {template.date}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="d-flex gap-2 align-items-center">
                                                    {template.isUserUploaded && hasPermission('quotations', 'update') && (
                                                        <button
                                                            className="btn btn-outline-danger btn-sm p-1 border-0"
                                                            onClick={() => deleteUserTemplate(template.id)}
                                                            title="Delete Template"
                                                        >
                                                            <X size={18} />
                                                        </button>
                                                    )}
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
                                                        }}
                                                    >
                                                        <Star
                                                            size={20}
                                                            fill={favorites.includes(template.id) ? '#ffc107' : 'none'}
                                                            color={favorites.includes(template.id) ? '#ffc107' : '#6c757d'}
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            {hasPermission('quotations', 'create') && (
                                                <div className="px-3 pb-3">
                                                    <button
                                                        className={`btn w-100 fw-bold shadow-sm ${activeTemplateId === template.id ? 'btn-success' : 'btn-dark'}`}
                                                        onClick={() => handleSelectTemplate(template)}
                                                        style={{ borderRadius: '8px' }}
                                                    >
                                                        {activeTemplateId === template.id ? 'Active Template' : 'Select Template'}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Preview Modal - Same as before */}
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
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                    aria-label="Close"
                                ></button>
                            </div>
                            <div className="modal-body p-0" style={{ maxHeight: '80vh', overflowY: 'auto', background: '#f8f9fa' }}>
                                <div className="p-5 d-flex justify-content-center">
                                    <div className="bg-white shadow-lg mx-auto" style={{ width: '850px', minHeight: '1100px' }}>
                                        {selectedTemplate && (
                                            selectedTemplate.isUserUploaded ? (
                                                <div className="p-5">
                                                    <h2 className="border-bottom pb-3 mb-4">{selectedTemplate.name}</h2>
                                                    <div className="alert alert-warning">
                                                        <h6 className="fw-bold">Development Note:</h6>
                                                        <p className="mb-0 small">This is a custom uploaded design. To fully render this as a dynamic component, the code would be evaluated here.</p>
                                                    </div>
                                                    <div className="mt-4 p-4 border rounded bg-light font-monospace small" style={{ whiteSpace: 'pre-wrap', maxHeight: '400px', overflowY: 'auto' }}>
                                                        {selectedTemplate.componentCode}
                                                    </div>
                                                </div>
                                            ) : (
                                                TemplateRegistry.render(selectedTemplate.id, { invoice: dummyQuotation, totals: dummyTotals })
                                            )
                                        )}
                                    </div>
                                </div>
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

            {/* Upload Modal - Same structure */}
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
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header bg-dark text-white p-4">
                                <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                                    <Upload size={20} />
                                    Upload Quotation Design
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={() => setShowUploadModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="row">
                                    <div className="col-md-12 mb-4">
                                        <label className="form-label fw-bold small text-muted text-uppercase">Template Name</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg border-2"
                                            style={{ borderRadius: '10px' }}
                                            value={newTemplateName}
                                            onChange={(e) => setNewTemplateName(e.target.value)}
                                            placeholder="e.g. My Custom Quotation Design"
                                        />
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label className="form-label fw-bold small text-muted text-uppercase">Preview Image (Optional)</label>
                                        <div className="border border-2 border-dashed p-3 text-center" style={{ borderRadius: '10px', borderStyle: 'dashed' }}>
                                            <input
                                                type="file"
                                                className="form-control d-none"
                                                id="templateImage"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                            />
                                            <label htmlFor="templateImage" className="btn btn-outline-secondary btn-sm" style={{ cursor: 'pointer' }}>
                                                Choose Photo
                                            </label>
                                            {newTemplateImage && (
                                                <img
                                                    src={newTemplateImage}
                                                    alt="Preview"
                                                    className="d-block w-100 mt-2 rounded shadow-sm"
                                                    style={{ maxHeight: '150px', objectFit: 'cover' }}
                                                />
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label className="form-label fw-bold small text-muted text-uppercase">JSX Component File (.jsx/.js)</label>
                                        <div className="border border-2 border-dashed p-3 text-center h-100 d-flex flex-column justify-content-center" style={{ borderRadius: '10px', borderStyle: 'dashed' }}>
                                            <input
                                                type="file"
                                                className="form-control d-none"
                                                id="templateFile"
                                                accept=".js,.jsx"
                                                onChange={handleComponentUpload}
                                            />
                                            <label htmlFor="templateFile" className="btn btn-outline-primary btn-sm mb-2" style={{ cursor: 'pointer' }}>
                                                Select React File
                                            </label>
                                            {newTemplateComponent && (
                                                <div className="text-success small fw-bold mt-1">
                                                    <Check size={14} /> File Loaded
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="alert alert-info border-0 rounded-4 p-3 mb-0" style={{ backgroundColor: '#f0f9ff' }}>
                                    <small className="d-block">
                                        <strong>Note:</strong> Uploaded components should accept <code>invoice</code> and <code>totals</code> as props to work correctly with quotation data.
                                    </small>
                                </div>
                            </div>
                            <div className="modal-footer p-4 border-0">
                                <button
                                    type="button"
                                    className="btn btn-light px-4"
                                    onClick={() => setShowUploadModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-dark px-4"
                                    onClick={handleUploadTemplate}
                                    disabled={!newTemplateName || !newTemplateComponent}
                                >
                                    Confirm Upload
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Selection Confirmation Modal */}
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
                                    Are you sure you want to use <strong>"{selectedForUse?.name}"</strong> template for quotations?
                                </p>
                                <div className="alert alert-info">
                                    <small>
                                        This template will be loaded when creating new quotations. You can change it anytime.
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
        .card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 12px;
          overflow: hidden;
        }

        .card:hover .template-overlay {
          opacity: 1 !important;
        }

        .active-template-card {
          border: 2px solid #198754 !important;
          box-shadow: 0 8px 24px rgba(25, 135, 84, 0.15) !important;
        }

        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1) !important;
        }

        .btn-dark {
          transition: all 0.2s;
        }

        .btn-dark:hover {
          background-color: #333;
          transform: scale(1.02);
        }

        .badge {
          font-size: 0.7em;
          padding: 0.4em 0.8em;
          border-radius: 6px;
        }
      `}</style>
        </>
    );
};

export default QuotationTemplates;
