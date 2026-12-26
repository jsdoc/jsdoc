/*
  Copyright 2026 the JSDoc Authors.

  Licensed under the Apache License, Version 2.0 (the "License");
  you may not use this file except in compliance with the License.
  You may obtain a copy of the License at

      https://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing, software
  distributed under the License is distributed on an "AS IS" BASIS,
  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  See the License for the specific language governing permissions and
  limitations under the License.
*/

import path from 'node:path';

import { Template } from '../../../lib/template.js';

describe('@jsdoc/template-legacy summaries', () => {
  const template = new Template(path.resolve(import.meta.dirname, '../../../tmpl'));

  for (const kind of ['member', 'function']) {
    it(`should preserve paragraphs in a ${kind} summary`, () => {
      const file = kind === 'member' ? 'members.tmpl' : 'method.tmpl';
      const html = template.partial(file, {
        attribs: '',
        id: 'example',
        kind,
        name: 'example',
        summary: '<p>First.</p><p>Second.</p>',
      });

      expect(html).toContain('<div class="summary"><p>First.</p><p>Second.</p></div>');
    });
  }
});
