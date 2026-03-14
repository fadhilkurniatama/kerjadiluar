export interface PembiayaanScheme {
    id: string;
    name: string;
    description: string;
    requirements: string[];
    minAmount: string;
    maxAmount: string;
    badgeType: 'tanpa-bunga' | 'bunga-rendah' | 'full-sponsor';
    badgeLabel: string;
    icon: string;
}
