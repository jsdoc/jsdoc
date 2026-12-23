/*
  Copyright 2016 the JSDoc Authors.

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
describe('export class', () => {
  const docSet = jsdoc.getDocSetFromFile('test/fixtures/exportclass.js');
  const bar = docSet.getByLongname('module:foo.Bar')[0];

  it('should name exported classes correctly', () => {
    expect(bar).toBeObject();
    expect(bar.name).toBe('Bar');
  });

  it('should merge the class description with the doclet for the class', () => {
    expect(bar.classdesc).toBe('Class description');
  });

  it('should keep an exported class global when merging its constructor doclet', () => {
    const widget = jsdoc
      .getDocSetFromFile('test/fixtures/exportclassglobal.js')
      .getByLongname('Widget')[0];

    expect(widget.memberof).toBeUndefined();
    expect(widget.scope).toBe('global');
    expect(widget.params[0].name).toBe('name');
  });
});
