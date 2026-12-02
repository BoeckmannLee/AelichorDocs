import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const product = (page: string) => `stylized-liquid-toolkit/${page}`;

const sidebars: SidebarsConfig = {
  productsSidebar: [
    'products',
    {
      type: 'category', label: 'Stylized Liquid Toolkit', collapsed: false,
      link: {type: 'doc', id: product('overview')},
      items: [
        product('quick-start'), product('demo-examples'),
        {type: 'category', label: 'Build and customize', collapsed: false, items: [
          product('ui-integration'), product('world-space-containers'),
          product('container-profiles'), product('appearance-recipes'),
          product('translucent-flasks'), product('niagara-bubbles'),
          product('physics-responsive-slosh'),
        ]},
        {type: 'category', label: 'Gameplay integration', items: [
          product('value-sources'), product('gas-integration'), product('multiplayer'),
        ]},
        {type: 'category', label: 'Materials and variables',
          link: {type: 'doc', id: product('material-parameters')}, items: [
            product('materials/asset-catalog'), product('materials/ui'),
            product('materials/ui-legacy'), product('materials/body'),
            product('materials/surface'), product('materials/glass'),
            product('materials/translucent-body'), product('materials/translucent-surface'),
            product('materials/niagara'),
          ],
        },
        product('profile-catalog'), product('api-reference'),
        {type: 'category', label: 'Help and downloads', items: [
          product('troubleshooting'), product('known-limitations'),
          product('downloads'), product('third-party-notices'),
        ]},
      ],
    },
  ],
};

export default sidebars;
