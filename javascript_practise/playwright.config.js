import{definConfig, devices} from '@playwright/test';
const config=({
  testDir: './tests/',
  timeout: 100 * 1000,   //global timeout - wait for 4sec 
  expect:{
    timeout: 100 * 1000,
  },
  reporter: 'html',
  user:{
    browserName: 'chromium',
  },

});
module.exports=config   //making config variable golbally available 

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/',
  timeout: 100 * 1000,

  expect: {
    timeout: 100 * 1000,
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    channel: 'msedge',
    headless: false,
  },
});