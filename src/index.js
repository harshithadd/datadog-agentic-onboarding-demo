import { datadogRum } from '@datadog/browser-rum';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

datadogRum.init({
    applicationId: 'c7e2f3aa-358b-4f05-b401-8e00021e3db1',
    clientToken: 'pub8d8db3885716a157d8d4752cea6570c7',
    site: 'datad0g.com',
    service: 'test-react-app',
    env: 'production',
    // version: '1.0.0',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 20,
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask-user-input',
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
