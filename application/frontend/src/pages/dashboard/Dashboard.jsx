import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../../contexts/CategoriesContext';
import UserProducts from '../../components/dashboard/UserProducts';
import UserMessages from '../../components/dashboard/UserMessages';

const Dashboard = () => {
  const { categories, selectedCategory, updateCategory } = useCategories();

  return (
    <div className="container py-4">
      <h1 className="h3 mb-4">
        Welcome <span className="text-muted">&lt;username&gt;</span> to the dashboard
      </h1>

      <div className="row mb-4">
        <div className="col-12 col-md-8">
          {/* Bootstrap Tabs */}
          <ul className="nav nav-tabs" id="dashboardTabs" role="tablist">
            <li className="nav-item" role="presentation">
              <button 
                className="nav-link active" 
                id="products-tab" 
                data-bs-toggle="tab" 
                data-bs-target="#products" 
                type="button" 
                role="tab" 
                aria-controls="products" 
                aria-selected="true"
              >
                My products
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button 
                className="nav-link" 
                id="messages-tab" 
                data-bs-toggle="tab" 
                data-bs-target="#messages" 
                type="button" 
                role="tab" 
                aria-controls="messages" 
                aria-selected="false"
              >
                Messages
              </button>
            </li>
          </ul>
        </div>
        <div className="col-12 col-md-4 d-flex justify-content-end align-items-end">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => updateCategory(e.target.value)}
            className="form-select w-auto"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content" id="dashboardTabsContent">
        <div 
          className="tab-pane fade show active" 
          id="products" 
          role="tabpanel" 
          aria-labelledby="products-tab"
        >
          <UserProducts />
        </div>
        
        <div 
          className="tab-pane fade" 
          id="messages" 
          role="tabpanel" 
          aria-labelledby="messages-tab"
        >
          <UserMessages />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;