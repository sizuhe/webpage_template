function wrapStandaloneImages(node) {
  if (!Array.isArray(node.children)) return;

  node.children = node.children.map((child) => {
    if (
      child.type === 'element' &&
      child.tagName === 'p' &&
      child.children?.length === 1 &&
      child.children[0].type === 'element' &&
      child.children[0].tagName === 'img'
    ) {
      const image = child.children[0];
      const caption = image.properties?.alt;
      return {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['markdown-figure'] },
        children: [
          image,
          ...(caption
            ? [{ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: caption }] }]
            : []),
        ],
      };
    }

    wrapStandaloneImages(child);
    return child;
  });
}

export default function rehypeFigures() {
  return (tree) => wrapStandaloneImages(tree);
}
