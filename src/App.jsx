import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { SplashPage } from './pages/SplashPage';
import { RoleChoicePage } from './pages/RoleChoicePage';
import { HomePage } from './pages/HomePage';
import { ProductCategoriesPage } from './pages/ProductCategoriesPage';
import { ProductListPage } from './pages/ProductListPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServiceCategoriesPage } from './pages/ServiceCategoriesPage';
import { ServiceListPage } from './pages/ServiceListPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PostRequirementPage } from './pages/PostRequirementPage';
import { BuyerPage } from './pages/BuyerPage';
import { SellerPage } from './pages/SellerPage';
import { SearchPage } from './pages/SearchPage';
import { MessagesPage } from './pages/MessagesPage';
import { ChatThreadPage } from './pages/ChatThreadPage';
import {
  MyFeedPage,
  AllCategoriesPage,
  SellerVerificationPage,
  PaymentSafetyPage,
  ShipWoodPage,
  VerifiedExportersPage,
  SettingsPage,
  HelpSupportPage,
  FeedbackPage,
  LegalInfoPage,
} from './pages/HubFeaturePages';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/choose" element={<RoleChoicePage />} />
          <Route path="/home" element={<HomePage />} />

          {/* Products */}
          <Route path="/products" element={<ProductCategoriesPage />} />
          <Route path="/products/:categoryId" element={<ProductListPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />

          {/* Services */}
          <Route path="/services" element={<ServiceCategoriesPage />} />
          <Route path="/services/:categoryId" element={<ServiceListPage />} />
          <Route path="/service/:providerId" element={<ServiceDetailPage />} />

          {/* Post Requirement Wizard */}
          <Route path="/post-requirement" element={<PostRequirementPage />} />

          {/* Buyer & Seller Dashboards */}
          <Route path="/buyer" element={<BuyerPage />} />
          <Route path="/seller" element={<SellerPage />} />

          {/* Search & Messages */}
          <Route path="/search" element={<SearchPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/messages/:threadId" element={<ChatThreadPage />} />

          {/* Hamburger Drawer Feature Pages & Terms */}
          <Route path="/feed" element={<MyFeedPage />} />
          <Route path="/all-categories" element={<AllCategoriesPage />} />
          <Route path="/verification" element={<SellerVerificationPage />} />
          <Route path="/payment-safety" element={<PaymentSafetyPage />} />
          <Route path="/ship-with-woodmart" element={<ShipWoodPage />} />
          <Route path="/exporters" element={<VerifiedExportersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<HelpSupportPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/info/:docId" element={<LegalInfoPage />} />

          <Route path="*" element={<Navigate to="/choose" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
