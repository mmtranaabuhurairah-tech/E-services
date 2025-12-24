import React, { useState } from 'react';

export default function CustomerCRUD() {
  const [customers, setCustomers] = useState([
    { 
      id: 1, 
      name: 'Ahmed Ali', 
      email: 'ahmed@example.com', 
      phone: '0300-1234567',
      city: 'Bahawalpur',
      address: 'Model Town A',
      company: 'ABC Ltd',
      status: 'Active'
    },
    { 
      id: 2, 
      name: 'Fatima Khan', 
      email: 'fatima@example.com', 
      phone: '0321-7654321',
      city: 'Lahore',
      address: 'Gulberg III',
      company: 'XYZ Corp',
      status: 'Active'
    }
  ]);
  
  const [currentScreen, setCurrentScreen] = useState('list'); // list, add, edit, view
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    city: '',
    address: '',
    company: '',
    status: 'Active'
  });

  const handleAdd = () => {
    setFormData({ 
      name: '', 
      email: '', 
      phone: '',
      city: '',
      address: '',
      company: '',
      status: 'Active'
    });
    setCurrentScreen('add');
  };

  const handleEdit = (customer) => {
    setSelectedCustomer(customer);
    setFormData({ 
      name: customer.name, 
      email: customer.email, 
      phone: customer.phone,
      city: customer.city,
      address: customer.address,
      company: customer.company,
      status: customer.status
    });
    setCurrentScreen('edit');
  };

  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setCurrentScreen('view');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Naam, Email aur Phone zaruri hain!');
      return;
    }

    if (currentScreen === 'edit') {
      setCustomers(customers.map(c => 
        c.id === selectedCustomer.id ? { ...formData, id: selectedCustomer.id } : c
      ));
    } else {
      const newCustomer = {
        ...formData,
        id: Date.now()
      };
      setCustomers([...customers, newCustomer]);
    }

    setCurrentScreen('list');
    setSelectedCustomer(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Kya aap is customer ko delete karna chahte hain?')) {
      setCustomers(customers.filter(c => c.id !== id));
      if (currentScreen === 'view' && selectedCustomer?.id === id) {
        setCurrentScreen('list');
      }
    }
  };

  const handleCancel = () => {
    setCurrentScreen('list');
    setSelectedCustomer(null);
  };

  // LIST SCREEN
  const ListScreen = () => (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold text-primary mb-0">
            <i className="bi bi-people-fill me-2"></i>
            Customer List
          </h1>
          <button onClick={handleAdd} className="btn btn-primary px-4">
            <i className="bi bi-plus-circle me-2"></i>
            Add New Customer
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th className="py-3">ID</th>
                <th className="py-3">Name</th>
                <th className="py-3">Email</th>
                <th className="py-3">Phone</th>
                <th className="py-3">Company</th>
                <th className="py-3">City</th>
                <th className="py-3">Status</th>
                <th className="py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-muted">
                    <i className="bi bi-inbox display-1 d-block mb-3"></i>
                    <h5>No customers found</h5>
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="fw-semibold">{customer.id}</td>
                    <td>
                      <i className="bi bi-person-circle text-primary me-2"></i>
                      {customer.name}
                    </td>
                    <td><small className="text-muted">{customer.email}</small></td>
                    <td>{customer.phone}</td>
                    <td>{customer.company || '-'}</td>
                    <td>{customer.city || '-'}</td>
                    <td>
                      <span className={`badge ${
                        customer.status === 'Active' ? 'bg-success' : 
                        customer.status === 'Inactive' ? 'bg-danger' : 
                        'bg-warning'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2 justify-content-center">
                        <button
                          onClick={() => handleView(customer)}
                          className="btn btn-info btn-sm"
                          title="View"
                        >
                          <i className="bi bi-eye-fill"></i>
                        </button>
                        <button
                          onClick={() => handleEdit(customer)}
                          className="btn btn-warning btn-sm"
                          title="Edit"
                        >
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(customer.id)}
                          className="btn btn-danger btn-sm"
                          title="Delete"
                        >
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {customers.length > 0 && (
          <div className="alert alert-info d-flex align-items-center mt-3">
            <i className="bi bi-info-circle-fill fs-5 me-3"></i>
            <div>
              <strong>Total:</strong> {customers.length} | 
              <strong className="ms-3">Active:</strong> {customers.filter(c => c.status === 'Active').length}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ADD/EDIT FORM SCREEN
  const FormScreen = () => (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold text-primary mb-0">
            <i className="bi bi-pencil-square me-2"></i>
            {currentScreen === 'edit' ? 'Edit Customer' : 'Add New Customer'}
          </h1>
          <button onClick={handleCancel} className="btn btn-secondary">
            <i className="bi bi-arrow-left me-2"></i>Back to List
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <div className="bg-light p-3 rounded">
                <h6 className="text-primary mb-0">
                  <i className="bi bi-info-circle me-2"></i>Basic Information
                </h6>
              </div>
            </div>
            
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-person me-1"></i>Full Name *
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter customer name"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-envelope me-1"></i>Email Address *
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-phone me-1"></i>Phone Number *
              </label>
              <input
                type="tel"
                className="form-control form-control-lg"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0300-1234567"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-building me-1"></i>Company
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Company name"
              />
            </div>

            <div className="col-12 mt-4">
              <div className="bg-light p-3 rounded">
                <h6 className="text-primary mb-0">
                  <i className="bi bi-geo-alt me-2"></i>Address Information
                </h6>
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-map me-1"></i>City
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Enter city"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-house me-1"></i>Address
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Street address"
              />
            </div>

            <div className="col-12 mt-4">
              <div className="bg-light p-3 rounded">
                <h6 className="text-primary mb-0">
                  <i className="bi bi-toggle-on me-2"></i>Status
                </h6>
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">
                <i className="bi bi-check-circle me-1"></i>Customer Status
              </label>
              <select
                className="form-select form-select-lg"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4 pt-3 border-top">
            <button type="submit" className="btn btn-success btn-lg px-5">
              <i className="bi bi-check-circle me-2"></i>
              {currentScreen === 'edit' ? 'Update Customer' : 'Save Customer'}
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary btn-lg px-4">
              <i className="bi bi-x-circle me-2"></i>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // VIEW DETAIL SCREEN
  const ViewScreen = () => (
    <div className="card shadow-lg border-0 rounded-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold text-primary mb-0">
            <i className="bi bi-person-badge me-2"></i>
            Customer Details
          </h1>
          <div className="d-flex gap-2">
            <button onClick={() => handleEdit(selectedCustomer)} className="btn btn-warning">
              <i className="bi bi-pencil-fill me-2"></i>Edit
            </button>
            <button onClick={() => handleDelete(selectedCustomer.id)} className="btn btn-danger">
              <i className="bi bi-trash-fill me-2"></i>Delete
            </button>
            <button onClick={handleCancel} className="btn btn-secondary">
              <i className="bi bi-arrow-left me-2"></i>Back
            </button>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-12">
            <div className="card bg-primary bg-opacity-10 border-primary">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="bg-primary text-white rounded-circle p-4 me-4">
                    <i className="bi bi-person-fill display-4"></i>
                  </div>
                  <div>
                    <h2 className="h3 mb-1">{selectedCustomer?.name}</h2>
                    <span className={`badge ${
                      selectedCustomer?.status === 'Active' ? 'bg-success' : 
                      selectedCustomer?.status === 'Inactive' ? 'bg-danger' : 
                      'bg-warning'
                    } fs-6`}>
                      {selectedCustomer?.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-info-circle me-2"></i>Basic Information
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-envelope-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Email</small>
                        <strong>{selectedCustomer?.email}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-phone-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Phone</small>
                        <strong>{selectedCustomer?.phone}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-building text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Company</small>
                        <strong>{selectedCustomer?.company || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-hash text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Customer ID</small>
                        <strong>{selectedCustomer?.id}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card border">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="bi bi-geo-alt me-2"></i>Address Information
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-map-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">City</small>
                        <strong>{selectedCustomer?.city || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <i className="bi bi-house-fill text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Address</small>
                        <strong>{selectedCustomer?.address || 'N/A'}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />

      <div className="min-vh-100 bg-light py-4">
        <div className="container-fluid">
          {currentScreen === 'list' && <ListScreen />}
          {(currentScreen === 'add' || currentScreen === 'edit') && <FormScreen />}
          {currentScreen === 'view' && <ViewScreen />}
        </div>
      </div>
    </>
  );
}