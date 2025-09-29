import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import { LoginPage, useI18n, I18nProvider, PrivateRoute } from './index';

// 创建模拟Redux store
const mockStore = configureStore([]);

// 测试LoginPage组件渲染
describe('LoginPage Component', () => {
  it('should render without crashing', () => {
    const store = mockStore({
      auth: {
        isAuthenticated: false,
        loading: false,
        error: null
      },
      i18n: {
        language: 'zh'
      }
    });
    
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );
  });
});

// 测试I18nProvider组件
describe('I18nProvider', () => {
  it('should render children without crashing', () => {
    const store = mockStore({
      i18n: {
        language: 'zh'
      }
    });
    
    render(
      <Provider store={store}>
        <I18nProvider>
          <div>Test content</div>
        </I18nProvider>
      </Provider>
    );
  });
});

// 测试useI18n钩子
describe('useI18n Hook', () => {
  it('should be a function', () => {
    expect(typeof useI18n).toBe('function');
  });
});

// 测试PrivateRoute组件
describe('PrivateRoute Component', () => {
  it('should be a function', () => {
    expect(typeof PrivateRoute).toBe('function');
  });
});

// 测试默认导出
describe('Default Export', () => {
  it('should export an object with all components', () => {
    const defaultExport = require('./index').default;
    expect(defaultExport).toBeDefined();
    expect(typeof defaultExport).toBe('object');
    expect(defaultExport.LoginPage).toBeDefined();
    expect(defaultExport.useI18n).toBeDefined();
    expect(defaultExport.I18nProvider).toBeDefined();
    expect(defaultExport.PrivateRoute).toBeDefined();
  });
});