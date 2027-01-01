// Adds matchers such as toBeInTheDocument()
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';
import { installFakeApi, resetApi } from './test/fake-api';

// jsdom leaves these out and react-router needs them
Object.assign(global, { TextDecoder, TextEncoder });

// Has to happen before a test imports the API clients, which copy the axios defaults
installFakeApi();

beforeEach(() => {
  localStorage.clear();
  resetApi();
});
