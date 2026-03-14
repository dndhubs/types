// ============================================================================
// @dndhub/types/src/color.d.ts - Extended types and interfaces
// ============================================================================

// Re-export taxonomy types from @dndhub/domspec
import type {
  ColorEnvironmentTaxonomy,
  ColorNameTaxonomy,
  ColorErrorCodeTaxonomy,
  ColorSupportLevelTaxonomy,
  ColorHarmonyTaxonomy, 
  PaletteModeTaxonomy, 
  ThemeModeTaxonomy,
  PaletteExportFormatTaxonomy,
  ColorTemperatureTaxonomy,
  PaletteAlgorithmTaxonomy,
  GradientTypeTaxonomy,
  ColorBlindnessTaxonomy
} from '@dndhub/taxonomy';
import type {Result} from './index.js'


// RGB color representation
export interface RGBColor {
  readonly r: number; // 0-255
  readonly g: number; // 0-255
  readonly b: number; // 0-255
  readonly a?: number; // 0-1 (alpha)
}

// HSL color representation
export interface HSLColor {
  readonly h: number; // 0-360 (hue in degrees)
  readonly s: number; // 0-100 (saturation in percentage)
  readonly l: number; // 0-100 (lightness in percentage)
  readonly a?: number; // 0-1 (alpha)
}

// HSV/HSB color representation
export interface HSVColor {
  readonly h: number; // 0-360 (hue in degrees)
  readonly s: number; // 0-100 (saturation in percentage)
  readonly v: number; // 0-100 (value/brightness in percentage)
  readonly a?: number; // 0-1 (alpha)
}

// LAB color representation (perceptually uniform)
export interface LABColor {
  readonly l: number; // 0-100 (lightness)
  readonly a: number; // -128 to 127 (green to red)
  readonly b: number; // -128 to 127 (blue to yellow)
  readonly alpha?: number; // 0-1
}

// XYZ color representation (CIE 1931)
export interface XYZColor {
  readonly x: number; // 0-95.047
  readonly y: number; // 0-100
  readonly z: number; // 0-108.883
  readonly alpha?: number; // 0-1
}

// LCH color representation (cylindrical LAB)
export interface LCHColor {
  readonly l: number; // 0-100 (lightness)
  readonly c: number; // 0-132 (chroma)
  readonly h: number; // 0-360 (hue in degrees)
  readonly alpha?: number; // 0-1
}

// CMYK color representation
export interface CMYKColor {
  readonly c: number; // 0-100 (cyan)
  readonly m: number; // 0-100 (magenta)
  readonly y: number; // 0-100 (yellow)
  readonly k: number; // 0-100 (key/black)
  readonly a?: number; // 0-1 (alpha)
}

// Gradient types
export interface GradientStop {
  readonly color: RGBColor;
  readonly position: number; // 0-1
}

export interface Gradient {
  readonly type: GradientTypeTaxonomy;
  readonly stops: readonly GradientStop[];
  readonly angle?: number; // For linear gradients
  readonly center?: { x: number; y: number }; // For radial/conic
}
// Palette generation options
export interface PaletteOptions {
  readonly baseColor?: RGBColor;
  readonly count?: number;
  readonly harmony?: ColorHarmonyTaxonomy;
  readonly mode?: PaletteModeTaxonomy;
  readonly temperature?: ColorTemperatureTaxonomy;
  readonly avoid?: readonly RGBColor[];
  readonly includeShades?: boolean;
  readonly includeTints?: boolean;
  readonly includeTones?: boolean;
  readonly algorithm?: PaletteAlgorithmTaxonomy;
}

// Theme options
export interface ThemeOptions {
  readonly name?: string;
  readonly mode: ThemeModeTaxonomy;
  readonly primary: RGBColor;
  readonly secondary?: RGBColor;
  readonly accent?: RGBColor;
  readonly background?: RGBColor;
  readonly surface?: RGBColor;
  readonly error?: RGBColor;
  readonly warning?: RGBColor;
  readonly success?: RGBColor;
  readonly info?: RGBColor;
}

// Color analysis result
export interface ColorAnalysis {
  readonly color: RGBColor;
  readonly name: string;
  readonly hex: string;
  readonly rgb: string;
  readonly hsl: string;
  readonly lab: string;
  readonly temperature: ColorTemperatureTaxonomy;
  readonly brightness: number; // 0-100
  readonly saturation: number; // 0-100
  readonly luminance: number; // 0-1
  readonly contrast: {
    readonly white: number;
    readonly black: number;
  };
  readonly accessibility: {
    readonly aa: boolean;
    readonly aaa: boolean;
    readonly largeAA: boolean;
    readonly largeAAA: boolean;
  };
  readonly colorBlindness: {
    readonly [K in ColorBlindnessTaxonomy]: RGBColor;
  };
  readonly shades: RGBColor[];
  readonly tints: RGBColor[];
  readonly tones: RGBColor[];
  readonly harmony: {
    readonly complementary: RGBColor[];
    readonly analogous: RGBColor[];
    readonly triadic: RGBColor[];
  };
}

