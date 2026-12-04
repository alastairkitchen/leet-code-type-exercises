interface Item {
  id: number;
  parentId: number | null;
  label: string;
}

interface TreeNode extends Item {
  children: TreeNode[];
}

function buildTree(items: Item[]) {
  const tree = new Map();
  const roots = [];

  for (const item of items) {
    tree.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    if (item.parentId === null) {
      roots.push(tree.get(item.id));
      continue;
    }

    const node = tree.get(item.id);
    const parentNode = tree.get(node.parentId);
    if (parentNode) {
      parentNode.children.push(node);
    }
  }

  return roots;
}

const result = buildTree([
  { id: 1, parentId: null, label: "Home" },
  { id: 2, parentId: 1, label: "About" },
  { id: 3, parentId: 1, label: "Team" },
  { id: 4, parentId: 3, label: "Devs" },
]);

console.log(result);

/*
  const result = [
    {
      id: 1, parentId: null, label: "Home",
      children: [
        { id: 2, parentId: 1, label: "About", children: [] },
        {P
          id: 3, parentId: 1, label: "Team",
          children: [
            { id: 4, parentId: 3, label: "Devs", children: [] },
          ],
        },
      ],
    },
  ]
*/

function buildTree2(items: Item[]) {
  const nodes = new Map<number, TreeNode>(
    items.map((item) => [item.id, { ...item, children: [] }]),
  );

  let roots;

  for (const node of nodes.values()) {
    if (node.parentId === null) {
      roots = node;
      continue;
    }

    nodes.get(node.parentId)?.children.push(node);
  }

  return roots;
}

const result2 = buildTree2([
  { id: 1, parentId: null, label: "Home" },
  { id: 2, parentId: 1, label: "About" },
  { id: 3, parentId: 1, label: "Team" },
  { id: 4, parentId: 3, label: "Devs" },
]);

console.log(result2);
