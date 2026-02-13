// components/PreferencesDemo.jsx
// This is a demo component showing how to use preferences in your pages

import React from 'react';
import { usePreferences } from '../contexts/PreferencesContext';

function PreferencesDemo() {
  const { preferences, formatDate, formatTime, formatCurrency } = usePreferences();

  const now = new Date();
  const sampleAmount = 99.99;

  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-4">Current Preferences</h3>

      <div className="space-y-2 text-gray-300">
        <p><strong>Theme:</strong> {preferences.theme}</p>
        <p><strong>Color Scheme:</strong> {preferences.colorScheme}</p>
        <p><strong>View Density:</strong> {preferences.viewDensity}</p>
        <p><strong>Font Size:</strong> {preferences.fontSize}</p>
        <p><strong>Date Format:</strong> {formatDate(now)}</p>
        <p><strong>Time Format:</strong> {formatTime(now)}</p>
        <p><strong>Currency Format:</strong> {formatCurrency(sampleAmount)}</p>
        <p><strong>Language:</strong> {preferences.language}</p>
        <p><strong>High Contrast:</strong> {preferences.highContrast ? 'Yes' : 'No'}</p>
        <p><strong>Motion Reduction:</strong> {preferences.motionReduction ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
}

export default PreferencesDemo;

// Example usage in any component:
/*
import { usePreferences } from '../contexts/PreferencesContext';

function YourComponent() {
  const { preferences, formatDate, formatCurrency } = usePreferences();

  return (
    <div>
      <p>Date: {formatDate(new Date())}</p>
      <p>Price: {formatCurrency(99.99)}</p>
      <p>Current theme: {preferences.theme}</p>
    </div>
  );
}
*/
