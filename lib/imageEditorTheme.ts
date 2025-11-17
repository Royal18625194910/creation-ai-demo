/**
 * Creaition Design System Configuration for TUI ImageEditor
 * Theme configuration that integrates Creaition's design system with TUI ImageEditor
 */

export const creaitionImageEditorTheme = {
  'common.bi.image': '',
  'common.bisize.width': '251px',
  'common.bisize.height': '21px',
  'common.backgroundColor': '#f0f0f0',
  'common.backgroundImage': 'none',
  'common.border': '1px solid #bebebe',
  'common.borderRadius': '1rem',
  'header.backgroundColor': '#efefee',
  'header.backgroundImage': 'none',
  'header.border': '1px solid #bebebe',
  'menu.disabledColor': '#bebebe',
  'menu.hoverColor': '#efefee',
  'submenu.backgroundColor': '#efefee',
  'submenu.border': '1px solid #bebebe',
  'submenu.hoverColor': '#ffffff',
  'contextmenu.disabledColor': '#bebebe',
  'contextmenu.hoverColor': '#efefee',
  'contextmenu.divider': '#bebebe',
  'modal.backgroundColor': '#ffffff',
  'modal.border': '1px solid #bebebe',
  'modal.borderRadius': '1rem',
  'button.backgroundColor': '#ffffff',
  'button.border': '1px solid #bebebe',
  'button.borderRadius': '50px',
  'button.color': '#000000',
  'button.fontWeight': 'normal',
  'button.fontSize': '12px',
  'button.fontFamily': 'var(--font-eina), system-ui, sans-serif',
  'button.fontVariationSettings': '"wght" 60, "slnt" 0',
  'button.padding': '8px 16px',
  'button.hoverBackgroundColor': '#efefee',
  'button.hoverColor': '#000000',
  'button.hoverFontVariationSettings': '"wght" 80, "slnt" 0',
  'button.hoverBorder': '1px solid #bebebe',
  'input.backgroundColor': '#ffffff',
  'input.border': '1px solid #bebebe',
  'input.borderRadius': '0px',
  'input.color': '#000000',
  'input.fontSize': '12px',
  'input.fontFamily': 'var(--font-eina), system-ui, sans-serif',
  'input.fontVariationSettings': '"wght" 60, "slnt" 0',
  'input.placeholderColor': '#bebebe',
  'input.focusBorder': '#000000',
  'input.focusFontVariationSettings': '"wght" 80, "slnt" 0',
  'colorpicker.border': '1px solid #bebebe',
  'colorpicker.borderRadius': '1rem',
  'colorpicker.backgroundColor': '#ffffff',
  'range.border': '1px solid #bebebe',
  'range.backgroundColor': '#efefee',
  'range.pointer.color': '#000000',
  'range.bar.backgroundColor': '#bebebe',
  'range.subbar.backgroundColor': '#efefee',
  'draw.modeCursor': 'crosshair',
  'canvas.backgroundColor': '#f0f0f0',
  'selection.backgroundColor': 'rgba(0, 0, 0, 0.1)',
  'selection.border': '1px solid #000000',
  'text.backgroundColor': '#ffffff',
  'text.border': '1px solid #bebebe',
  'text.color': '#000000',
  'text.fontSize': '12px',
  'text.fontFamily': 'var(--font-eina), system-ui, sans-serif',
  'text.fontWeight': 'normal',
  'text.fontStyle': 'normal',
  'shape.backgroundColor': '#ffffff',
  'shape.border': '1px solid #bebebe',
  'shape.color': '#000000',
  'filter.modeCursor': 'crosshair',
  'crop.modeCursor': 'crosshair',
  'crop.corner': {
    'width': '8px',
    'height': '8px',
    'backgroundColor': '#000000',
    'border': '1px solid #ffffff'
  },
  'crop.pointer': {
    'width': '16px',
    'height': '16px',
    'backgroundColor': '#000000',
    'border': '1px solid #ffffff'
  },
  'crop.grid': {
    'backgroundColor': 'rgba(0, 0, 0, 0.2)',
    'border': '1px solid #ffffff'
  }
};

/**
 * Additional theme configurations for different editor modes
 */
export const creaitionDarkTheme = {
  ...creaitionImageEditorTheme,
  'common.backgroundColor': '#1a1a1a',
  'common.border': '1px solid #404040',
  'header.backgroundColor': '#2a2a2a',
  'header.border': '1px solid #404040',
  'button.backgroundColor': '#2a2a2a',
  'button.color': '#ffffff',
  'button.hoverBackgroundColor': '#404040',
  'input.backgroundColor': '#2a2a2a',
  'input.color': '#ffffff',
  'input.placeholderColor': '#808080',
  'canvas.backgroundColor': '#1a1a1a'
};

export const creaitionLightTheme = {
  ...creaitionImageEditorTheme,
  'common.backgroundColor': '#ffffff',
  'common.border': '1px solid #e0e0e0',
  'header.backgroundColor': '#f5f5f5',
  'header.border': '1px solid #e0e0e0',
  'button.backgroundColor': '#ffffff',
  'button.color': '#000000',
  'button.hoverBackgroundColor': '#f5f5f5',
  'input.backgroundColor': '#ffffff',
  'input.color': '#000000',
  'input.placeholderColor': '#999999',
  'canvas.backgroundColor': '#ffffff'
};