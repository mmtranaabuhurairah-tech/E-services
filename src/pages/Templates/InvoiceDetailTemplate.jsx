import React, { useState } from 'react';
import { Eye, Star, X } from 'lucide-react';

// import InvoiceDetailTemplate from './InvoiceDetailTemplate';
const InvoiceDetailTemplate = ({ template }) => (
  <div className="p-4">
    <h4 className="mb-3">{template?.name}</h4>
    <div className="bg-light p-4 rounded">
      <p className="text-muted">Yahan aapka InvoiceDetailTemplate component render hoga</p>
      <img
        src={template?.image}
        alt={template?.name}
        className="img-fluid mt-3"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/600x800?text=' + encodeURIComponent(template?.name);
        }}
      />
    </div>
  </div>
);

const InvoiceTemplates = () => {
  const [activeTab, setActiveTab] = useState('invoice');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Invoice Templates Data
  const invoiceTemplates = [
    { id: 1, name: 'General Invoice 1', image: 'assets/img/invoice/general-invoice-31.svg', link: 'general-invoice-1.html' },
    { id: 2, name: 'General Invoice 2', image: 'assets/img/invoice/general-invoice-32.svg', link: 'general-invoice-2.html' },
    { id: 3, name: 'General Invoice 3', image: 'assets/img/invoice/general-invoice-33.svg', link: 'general-invoice-3.html' },
    { id: 4, name: 'General Invoice 4', image: 'assets/img/invoice/general-invoice-34.svg', link: 'general-invoice-4.html' },
    { id: 5, name: 'General Invoice 5', image: 'assets/img/invoice/general-invoice-35.svg', link: 'general-invoice-5.html' },
    { id: 6, name: 'General Invoice 6', image: 'assets/img/invoice/general-invoice-36.svg', link: 'general-invoice-6.html' },
    { id: 7, name: 'General Invoice 7', image: 'assets/img/invoice/general-invoice-37.svg', link: 'general-invoice-7.html' },
    { id: 8, name: 'General Invoice 8', image: 'assets/img/invoice/general-invoice-38.svg', link: 'general-invoice-8.html' },
    { id: 9, name: 'General Invoice 9', image: 'assets/img/invoice/general-invoice-39.svg', link: 'general-invoice-9.html' },
    { id: 10, name: 'General Invoice 10', image: 'assets/img/invoice/general-invoice-40.svg', link: 'general-invoice-10.html' }
  ];

  // Purchase Templates Data
  const purchaseTemplates = [
    { id: 11, name: 'Bus Booking', image: 'assets/img/invoice/general-invoice-41.svg', link: 'bus-booking-invoice.html' },
    { id: 12, name: 'Car Booking', image: 'assets/img/invoice/general-invoice-42.svg', link: 'car-booking-invoice.html' },
    { id: 13, name: 'Coffee Shop', image: 'assets/img/invoice/general-invoice-43.svg', link: 'coffee-shop-invoice.html' },
    { id: 14, name: 'Domain & Hosting', image: 'assets/img/invoice/general-invoice-44.svg', link: 'domain-hosting-invoice.html' },
    { id: 15, name: 'Ecommerce', image: 'assets/img/invoice/general-invoice-45.svg', link: 'ecommerce-invoice.html' },
    { id: 16, name: 'Fitness', image: 'assets/img/invoice/general-invoice-46.svg', link: 'fitness-center-invoice.html' },
    { id: 17, name: 'Dream Flights', image: 'assets/img/invoice/general-invoice-47.svg', link: 'flight-booking-invoice.html' },
    { id: 18, name: 'Hotel Booking', image: 'assets/img/invoice/general-invoice-48.svg', link: 'hotel-booking-invoice.html' },
    { id: 19, name: 'Internet Billing', image: 'assets/img/invoice/general-invoice-49.svg', link: 'internet-billing-invoice.html' },
    { id: 20, name: 'Medical', image: 'assets/img/invoice/general-invoice-50.svg', link: 'invoice-medical.html' },
    { id: 21, name: 'Money Exchange', image: 'assets/img/invoice/general-invoice-51.svg', link: 'money-exchange-invoice.html' },
    { id: 22, name: 'Movie Ticket', image: 'assets/img/invoice/general-invoice-52.svg', link: 'movie-ticket-booking-invoice.html' },
    { id: 23, name: 'Restaurant', image: 'assets/img/invoice/general-invoice-53.svg', link: 'restaurants-invoice.html' },
    { id: 24, name: 'Student Billing', image: 'assets/img/invoice/general-invoice-54.svg', link: 'student-billing-invoice.html' },
    { id: 25, name: 'Train Ticket', image: 'assets/img/invoice/general-invoice-55.svg', link: 'train-ticket-invoice.html' }
  ];

  // Receipt Templates Data
  const receiptTemplates = [
    { id: 26, name: 'Receipt Invoice 1', image: 'assets/img/invoice/general-invoice-56.svg', link: 'receipt-invoice-1.html' },
    { id: 27, name: 'Receipt Invoice 2', image: 'assets/img/invoice/general-invoice-57.svg', link: 'receipt-invoice-2.html' },
    { id: 28, name: 'Receipt Invoice 3', image: 'assets/img/invoice/general-invoice-58.svg', link: 'receipt-invoice-3.html' },
    { id: 29, name: 'Receipt Invoice 4', image: 'assets/img/invoice/general-invoice-59.svg', link: 'receipt-invoice-4.html' }
  ];

  // Get current templates based on active tab
  const getCurrentTemplates = () => {
    switch (activeTab) {
      case 'invoice':
        return invoiceTemplates;
      case 'purchases':
        return purchaseTemplates;
      case 'receipt':
        return receiptTemplates;
      default:
        return invoiceTemplates;
    }
  };

  // Toggle favorite
  const toggleFavorite = (templateId) => {
    if (favorites.includes(templateId)) {
      setFavorites(favorites.filter(id => id !== templateId));
    } else {
      setFavorites([...favorites, templateId]);
    }
  };

  // Handle template view
  const handleViewTemplate = (template) => {
    setSelectedTemplate(template);
    setShowModal(true);
  };

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div className="min-vh-100 bg-light">
        <div className="container-fluid p-4">
          {/* Header */}
          <div className="mb-4">
            <div className="pb-3 border-bottom mb-3">
              <h3 className="mb-0 fw-bold">Invoice Templates</h3>
              <p className="text-muted mb-0 small">Choose from our collection of professional invoice templates</p>
            </div>

            {/* Tabs */}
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
            </ul>

            {/* Templates Grid */}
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
                        
                        {/* View Icon Overlay */}
                        <button
                          className="btn btn-primary btn-sm position-absolute"
                          style={{
                            top: '10px',
                            right: '10px',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            padding: '0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          onClick={() => handleViewTemplate(template)}
                        >
                          <Eye size={18} />
                        </button>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-2 px-2 pb-1">
                        <a
                          href={template.link}
                          className="text-decoration-none fw-semibold small text-dark"
                          style={{ flex: 1 }}
                        >
                          {template.name}
                        </a>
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

      {/* Modal for Template Preview */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999 }}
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
              <div className="modal-body p-0">
                {/* Yahan aapka InvoiceDetailTemplate component render hoga */}
                <InvoiceDetailTemplate template={selectedTemplate} />
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <a
                  href={selectedTemplate?.link}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Use This Template
                </a>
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
      `}</style>
    </>
  );
};

export default InvoiceTemplates;