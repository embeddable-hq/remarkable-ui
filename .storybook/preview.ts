import type { Preview } from '@storybook/react-webpack5';
import '../src/styles/global.css';

export const globalTypes = {
  locale: {
    name: 'Locale',
    description: 'Internationalization locale',
    toolbar: {
      icon: 'globe',
      items: [
        { value: 'en', title: 'English' },
        { value: 'de', title: 'German' },
      ],
    },
  },
};

const preview: Preview = {
  initialGlobals: { locale: 'en' },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
