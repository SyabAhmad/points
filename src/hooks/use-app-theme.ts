import { useColorScheme } from 'react-native';

import { AppColors } from '@/constants/app-colors';

export function useAppTheme() {
  const scheme = useColorScheme();
  const theme = scheme === 'unspecified' ? 'light' : scheme;

  return AppColors[theme];
}
