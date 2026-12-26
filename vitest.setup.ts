import { getTestRule, type TestRule } from './get-test-rule';

import plugins from './src'; 

globalThis.testRule = getTestRule({ plugins });

declare global {
  var testRule: TestRule;
}