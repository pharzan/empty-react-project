import React from 'react';
import ReactDOM from 'react-dom';
import { Simulate } from 'react-dom/test-utils';

jest.mock('./MapView', () => {
  const React = require('react');
  return function MockMapView() {
    return React.createElement('div', { 'data-testid': 'map-view' });
  };
});

import App from './App';

describe('discovery preview', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    ReactDOM.render(<App />, container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
  });

  it('shows the sample buildings and prototype disclosure', () => {
    expect(container.querySelectorAll('.building-card')).toHaveLength(8);
    expect(container.textContent).toContain('not verified NHLE records');
  });

  it('switches between grid and map views', () => {
    Simulate.click(container.querySelector('[data-testid="view-map"]'));

    expect(container.querySelector('[data-testid="map-view"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="view-map"]').getAttribute('aria-pressed')).toBe('true');

    Simulate.click(container.querySelector('[data-testid="view-grid"]'));

    expect(container.querySelector('[data-testid="map-view"]')).toBeNull();
    expect(container.querySelector('[data-testid="view-grid"]').getAttribute('aria-pressed')).toBe('true');
  });

  it('updates the selected building and clearly marks account services as unavailable', () => {
    Simulate.click(container.querySelectorAll('.building-card')[1]);

    expect(container.querySelector('.details-panel h2').textContent).toBe('Manchester Cathedral');

    Simulate.click(container.querySelector('[aria-label="Open account settings preview"]'));

    expect(container.querySelector('[role="dialog"]').textContent).toContain('does not collect or store account details');
  });
});
