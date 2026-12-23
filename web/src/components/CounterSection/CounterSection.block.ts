import type { CounterItem } from './CounterSection.props';

const ICON_OPTIONS: CounterItem['icon'][] = ['projects', 'team', 'reviews', 'awards'];

export const COUNTER_SECTION_BLOCK = {
  slug: 'counterSection',
  interfaceName: 'CounterSectionBlock',
  fields: [
    {
      name: 'items',
      type: 'array' as const,
      required: true,
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          name: 'icon',
          type: 'select' as const,
          options: ICON_OPTIONS,
          required: true,
        },
        {
          name: 'value',
          type: 'number' as const,
          min: 0,
          required: true,
        },
        {
          name: 'label',
          type: 'text' as const,
          localized: true,
          required: true,
        },
      ],
    },
  ],
};
