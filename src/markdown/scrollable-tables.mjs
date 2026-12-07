/**
 * Sätteri hast plugin (Astro 7's Markdown processor).
 *
 * Wraps every Markdown table in a horizontally scrollable region that keyboard users can
 * reach and scroll (WCAG 2.1.1). The region is named after the table's column headers, so
 * the label is always in the article's own language. The table keeps its native display,
 * which preserves table semantics for screen readers.
 *
 * @type {import('satteri').HastPluginDefinition}
 */
const scrollableTables = {
  name: 'valorem-scrollable-tables',
  element: {
    filter: ['table'],
    visit(table, ctx) {
      const thead = table.children.find((c) => c.type === 'element' && c.tagName === 'thead');
      const row = thead?.children.find((c) => c.type === 'element' && c.tagName === 'tr');
      const label = (row?.children ?? [])
        .filter((c) => c.type === 'element' && c.tagName === 'th')
        .map((th) => ctx.textContent(th).trim())
        .filter(Boolean)
        .join(', ');
      ctx.wrapNode(table, {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['table-scroll'],
          role: 'region',
          tabIndex: 0,
          ...(label ? { ariaLabel: label } : {}),
        },
        children: [],
      });
    },
  },
};

export default scrollableTables;
