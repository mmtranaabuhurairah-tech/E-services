import React from 'react';
import ModernDarkTemplate from '../pages/Templates/ModernDarkTemplate';
import CorporateCleanTemplate from '../pages/Templates/CorporateCleanTemplate';
import ElegantLightTemplate from '../pages/Templates/ElegantLightTemplate';
import ModernBoldTemplate from '../pages/Templates/ModernBoldTemplate';
import ClassicRetroTemplate from '../pages/Templates/ClassicRetroTemplate';
import GridTechTemplate from '../pages/Templates/GridTechTemplate';
import VibrantEmeraldTemplate from '../pages/Templates/VibrantEmeraldTemplate';

/**
 * TemplateRegistry maps template IDs to their respective React components.
 * This allows dynamic rendering of different invoice designs based on the selected template.
 */
const TemplateRegistry = {
    // Hardcoded mappings for built-in templates
    3: ModernDarkTemplate,
    4: CorporateCleanTemplate,
    5: ElegantLightTemplate,
    6: ModernBoldTemplate,
    7: ClassicRetroTemplate,
    8: GridTechTemplate,
    9: VibrantEmeraldTemplate,

    // Metadata for dropdowns
    getTemplates: () => [
        { id: 3, name: 'Modern Dark Premium', image: 'https://placehold.jp/000000/FFFFFF/300x400.png?text=Modern+Dark+Premium' },
        { id: 4, name: 'Corporate Clean', image: 'https://placehold.jp/007bff/FFFFFF/300x400.png?text=Corporate+Clean' },
        { id: 5, name: 'Elegant Light', image: 'https://placehold.jp/f8f9fa/333333/300x400.png?text=Elegant+Light' },
        { id: 6, name: 'Modern Bold Sidebar', image: 'https://placehold.jp/2563eb/FFFFFF/300x400.png?text=Modern+Bold' },
        { id: 7, name: 'Classic Retro', image: 'https://placehold.jp/333333/FFFFFF/300x400.png?text=Classic+Retro' },
        { id: 8, name: 'Grid Technical', image: 'https://placehold.jp/111111/FFFFFF/300x400.png?text=Grid+Tech' },
        { id: 9, name: 'Vibrant Emerald', image: 'https://placehold.jp/10b981/FFFFFF/300x400.png?text=Vibrant+Emerald' },
    ],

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
