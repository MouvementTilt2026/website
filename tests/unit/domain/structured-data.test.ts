import { describe, expect, it } from 'vitest';
import { breadcrumbData, serializeStructuredData } from '../../../src/domain/seo/structured-data';

describe('structured data', () => {
  it('numbers the breadcrumb steps from 1', () => {
    const data = breadcrumbData([{ name: 'Accueil', url: 'https://example.org/' }]);
    expect(data.itemListElement[0]).toMatchObject({ position: 1, name: 'Accueil' });
  });

  it('cannot close the script element it is written in', () => {
    const serialized = serializeStructuredData({ name: '</script><script>alert(1)' });
    expect(serialized).not.toContain('<');
    expect(JSON.parse(serialized).name).toBe('</script><script>alert(1)');
  });
});
