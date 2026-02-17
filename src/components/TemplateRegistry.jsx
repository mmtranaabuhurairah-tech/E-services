import InvoiceDetailTemplateone from '../pages/Templates/InvoiceDetailTemplateone';
import ModernDarkTemplate from '../pages/Templates/ModernDarkTemplate';
import CorporateCleanTemplate from '../pages/Templates/CorporateCleanTemplate';
import ElegantLightTemplate from '../pages/Templates/ElegantLightTemplate';
import ModernBoldTemplate from '../pages/Templates/ModernBoldTemplate';
import ClassicRetroTemplate from '../pages/Templates/ClassicRetroTemplate';
import GridTechTemplate from '../pages/Templates/GridTechTemplate';
import VibrantEmeraldTemplate from '../pages/Templates/VibrantEmeraldTemplate';
import SalesOrderTemplate from '../pages/Templates/SalesOrderTemplate';
import MinimalSalesOrderTemplate from '../pages/Templates/MinimalSalesOrderTemplate';
import QuotationTemplate from '../pages/Templates/QuotationTemplate';
import PremiumQuotationTemplate from '../pages/Templates/PremiumQuotationTemplate';
import StandardChallanTemplate from '../pages/Templates/StandardChallanTemplate';
import ModernChallanTemplate from '../pages/Templates/ModernChallanTemplate';

/**
 * TemplateRegistry maps template IDs to their respective React components.
 * This allows dynamic rendering of different invoice, sales order, and quotation designs.
 */
const TemplateRegistry = {
    // Invoice templates (1-9)
    1: InvoiceDetailTemplateone,
    3: ModernDarkTemplate,
    4: CorporateCleanTemplate,
    5: ElegantLightTemplate,
    6: ModernBoldTemplate,
    7: ClassicRetroTemplate,
    8: GridTechTemplate,
    9: VibrantEmeraldTemplate,

    // Sales Order templates (10-19)
    10: SalesOrderTemplate,
    11: MinimalSalesOrderTemplate,

    // Quotation templates (20-29)
    20: QuotationTemplate,
    21: PremiumQuotationTemplate,

    // Delivery Challan templates (30-39)
    30: StandardChallanTemplate,
    31: ModernChallanTemplate,

    // Metadata for dropdowns
    getTemplates: (documentType = 'invoice') => {
        const invoiceTemplates = [
            { id: 1, name: 'Premium Professional', image: 'https://placehold.jp/333333/FFFFFF/300x400.png?text=Premium+Pro' },
            { id: 3, name: 'Modern Dark Premium', image: 'https://placehold.jp/000000/FFFFFF/300x400.png?text=Modern+Dark+Premium' },
            { id: 4, name: 'Corporate Clean', image: 'https://placehold.jp/007bff/FFFFFF/300x400.png?text=Corporate+Clean' },
            { id: 5, name: 'Elegant Light', image: 'https://placehold.jp/f8f9fa/333333/300x400.png?text=Elegant+Light' },
            { id: 6, name: 'Modern Bold Sidebar', image: 'https://placehold.jp/2563eb/FFFFFF/300x400.png?text=Modern+Bold' },
            { id: 7, name: 'Classic Retro', image: 'https://placehold.jp/333333/FFFFFF/300x400.png?text=Classic+Retro' },
            { id: 8, name: 'Grid Technical', image: 'https://placehold.jp/111111/FFFFFF/300x400.png?text=Grid+Tech' },
            { id: 9, name: 'Vibrant Emerald', image: 'https://placehold.jp/10b981/FFFFFF/300x400.png?text=Vibrant+Emerald' },
        ];

        const salesOrderTemplates = [
            { id: 10, name: 'Professional Sales Order', image: 'https://placehold.jp/667eea/FFFFFF/300x400.png?text=Sales+Order' },
            { id: 11, name: 'Minimal Clean Order', image: 'https://placehold.jp/2563eb/FFFFFF/300x400.png?text=Minimal+Order' },
        ];

        const quotationTemplates = [
            { id: 20, name: 'Modern Quotation', image: 'https://placehold.jp/0ea5e9/FFFFFF/300x400.png?text=Quotation' },
            { id: 21, name: 'Premium Elegant Quote', image: 'https://placehold.jp/1e293b/fbbf24/300x400.png?text=Premium+Quote' },
        ];

        const deliveryChallanTemplates = [
            { id: 30, name: 'Standard Professional Challan', image: 'https://placehold.jp/1e293b/FFFFFF/300x400.png?text=Standard+DC' },
            { id: 31, name: 'Modern Logistic Design', image: 'https://placehold.jp/2563eb/FFFFFF/300x400.png?text=Modern+DC' },
        ];

        if (documentType === 'sales_order') return salesOrderTemplates;
        if (documentType === 'quotation') return quotationTemplates;
        if (documentType === 'delivery_challan') return deliveryChallanTemplates;
        return invoiceTemplates;
    },

    // For custom templates, we might need a dynamic renderer or a fallback
    render: (templateId, props) => {
        const Component = TemplateRegistry[templateId];
        if (Component) {
            return <Component {...props} />;
        }

        // Fallback if no specific component found
        return <ModernDarkTemplate {...props} />;
    }
};

export default TemplateRegistry;
