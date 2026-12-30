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
});

describe('exported class expression', () => {
  const docSet = jsdoc.getDocSetFromFile('test/fixtures/exportclass.js');
  const point = docSet
    .getByLongname('module:foo.Point')
    .filter(({ undocumented }) => !undocumented);

  it('documents a single exported class and combines the class and constructor descriptions', () => {
    expect(point.length).toBe(1);
    expect(point[0].kind).toBe('class');
    expect(point[0].scope).toBe('static');
    expect(point[0].classdesc).toBe('Exported class expression.');
    expect(point[0].description).toBe('Creates a point.');
    expect(point[0].params.map(({ name }) => name)).toEqual(['x']);
    expect(
      docSet.getByLongname('module:foo~Point').filter(({ undocumented }) => !undocumented)
    ).toEqual([]);
  });

  it('keeps the member and method on the exported class', () => {
    const [property] = docSet.getByLongname('module:foo.Point#x');
    const [method] = docSet.getByLongname('module:foo.Point#read');

    expect(property.description).toBe('The x coordinate.');
    expect(property.scope).toBe('instance');
    expect(method.description).toBe('Reads the x coordinate.');
    expect(method.scope).toBe('instance');
  });

  it('leaves an ordinary exported constant unchanged', () => {
    const [constant] = docSet.getByLongname('module:foo.defaultX');

    expect(constant.kind).toBe('constant');
    expect(constant.scope).toBe('static');
  });
});