// Palette export options
export interface PaletteExportOptions {
  readonly format: PaletteExportFormatTaxonomy;
  readonly includeAnalysis?: boolean;
  readonly includeColorBlindness?: boolean;
  readonly includeShades?: boolean;
  readonly includeTints?: boolean;
  readonly includeTones?: boolean;
  readonly includeHarmony?: boolean;
}

// Color collection for organizing palettes
export interface ColorCollection {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly palettes: ColorPalette[];
  readonly gradients: Gradient[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly tags?: string[];
}

// Color project for organizing collections
export interface ColorProject {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly collections: ColorCollection[];
  readonly theme?: ThemeOptions;
  readonly brand?: BrandColors;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// Brand colors configuration
export interface BrandColors {
  readonly primary: RGBColor;
  readonly secondary?: RGBColor;
  readonly accent?: RGBColor;
  readonly logoColors?: RGBColor[];
  readonly guidelines?: string;
  readonly usage?: Record<string, string>;
}

// Extended color palette with all shades
export interface ColorPalette {
  readonly id?: string;
  readonly name: string;
  readonly colors: RGBColor[];
  readonly description?: string;
  readonly tags?: string[];
  readonly metadata?: Record<string, unknown>;
}

// ANSI escape codes
export interface ANSIStyle {
  readonly open: string;
  readonly close: string;
}

// Terminal capabilities
export interface TerminalCapabilities {
  readonly colorSupport: ColorSupportLevelTaxonomy;
  readonly unicodeSupport: boolean;
  readonly hyperlinksSupport: boolean;
  readonly cursorControl: boolean;
  readonly dimensions: {
    readonly width: number;
    readonly height: number;
  };
}

// Color error type
export interface ColorError {
  readonly code: ColorErrorCodeTaxonomy;
  readonly message: string;
  readonly details?: unknown;
}

export interface ColorFormatter {
  format(text: string, options: ColorStyleOptions): Result<string, ColorError>;
  strip(text: string): string;
  supports(level: ColorSupportLevelTaxonomy): boolean;
}
export type ColorSupportOptions = {
	sniffFlags?: boolean;
};
export interface ColorError {
  readonly code: ColorErrorCodeTaxonomy;
  readonly message: string;
  readonly color?: ColorNameTaxonomy;
  readonly level?: ColorSupportLevelTaxonomy;
}

export type ColorSupport = {
	level: ColorSupportLevelTaxonomy;
	hasBasic: boolean;
	has256: boolean;
	has16m: boolean;
};

// Color style options for formatting
export interface ColorStyleOptions {
  readonly foreground?: string;
  readonly background?: string;
  readonly bold?: boolean;
  readonly dim?: boolean;
  readonly italic?: boolean;
  readonly underline?: boolean;
  readonly overline?: boolean;
  readonly inverse?: boolean;
  readonly hidden?: boolean;
  readonly strikethrough?: boolean;
}

/**
 * Base palette shade structure with 50-900 + accent variants
 * Following Material Design conventions but extensible
 */
export interface ColorScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950?: string;
  // Accent shades for vibrant versions
  A100?: string;
  A200?: string;
  A400?: string;
  A700?: string;
}

export interface ColorProps {
  readonly name: ColorNameTaxonomy; // The name of the color (e.g., 'blue', 'black', 'red')
  readonly rgb: string;  // RGB color value (e.g., 'rgb(0, 0, 0)')
  readonly ansi: {
      readonly open: string;
      readonly close: string;
  };
  readonly hex: ColorScale;
  readonly meta: {
      id?: string;
      description?: string; // A description of the object
      required?: boolean; // Whether this color is required
      env?: ColorEnvironmentTaxonomy;
      translations?: string;
      deprecated?: boolean;
      usage?: string;
      example?: string; // An example of the color object
      default?: ColorProps["hex"][500]; // A default value if none is provided
      accessibility: {
      contrast: {
          light: string,
          dark: string
      }
      }
      [x: string]: any;
  };
}

export type ColorKey = keyof Record<string, ColorProps>

// ============================================================================
// src/domspec.ts - DOMSpec integration for runtime color configuration
// ============================================================================

export interface ColorDOMSpec {
  readonly colors: {
    readonly primary: RGBColor;
    readonly secondary?: RGBColor;
    readonly accent?: RGBColor;
    readonly error?: RGBColor;
    readonly warning?: RGBColor;
    readonly success?: RGBColor;
    readonly info?: RGBColor;
    readonly [key: string]: RGBColor | undefined;
  };
  readonly palettes?: {
    readonly [name: string]: RGBColor[];
  };
  readonly gradients?: {
    readonly [name: string]: Gradient;
  };
  readonly themes?: {
    readonly light?: Record<string, RGBColor>;
    readonly dark?: Record<string, RGBColor>;
    readonly [mode: string]: Record<string, RGBColor> | undefined;
  };
  readonly brand?: BrandColors;
  readonly projects?: ColorProject[];
  readonly collections?: ColorCollection[];
}