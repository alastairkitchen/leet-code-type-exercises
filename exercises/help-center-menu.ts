type FlatItem = {
  id: string;
  parentId: string | null;
  label: string;
  order: number;
  slug: string;
};

type TreeNode = {
  id: string;
  label: string;
  path: string; // full url, e.g. "/car/claims/windscreen"
  children: TreeNode[];
};

const buildTree = (items: FlatItem[]) => {
  const nodes = new Map<string, TreeNode>(
    items.map((item) => [
      item.id,
      { id: item.id, label: item.label, path: `/${item.slug}`, children: [] },
    ]),
  );

  const rootNode: TreeNode[] = [];

  for (const item of items) {
    if (item.parentId === null) {
      const node = nodes.get(item.id);
      if (node) {
        node.path = `/${item.slug}`;
        rootNode.push(node);
      }
    } else {
      const child = nodes.get(item.id);
      const parent = nodes.get(item.parentId);

      if (child) {
        parent?.children.push(child);
      }
    }
  }

  const walk = (node: TreeNode, path: string) => {
    node.path = `${path}${node.path}`;

    for (const child of node.children) {
      walk(child, node.path);
    }
  };

  for (const node of rootNode) {
    walk(node, "");
  }

  return rootNode;
};

const items: FlatItem[] = [
  { id: "4", parentId: "1", label: "Claims", order: 2, slug: "claims" },
  { id: "1", parentId: null, label: "Car", order: 1, slug: "car" },
  { id: "7", parentId: "4", label: "Windscreen", order: 1, slug: "windscreen" },
  { id: "2", parentId: null, label: "Home", order: 2, slug: "home" },
  { id: "5", parentId: "1", label: "My Policy", order: 1, slug: "policy" },
  { id: "8", parentId: "4", label: "Accident", order: 0, slug: "accident" },
  { id: "6", parentId: "2", label: "Claims", order: 1, slug: "claims" },
  { id: "9", parentId: "99", label: "Lost Item", order: 1, slug: "lost" },
  { id: "3", parentId: null, label: "Pet", order: 0, slug: "pet" },
];

const tree = buildTree(items);
console.dir(tree);

/*

    const expected: TreeNode[] = [
        {
            id: "3",
            label: "Pet",
            path: "/pet",
            children: [],
        },
        {
            id: "1",
            label: "Car",
            path: "/car",
            children: [
            {
                id: "5",
                label: "My Policy",
                path: "/car/policy",
                children: [],
            },
            {
                id: "4",
                label: "Claims",
                path: "/car/claims",
                children: [
                {
                    id: "8",
                    label: "Accident",
                    path: "/car/claims/accident",
                    children: [],
                },
                {
                    id: "7",
                    label: "Windscreen",
                    path: "/car/claims/windscreen",
                    children: [],
                },
                ],
            },
            ],
        },
        {
            id: "2",
            label: "Home",
            path: "/home",
            children: [
            {
                id: "6",
                label: "Claims",
                path: "/home/claims",
                children: [],
            },
            ],
        },
    ];

*/
