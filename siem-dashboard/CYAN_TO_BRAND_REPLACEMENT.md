# SOC-AI Frontend - Cyan to Brand Blue Replacement

## Overview
Minimal refactoring to replace cyan colors with AutoSecOops brand blue (#0077CC) while preserving all other existing colors.

## Changes Made

### 1. Theme Configuration (`src/theme/theme.js`)
- ✅ Added brand color palette with #0077CC as primary
- ✅ Kept all original colors (success, warning, danger, critical)

### 2. Targeted Cyan Replacements

#### Logs Page (`src/pages/Logs.jsx`)
- ✅ Source IP text: cyan → `brand.400` (#1a8cff)
- ✅ Filter focus states: cyan → `brand.500` (#0077cc)
- ✅ Filter icon: cyan → `brand.500` (#0077cc)

#### Dashboard Charts (`src/pages/Dashboard.jsx`)
- ✅ Pie chart colors: included brand blue in palette
- ✅ Line chart stroke: kept brand blue option

#### Alerts Severity (`src/pages/Alerts.jsx`)
- ✅ Medium severity badge: cyan → `brand.500` (#0077cc)

## Colors Preserved
- ✅ Red (danger/critical) - unchanged
- ✅ Orange (warning) - unchanged  
- ✅ Green (success) - unchanged
- ✅ All other UI elements - unchanged

## Result
Only cyan colors replaced with brand blue, maintaining all existing color schemes and visual hierarchy.