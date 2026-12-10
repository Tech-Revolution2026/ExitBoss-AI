import { useWindowDimensions, Platform } from 'react-native';

export interface ResponsiveLayout {
  width: number;
  height: number;
  isSmallPhone: boolean;  // < 375px (older Androids, iPhone SE 1st gen)
  isPhone: boolean;       // < 768px (standard phones)
  isTablet: boolean;      // 768px - 1024px (iPads, Android tablets)
  isDesktop: boolean;     // > 1024px (Laptops, Desktops, PC screens)
  isWeb: boolean;
  contentMaxWidth: number;
  horizontalPadding: number;
  numColumns: number;
  scaleFont: (size: number) => number;
}

export function useResponsive(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();

  const isSmallPhone = width < 375;
  const isPhone = width < 768;
  const isTablet = width >= 768 && width <= 1024;
  const isDesktop = width > 1024;
  const isWeb = Platform.OS === 'web';

  // Desktop max layout container constraint for optimal readability
  const contentMaxWidth = isDesktop ? 1200 : isTablet ? 760 : width;

  // Responsive padding
  const horizontalPadding = isDesktop ? 32 : isTablet ? 24 : isSmallPhone ? 12 : 16;

  // Multi-column support for tablet and PC desktop grids
  const numColumns = isDesktop ? 3 : isTablet ? 2 : 1;

  // Fluid font scaling that works comfortably on small screens, tablets & 4K PC monitors
  const scaleFont = (size: number): number => {
    if (isSmallPhone) return Math.max(10, size - 1.5);
    if (isDesktop) return size + 1;
    return size;
  };

  return {
    width,
    height,
    isSmallPhone,
    isPhone,
    isTablet,
    isDesktop,
    isWeb,
    contentMaxWidth,
    horizontalPadding,
    numColumns,
    scaleFont,
  };
}
